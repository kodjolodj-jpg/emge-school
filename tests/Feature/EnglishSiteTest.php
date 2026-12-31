<?php

namespace Tests\Feature;

use App\Mail\PreinscriptionDecisionMail;
use App\Mail\VisiteConfirmationMail;
use App\Models\Preinscription;
use App\Models\Visite;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class EnglishSiteTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        Mail::fake();
    }

    public function test_every_public_page_exists_in_english_and_french(): void
    {
        foreach (['/', '/cycles', '/admissions/maternelle', '/contact', '/visite', '/preinscription', '/suivi', '/medias', '/evenements', '/actualites'] as $path) {
            $this->get($path)->assertOk()->assertInertia(fn (Assert $page) => $page->where('locale', 'fr'));

            $english = $path === '/' ? '/en' : "/en{$path}";
            $this->get($english)->assertOk()->assertInertia(fn (Assert $page) => $page->where('locale', 'en'));
        }
    }

    public function test_admin_stays_single_language(): void
    {
        $this->get('/en/admin/login')->assertNotFound();
        $this->get('/admin/login')->assertOk();
    }

    public function test_home_follows_the_remembered_language(): void
    {
        $this->withUnencryptedCookie('locale', 'en')->get('/')->assertRedirect('/en');
        $this->withUnencryptedCookie('locale', 'fr')->withHeader('Accept-Language', 'en-GB,en')->get('/')->assertOk();
    }

    public function test_home_follows_the_browser_language_on_first_visit(): void
    {
        $this->withHeader('Accept-Language', 'en-US,en;q=0.9')->get('/')->assertRedirect('/en');
        $this->withHeader('Accept-Language', 'fr-FR,fr;q=0.9,en;q=0.8')->get('/')->assertOk();
    }

    public function test_english_visit_request_is_answered_in_english(): void
    {
        $this->from('/en/visite')->post('/en/visite', [
            'website' => '',
            'name' => 'John Smith',
            'email' => 'john@example.com',
            'phone' => '+228 90 12 34 56',
            'cycle' => 'primaire',
            'preferred_date' => now()->addDays(3)->format('Y-m-d'),
        ])->assertRedirect('/en/visite')->assertSessionHas('success', 'Your visit request has been successfully submitted.');

        $this->assertSame('en', Visite::firstOrFail()->locale);
        Mail::assertSent(VisiteConfirmationMail::class, fn ($mail) => $mail->locale === 'en');
    }

    public function test_french_request_keeps_french_messages(): void
    {
        $this->from('/visite')->post('/visite', [
            'website' => '',
            'name' => 'Ama Mensah',
            'email' => 'ama@example.com',
            'phone' => '+228 90 12 34 56',
            'cycle' => 'primaire',
            'preferred_date' => now()->addDays(3)->format('Y-m-d'),
        ])->assertSessionHas('success', 'Votre demande de visite a bien été envoyée.');

        $this->assertSame('fr', Visite::firstOrFail()->locale);
        Mail::assertSent(VisiteConfirmationMail::class, fn ($mail) => $mail->locale === 'fr');
    }

    public function test_english_tracking_stays_on_the_english_page(): void
    {
        $this->from('/en/suivi')->post('/en/suivi', ['website' => '', 'reference' => 'EMGE-2026-99999', 'phone' => '90000000'])
            ->assertSessionHasErrors(['reference' => 'No application was found matching this reference number and phone number. Please check your details and try again.']);

        $dossier = Preinscription::create([
            'student_first_name' => 'Lina', 'student_last_name' => 'Mensah', 'cycle' => 'primaire',
            'class_level' => 'CE1', 'parent_name' => 'John Mensah', 'phone' => '+228 90 12 34 56',
            'status' => 'pending', 'locale' => 'en',
        ]);
        $dossier->assignReference();

        $this->post('/en/suivi', ['website' => '', 'reference' => $dossier->reference, 'phone' => '90123456'])
            ->assertRedirect('/en/suivi');

        $this->get('/en/suivi')->assertInertia(fn (Assert $page) => $page
            ->where('dossier.status_label', 'Received')
            ->where('documentTypes.birth_certificate', 'Birth certificate')
        );
    }

    public function test_decision_email_uses_the_family_message_never_the_internal_note(): void
    {
        $dossier = Preinscription::create([
            'student_first_name' => 'Lina', 'student_last_name' => 'Mensah', 'cycle' => 'primaire',
            'class_level' => 'CE1', 'parent_name' => 'John Mensah', 'phone' => '+228 90 12 34 56',
            'status' => 'accepted', 'locale' => 'en',
            'admin_note' => 'Note interne confidentielle',
            'parent_message' => 'Welcome to the school!',
        ]);
        $dossier->assignReference();

        $mail = (new PreinscriptionDecisionMail($dossier))->locale('en');

        $mail->assertSeeInHtml('Welcome to the school!');
        $mail->assertDontSeeInHtml('Note interne confidentielle');
        $mail->assertSeeInHtml('Pre-registration Accepted');
        $mail->assertSeeInHtml('/en/suivi?ref=');
    }
}
