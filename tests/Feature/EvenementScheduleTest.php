<?php

namespace Tests\Feature;

use App\Models\Evenement;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class EvenementScheduleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        $this->travelTo(now()->setTime(10, 0));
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

    private function create(array $data = []): Evenement
    {
        $this->actingAs($this->admin())->post('/admin/evenements', [
            'title' => 'Journée culturelle',
            'category' => 'Activité culturelle',
            'description' => 'Description',
            'event_date' => now()->addDays(10)->toDateString(),
            'is_published' => true,
            ...$data,
        ])->assertSessionHasNoErrors();

        auth()->logout();

        return Evenement::firstOrFail();
    }

    public function test_event_without_date_is_published_immediately(): void
    {
        $evenement = $this->create();

        $this->assertTrue($evenement->published_at->lessThanOrEqualTo(now()));
        $this->get('/evenements/'.$evenement->slug)->assertOk();
    }

    public function test_scheduled_event_stays_hidden_until_its_date(): void
    {
        $evenement = $this->create(['published_at' => now()->addDay()->format('Y-m-d\TH:i')]);

        $this->assertTrue($evenement->isScheduled());
        $this->get('/evenements/'.$evenement->slug)->assertNotFound();
        $this->get('/evenements')->assertInertia(fn (Assert $page) => $page->has('evenementsAVenir', 0));
        $this->get('/')->assertInertia(fn (Assert $page) => $page->has('evenements', 0));

        $this->travel(1)->days();
        $this->travel(1)->minutes();

        $this->get('/evenements/'.$evenement->slug)->assertOk();
        $this->get('/evenements')->assertInertia(fn (Assert $page) => $page
            ->has('evenementsAVenir', 1)
            ->where('evenementsAVenir.0.title', 'Journée culturelle'));
    }

    public function test_admin_edit_page_shows_the_scheduled_date(): void
    {
        $evenement = $this->create(['published_at' => now()->addDay()->format('Y-m-d\TH:i')]);

        $this->actingAs($this->admin())
            ->get("/admin/evenements/{$evenement->id}/edit")
            ->assertInertia(fn (Assert $page) => $page
                ->where('evenement.scheduled_at', now()->addDay()->format('Y-m-d\TH:i')));
    }

    public function test_removing_the_schedule_publishes_now(): void
    {
        $evenement = $this->create(['published_at' => now()->addDays(3)->format('Y-m-d\TH:i')]);

        $this->actingAs($this->admin())->post("/admin/evenements/{$evenement->id}", [
            '_method' => 'PUT',
            'title' => $evenement->title,
            'category' => $evenement->category,
            'description' => $evenement->description,
            'event_date' => $evenement->event_date->toDateString(),
            'is_published' => true,
            'published_at' => '',
        ])->assertSessionHasNoErrors();

        $this->assertFalse($evenement->fresh()->isScheduled());
        auth()->logout();
        $this->get('/evenements/'.$evenement->slug)->assertOk();
    }
}
