<?php

namespace Tests\Feature;

use App\Models\Actualite;
use App\Models\TourStop;
use App\Models\User;
use App\Models\Video;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ContentTranslationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    private function admin(): User
    {
        return User::create([
            'name' => 'Direction',
            'email' => 'direction@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);
    }

    public function test_news_shows_its_english_version_on_the_english_site(): void
    {
        $this->actingAs($this->admin())->post('/admin/actualites', [
            'title' => 'Rentrée scolaire',
            'category' => 'Actualité',
            'excerpt' => 'Les cours reprennent lundi.',
            'content' => 'Toute l\'équipe vous souhaite une bonne rentrée.',
            'is_published' => true,
            'translations' => ['en' => ['title' => 'Back to school', 'excerpt' => '', 'content' => 'The whole team wishes you a great start.']],
        ])->assertSessionHasNoErrors();

        $actualite = Actualite::firstOrFail();
        $this->assertSame(['en' => ['title' => 'Back to school', 'content' => 'The whole team wishes you a great start.']], $actualite->translations);

        $this->get("/en/actualites/{$actualite->slug}")->assertInertia(fn (Assert $page) => $page
            ->where('actualite.title', 'Back to school')
            ->where('actualite.excerpt', 'Les cours reprennent lundi.')
            ->where('actualite.translation_missing', false)
        );

        $this->get("/actualites/{$actualite->slug}")->assertInertia(fn (Assert $page) => $page
            ->where('actualite.title', 'Rentrée scolaire')
            ->where('actualite.translation_missing', false)
        );

        $this->get('/en')->assertInertia(fn (Assert $page) => $page
            ->where('actualites.0.title', 'Back to school')
            ->missing('actualites.0.translations')
        );
    }

    public function test_untranslated_content_falls_back_to_french_with_a_notice(): void
    {
        $actualite = Actualite::create([
            'title' => 'Kermesse', 'slug' => 'kermesse', 'category' => 'Actualité',
            'content' => 'Jeux et chants.', 'is_published' => true, 'published_at' => now()->subDay(),
        ]);

        $this->get('/en/actualites/kermesse')->assertInertia(fn (Assert $page) => $page
            ->where('actualite.title', 'Kermesse')
            ->where('actualite.translation_missing', true)
        );
    }

    public function test_admin_always_edits_the_french_text(): void
    {
        $actualite = Actualite::create([
            'title' => 'Rentrée', 'slug' => 'rentree', 'category' => 'Actualité', 'content' => 'Texte.',
            'translations' => ['en' => ['title' => 'Back to school']],
        ]);

        $this->actingAs($this->admin())->get("/admin/actualites/{$actualite->id}/edit")->assertInertia(fn (Assert $page) => $page
            ->where('actualite.title', 'Rentrée')
            ->where('actualite.translations.en.title', 'Back to school')
        );
    }

    public function test_videos_and_tour_stops_use_their_english_titles(): void
    {
        Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'title' => 'Journée sportive',
            'translations' => ['en' => ['title' => 'Sports day']]]);

        $stop = TourStop::create(['title' => 'La cour', 'position' => 1, 'is_published' => true,
            'translations' => ['en' => ['title' => 'The playground']]]);
        $stop->photos()->create(['path' => 'visite-virtuelle/cour.jpg', 'position' => 1]);

        $this->get('/en/medias')->assertInertia(fn (Assert $page) => $page->where('videos.0.title', 'Sports day'));
        $this->get('/medias')->assertInertia(fn (Assert $page) => $page->where('videos.0.title', 'Journée sportive'));
        $this->get('/en/visite-virtuelle')->assertInertia(fn (Assert $page) => $page->where('stops.0.title', 'The playground'));

        $video = Video::firstOrFail();
        $this->actingAs($this->admin())->patch("/admin/videos/{$video->id}", ['translations' => ['en' => ['title' => 'Sports day 2026', 'caption' => '']]]);
        $this->assertSame(['en' => ['title' => 'Sports day 2026']], $video->fresh()->translations);
    }

    public function test_automatic_translation_uses_deepl_when_configured(): void
    {
        $admin = $this->admin();

        config(['services.deepl.key' => null]);
        $this->actingAs($admin)->postJson('/admin/traduction', ['texts' => ['title' => 'Bonjour']])
            ->assertStatus(422)
            ->assertJsonPath('message', 'La traduction automatique n\'est pas configurée.');

        config(['services.deepl.key' => 'test-key:fx']);
        Http::fake(['api-free.deepl.com/*' => Http::response(['translations' => [['text' => 'Hello'], ['text' => 'The playground']]])]);

        $this->actingAs($admin)->postJson('/admin/traduction', ['texts' => ['title' => 'Bonjour', 'summary' => '', 'description' => 'La cour']])
            ->assertOk()
            ->assertExactJson(['translations' => ['title' => 'Hello', 'description' => 'The playground']]);

        Http::assertSent(fn ($request) => $request->hasHeader('Authorization', 'DeepL-Auth-Key test-key:fx')
            && $request['target_lang'] === 'EN-GB'
            && $request['text'] === ['Bonjour', 'La cour']);

        $this->app['auth']->forgetGuards();
        $this->postJson('/admin/traduction', ['texts' => ['title' => 'Bonjour']])->assertUnauthorized();
    }
}
