<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\Evenement;
use App\Models\Preinscription;
use App\Models\User;
use App\Support\ImageOptimizer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class DecemberFeedbackTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        Mail::fake();
        Storage::fake('local');
        Storage::fake('public');
    }

    private function admin(): User
    {
        return User::firstOrCreate(['email' => 'direction@example.com'], [
            'name' => 'Direction',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);
    }

    private function event(string $title, string $date): Evenement
    {
        return Evenement::create([
            'title' => $title,
            'slug' => str($title)->slug(),
            'category' => 'Activité culturelle',
            'description' => 'Description',
            'event_date' => $date,
            'is_published' => true,
        ]);
    }

    public function test_home_shows_upcoming_events_first(): void
    {
        $this->event('Journée culturelle', now()->addDays(2)->toDateString());
        $this->event('Kermesse passée', now()->subDays(10)->toDateString());

        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->where('evenementsAVenir', true)
            ->has('evenements', 1)
            ->where('evenements.0.title', 'Journée culturelle')
            ->where('evenements.0.event_date', now()->addDays(2)->toDateString()));
    }

    public function test_home_falls_back_to_past_events(): void
    {
        $this->event('Kermesse passée', now()->subDays(10)->toDateString());

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('evenementsAVenir', false)
            ->where('evenements.0.title', 'Kermesse passée'));
    }

    public function test_admin_can_create_a_past_event(): void
    {
        $this->actingAs($this->admin())->post('/admin/evenements', [
            'title' => 'Remise des prix 2025',
            'category' => 'Cérémonie',
            'description' => 'Retour sur la cérémonie.',
            'event_date' => now()->subMonths(3)->toDateString(),
            'is_published' => true,
        ])->assertSessionHasNoErrors();

        $this->assertDatabaseHas('evenements', ['title' => 'Remise des prix 2025']);
    }

    public function test_large_photos_are_shrunk(): void
    {
        if (! extension_loaded('gd')) {
            $this->markTestSkipped('Extension GD absente.');
        }

        $path = ImageOptimizer::store(UploadedFile::fake()->image('photo.jpg', 3200, 2400)->size(4000), 'evenements');

        Storage::disk('public')->assertExists($path);
        [$width, $height] = getimagesizefromstring(Storage::disk('public')->get($path));
        $this->assertSame(ImageOptimizer::MAX_SIZE, max($width, $height));
    }

    public function test_reset_command_empties_requests_and_restarts_numbering(): void
    {
        $this->post('/preinscription', [
            'website' => '',
            'student_first_name' => 'Lina',
            'student_last_name' => 'Mensah',
            'cycle' => 'primaire',
            'class_level' => 'CE1',
            'parent_name' => 'Ama Mensah',
            'phone' => '+228 90 12 34 56',
            'privacy_consent' => '1',
            'documents' => ['photo' => UploadedFile::fake()->image('photo.jpg')],
        ])->assertSessionHasNoErrors();

        ContactMessage::create(['name' => 'Test', 'email' => 't@example.com', 'subject' => 'Test', 'message' => 'Bonjour']);
        $event = $this->event('Journée culturelle', now()->addDays(2)->toDateString());

        $this->artisan('emge:reinitialiser', ['--force' => true])->assertSuccessful();

        $this->assertSame(0, Preinscription::count());
        $this->assertSame(0, ContactMessage::count());
        $this->assertModelExists($event);
        $this->assertSame([], Storage::disk('local')->allFiles('preinscriptions'));

        $this->post('/preinscription', [
            'website' => '',
            'student_first_name' => 'Kofi',
            'student_last_name' => 'Amah',
            'cycle' => 'primaire',
            'class_level' => 'CP',
            'parent_name' => 'Afi Amah',
            'phone' => '+228 91 00 00 00',
            'privacy_consent' => '1',
        ])->assertSessionHasNoErrors();

        $this->assertStringEndsWith('-00001', Preinscription::firstOrFail()->reference);
    }
}
