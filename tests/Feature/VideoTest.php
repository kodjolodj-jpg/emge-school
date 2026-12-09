<?php

namespace Tests\Feature;

use App\Models\Evenement;
use App\Models\User;
use App\Models\Video;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VideoTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        Storage::fake('public');
    }

    private function admin(): User
    {
        return User::create([
            'name' => 'Secrétariat',
            'email' => 'secretariat@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => 'secretary',
            'is_active' => true,
        ]);
    }

    private function evenement(bool $published = true): Evenement
    {
        return Evenement::create([
            'title' => 'Fête de fin d\'année',
            'slug' => 'fete-de-fin-d-annee',
            'category' => 'Fête',
            'description' => 'Spectacle des élèves.',
            'event_date' => '2026-06-30',
            'is_published' => $published,
        ]);
    }

    public function test_links_are_recognised_and_unknown_links_refused(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)->post('/admin/videos', ['url' => 'https://youtu.be/dQw4w9WgXcQ', 'title' => 'Journée sportive'])
            ->assertRedirect()->assertSessionHasNoErrors();

        $this->actingAs($admin)->post('/admin/videos', ['url' => 'https://www.facebook.com/emge/videos/1234567890/'])
            ->assertSessionHasNoErrors();

        $this->actingAs($admin)->post('/admin/videos', ['url' => 'https://exemple.com/ma-video'])
            ->assertSessionHasErrors('url');

        $this->actingAs($admin)->post('/admin/videos', ['title' => 'Sans vidéo'])
            ->assertSessionHasErrors(['video', 'url']);

        $this->assertSame(['youtube', 'facebook'], Video::orderBy('id')->pluck('source')->all());
        $this->assertSame('Activités', Video::first()->category);
    }

    public function test_video_file_is_stored_on_an_event_and_shown_publicly(): void
    {
        $evenement = $this->evenement();

        $this->actingAs($this->admin())->post('/admin/videos', [
            'evenement_id' => $evenement->id,
            'video' => UploadedFile::fake()->create('fete.mp4', 2048, 'video/mp4'),
            'caption' => 'Les chants des élèves',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $video = Video::firstOrFail();
        $this->assertSame('file', $video->source);
        $this->assertNull($video->category);
        Storage::disk('public')->assertExists($video->path);

        $this->get("/evenements/{$evenement->slug}")->assertInertia(fn (Assert $page) => $page
            ->has('evenement.videos', 1)
            ->where('evenement.videos.0.source', 'file')
        );

        $this->get('/medias')->assertInertia(fn (Assert $page) => $page
            ->has('videos', 1)
            ->where('videos.0.evenement.slug', $evenement->slug)
            ->where('videos.0.category', 'Fête')
        );
    }

    public function test_non_video_files_are_refused(): void
    {
        $this->actingAs($this->admin())->post('/admin/videos', [
            'video' => UploadedFile::fake()->create('virus.exe', 100, 'application/octet-stream'),
        ])->assertSessionHasErrors('video');

        $this->assertDatabaseCount('videos', 0);
    }

    public function test_hidden_videos_and_videos_of_draft_events_stay_private(): void
    {
        $admin = $this->admin();
        $draft = $this->evenement(false);

        Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'is_published' => false]);
        Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'evenement_id' => $draft->id]);
        $visible = Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ']);

        $this->get('/medias')->assertInertia(fn (Assert $page) => $page
            ->has('videos', 1)
            ->where('videos.0.id', $visible->id)
            ->where('videos.0.src', 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?rel=0')
        );

        $this->actingAs($admin)->get('/admin/galerie')->assertInertia(fn (Assert $page) => $page
            ->has('videos', 2)
            ->has('maxVideoMb')
        );
    }

    public function test_deleting_a_video_or_its_event_removes_the_file(): void
    {
        $admin = $this->admin();
        $evenement = $this->evenement();

        $this->actingAs($admin)->post('/admin/videos', [
            'video' => UploadedFile::fake()->create('a.mp4', 500, 'video/mp4'),
        ]);
        $this->actingAs($admin)->post('/admin/videos', [
            'evenement_id' => $evenement->id,
            'video' => UploadedFile::fake()->create('b.mp4', 500, 'video/mp4'),
        ]);

        [$general, $ofEvent] = Video::orderBy('id')->get()->all();

        $this->actingAs($admin)->delete("/admin/videos/{$general->id}")->assertRedirect();
        Storage::disk('public')->assertMissing($general->path);

        $this->actingAs($admin)->delete("/admin/evenements/{$evenement->id}");
        $this->assertDatabaseCount('videos', 0);
        Storage::disk('public')->assertMissing($ofEvent->path);
    }

    public function test_videos_can_be_reordered_and_renamed(): void
    {
        $admin = $this->admin();
        $a = Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'sort_order' => 1]);
        $b = Video::create(['source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'sort_order' => 2]);

        $this->actingAs($admin)->post("/admin/videos/{$b->id}/deplacer", ['direction' => 'up']);
        $this->assertSame([$b->id, $a->id], Video::ordered()->pluck('id')->all());

        $this->actingAs($admin)->patch("/admin/videos/{$a->id}", ['title' => 'Kermesse', 'is_published' => false]);
        $this->assertSame('Kermesse', $a->fresh()->title);
        $this->assertFalse($a->fresh()->is_published);
    }

    public function test_event_cards_carry_their_first_published_video(): void
    {
        $evenement = $this->evenement();
        Video::create(['evenement_id' => $evenement->id, 'source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'sort_order' => 1]);
        Video::create(['evenement_id' => $evenement->id, 'source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'sort_order' => 2]);
        Video::create(['evenement_id' => $evenement->id, 'source' => 'youtube', 'url' => 'https://youtu.be/dQw4w9WgXcQ', 'is_published' => false]);

        $this->get('/evenements')->assertInertia(fn (Assert $page) => $page
            ->where('evenementsPasses.0.video.source', 'youtube')
            ->where('evenementsPasses.0.video.thumbnail', 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg')
            ->where('evenementsPasses.0.video.count', 2)
        );

        $this->get('/actualites')->assertInertia(fn (Assert $page) => $page
            ->where('evenementsPasses.0.video.count', 2)
            ->missing('evenementsPasses.0.cover_video')
        );
    }
}
