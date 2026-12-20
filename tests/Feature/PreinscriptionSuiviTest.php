<?php

namespace Tests\Feature;

use App\Mail\PreinscriptionDecisionMail;
use App\Mail\PreinscriptionIncompleteMail;
use App\Models\Preinscription;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PreinscriptionSuiviTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        Storage::fake('local');
        Mail::fake();
    }

    private function admin(string $role = 'secretary'): User
    {
        return User::create([
            'name' => 'Secrétariat',
            'email' => $role.'@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => $role,
            'is_active' => true,
        ]);
    }

    private function submit(array $overrides = []): Preinscription
    {
        $this->post('/preinscription', [
            'website' => '',
            'student_first_name' => 'Lina',
            'student_last_name' => 'Mensah',
            'cycle' => 'primaire',
            'class_level' => 'CE1',
            'parent_name' => 'Ama Mensah',
            'phone' => '+228 90 12 34 56',
            'email' => 'ama@example.com',
            'privacy_consent' => '1',
            ...$overrides,
        ])->assertSessionHasNoErrors();

        return Preinscription::latest('id')->firstOrFail();
    }

    public function test_submission_gets_a_reference_documents_and_history(): void
    {
        $dossier = $this->submit([
            'documents' => [
                'birth_certificate' => UploadedFile::fake()->create('acte.pdf', 200, 'application/pdf'),
            ],
        ]);

        $this->assertMatchesRegularExpression('/^EMGE-\d{4}-\d{5}$/', $dossier->reference);
        $this->assertSame('pending', $dossier->status);
        $this->assertCount(1, $dossier->documents);
        Storage::disk('local')->assertExists($dossier->documents->first()->path);
        $this->assertSame('created', $dossier->events()->oldest('id')->first()->type);
    }

    public function test_submission_requires_privacy_consent_and_records_it(): void
    {
        $this->post('/preinscription', [
            'student_first_name' => 'Lina',
            'student_last_name' => 'Mensah',
            'cycle' => 'primaire',
            'class_level' => 'CE1',
            'parent_name' => 'Ama',
            'phone' => '90123456',
        ])->assertSessionHasErrors('privacy_consent');

        $this->assertSame(0, Preinscription::count());

        $this->assertNotNull($this->submit()->privacy_accepted_at);
    }

    public function test_private_documents_cannot_be_opened_without_an_admin_session(): void
    {
        $dossier = $this->submit([
            'documents' => ['birth_certificate' => UploadedFile::fake()->image('acte.jpg')],
        ]);
        $document = $dossier->documents()->firstOrFail();

        $this->get('/storage/'.$document->path)->assertForbidden();
        $this->get("/admin/preinscriptions/{$dossier->id}/documents/{$document->id}")->assertRedirect();
    }

    public function test_privacy_policy_page_is_public_in_both_languages(): void
    {
        $this->get('/confidentialite')->assertOk()->assertInertia(fn ($page) => $page->component('Confidentialite'));
        $this->get('/en/confidentialite')->assertOk()->assertInertia(fn ($page) => $page->component('Confidentialite'));
    }

    public function test_document_with_wrong_format_is_rejected(): void
    {
        $this->post('/preinscription', [
            'student_first_name' => 'Lina',
            'student_last_name' => 'Mensah',
            'cycle' => 'primaire',
            'class_level' => 'CE1',
            'parent_name' => 'Ama',
            'phone' => '90123456',
            'documents' => ['photo' => UploadedFile::fake()->create('virus.exe', 10)],
        ])->assertSessionHasErrors('documents.photo');

        $this->assertSame(0, Preinscription::count());
    }

    public function test_family_finds_its_file_with_reference_and_phone_in_any_format(): void
    {
        $dossier = $this->submit();

        $this->post('/suivi', ['reference' => strtolower($dossier->reference), 'phone' => '90123456'])
            ->assertRedirect('/suivi');

        $this->get('/suivi')->assertInertia(fn (Assert $page) => $page
            ->component('Suivi')
            ->where('dossier.reference', $dossier->reference)
            ->where('dossier.status_label', 'Reçue')
            ->missing('dossier.admin_note')
            ->missing('dossier.phone')
        );
    }

    public function test_wrong_phone_gives_no_access(): void
    {
        $dossier = $this->submit();

        $this->post('/suivi', ['reference' => $dossier->reference, 'phone' => '91000000'])
            ->assertSessionHasErrors('reference');

        $this->get('/suivi')->assertInertia(fn (Assert $page) => $page->where('dossier', null));
    }

    public function test_incomplete_requires_a_message_and_emails_the_family(): void
    {
        $dossier = $this->submit();
        $admin = $this->admin();

        $this->actingAs($admin)
            ->patch("/admin/preinscriptions/{$dossier->id}/status", ['status' => 'incomplete'])
            ->assertSessionHasErrors('parent_message');

        $this->actingAs($admin)->patch("/admin/preinscriptions/{$dossier->id}/status", [
            'status' => 'incomplete',
            'parent_message' => "Merci d'envoyer l'acte de naissance.",
            'admin_note' => 'Note interne à ne pas montrer',
        ])->assertSessionHasNoErrors();

        Mail::assertSent(PreinscriptionIncompleteMail::class);

        $event = $dossier->events()->latest('id')->first();
        $this->assertSame('incomplete', $event->to_status);
        $this->assertStringNotContainsString('Note interne', (string) $event->message);
    }

    public function test_family_upload_moves_incomplete_file_back_to_review(): void
    {
        $dossier = $this->submit();
        $dossier->update(['status' => 'incomplete', 'parent_message' => 'Acte de naissance manquant']);

        $this->post('/suivi', ['reference' => $dossier->reference, 'phone' => '+22890123456']);

        $this->post('/suivi/documents', [
            'documents' => ['birth_certificate' => UploadedFile::fake()->image('acte.jpg')],
        ])->assertSessionHasNoErrors();

        $dossier->refresh();
        $this->assertSame('contacted', $dossier->status);
        $this->assertCount(1, $dossier->documents);
    }

    public function test_upload_without_tracking_session_is_refused(): void
    {
        $this->post('/suivi/documents', [
            'documents' => ['photo' => UploadedFile::fake()->image('photo.jpg')],
        ])->assertRedirect('/suivi');

        $this->assertDatabaseCount('preinscription_documents', 0);
    }

    public function test_acceptance_sends_the_decision_email(): void
    {
        $dossier = $this->submit();

        $this->actingAs($this->admin())
            ->patch("/admin/preinscriptions/{$dossier->id}/status", ['status' => 'accepted']);

        Mail::assertSent(PreinscriptionDecisionMail::class);
    }

    public function test_documents_are_private(): void
    {
        $dossier = $this->submit([
            'documents' => ['photo' => UploadedFile::fake()->image('photo.jpg')],
        ]);
        $document = $dossier->documents->first();
        $url = "/admin/preinscriptions/{$dossier->id}/documents/{$document->id}";

        $this->get($url)->assertRedirect();

        $this->actingAs($this->admin())->get($url)->assertOk();
    }

    public function test_pipeline_page_and_deletion_removes_files(): void
    {
        $dossier = $this->submit([
            'documents' => ['photo' => UploadedFile::fake()->image('photo.jpg')],
        ]);
        $admin = $this->admin('super_admin');

        $this->actingAs($admin)
            ->get("/admin/preinscriptions?open={$dossier->id}")
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Preinscription/Index')
                ->where('selected.reference', $dossier->reference)
                ->has('selected.documents', 1)
            );

        $path = $dossier->documents->first()->path;

        $this->actingAs($admin)->delete("/admin/preinscriptions/{$dossier->id}");

        $this->assertModelMissing($dossier);
        Storage::disk('local')->assertMissing($path);
    }
}
