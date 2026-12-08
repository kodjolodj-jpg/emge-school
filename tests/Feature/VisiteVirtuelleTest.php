<?php

namespace Tests\Feature;

use App\Models\TourStop;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VisiteVirtuelleTest extends TestCase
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

    private function stopWithPhotos(string $title, int $photos = 1, bool $published = true): TourStop
    {
        $stop = TourStop::create(['title' => $title, 'position' => TourStop::nextPosition(), 'is_published' => $published]);

        for ($i = 1; $i <= $photos; $i++) {
            $stop->photos()->create(['path' => "visite-virtuelle/$title-$i.jpg", 'position' => $i]);
        }

        return $stop;
    }

    public function test_admin_builds_a_stop_with_photos_and_publishes_it(): void
    {
        $admin = $this->admin();

        $this->actingAs($admin)
            ->post('/admin/visite-virtuelle', ['title' => 'La cour', 'cycle' => 'primaire', 'summary' => 'Une cour ombragée.'])
            ->assertRedirect();

        $stop = TourStop::firstOrFail();

        // Pas de publication sans photo
        $this->actingAs($admin)->post("/admin/visite-virtuelle/{$stop->id}/publication");
        $this->assertFalse($stop->fresh()->is_published);

        $this->actingAs($admin)->post("/admin/visite-virtuelle/{$stop->id}/photos", [
            'photos' => [UploadedFile::fake()->image('a.jpg', 1200, 800), UploadedFile::fake()->image('b.jpg', 1200, 800)],
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->assertSame(2, $stop->photos()->count());
        Storage::disk('public')->assertExists($stop->photos()->first()->path);

        $this->actingAs($admin)->post("/admin/visite-virtuelle/{$stop->id}/publication");
        $this->assertTrue($stop->fresh()->is_published);

        $this->get('/visite-virtuelle')->assertInertia(fn (Assert $page) => $page
            ->component('VisiteVirtuelle')
            ->has('stops', 1)
            ->where('stops.0.title', 'La cour')
            ->has('stops.0.photos', 2)
        );
    }

    public function test_public_page_hides_drafts_and_follows_the_admin_order(): void
    {
        $first = $this->stopWithPhotos('Entree');
        $second = $this->stopWithPhotos('Cour');
        $this->stopWithPhotos('Brouillon', 1, false);

        $this->actingAs($this->admin())->post("/admin/visite-virtuelle/{$second->id}/deplacer", ['direction' => 'up']);

        $this->get('/visite-virtuelle')->assertInertia(fn (Assert $page) => $page
            ->has('stops', 2)
            ->where('stops.0.id', $second->id)
            ->where('stops.1.id', $first->id)
            ->where('has_tour', true)
        );
    }

    public function test_photos_can_be_reordered_captioned_and_deleted(): void
    {
        $admin = $this->admin();
        $stop = $this->stopWithPhotos('Cour', 2);
        [$a, $b] = $stop->photos->all();

        $this->actingAs($admin)->patch("/admin/visite-virtuelle/photos/{$b->id}", ['direction' => 'up']);
        $this->assertSame($b->id, $stop->photos()->first()->id);

        $this->actingAs($admin)->patch("/admin/visite-virtuelle/photos/{$a->id}", ['caption' => 'Le préau']);
        $this->assertSame('Le préau', $a->fresh()->caption);

        $this->actingAs($admin)->delete("/admin/visite-virtuelle/photos/{$a->id}");
        $this->actingAs($admin)->delete("/admin/visite-virtuelle/photos/{$b->id}");

        // Plus aucune photo : l'espace est retiré du site
        $this->assertFalse($stop->fresh()->is_published);
    }

    public function test_panorama_is_optional_and_files_are_removed_with_the_stop(): void
    {
        $admin = $this->admin();
        $stop = $this->stopWithPhotos('Cour');
        Storage::disk('public')->put($stop->photos()->first()->path, 'x');

        $this->actingAs($admin)->post("/admin/visite-virtuelle/{$stop->id}/panorama", [
            'panorama' => UploadedFile::fake()->image('pano.jpg', 2000, 1000),
        ])->assertRedirect()->assertSessionHasNoErrors();

        $panorama = $stop->fresh()->panorama;
        Storage::disk('public')->assertExists($panorama);

        $this->get('/visite-virtuelle')->assertInertia(fn (Assert $page) => $page->whereNot('stops.0.panorama', null));

        $this->actingAs($admin)->delete("/admin/visite-virtuelle/{$stop->id}")->assertRedirect('/admin/visite-virtuelle');

        $this->assertDatabaseCount('tour_stops', 0);
        $this->assertDatabaseCount('tour_stop_photos', 0);
        Storage::disk('public')->assertMissing($panorama);
    }

    public function test_tour_admin_requires_staff(): void
    {
        $this->get('/admin/visite-virtuelle')->assertRedirect();
        $this->post('/admin/visite-virtuelle', ['title' => 'X'])->assertRedirect();
        $this->assertDatabaseCount('tour_stops', 0);
    }
}
