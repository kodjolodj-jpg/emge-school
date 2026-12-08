<?php

namespace Tests\Feature;

use App\Models\FeeSchedule;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class FeeScheduleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    private function admin(string $role = 'super_admin'): User
    {
        return User::create([
            'name' => 'Admin',
            'email' => $role.'@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => $role,
            'is_active' => true,
        ]);
    }

    public function test_public_pages_use_default_fees_when_nothing_is_published(): void
    {
        $this->get('/admissions/primaire')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('tarifs.cycles.primaire.fees.0.amount', 100000)
                ->where('tarifs.cycles.college.installments.0.amount', 70000)
            );
    }

    public function test_opening_the_module_creates_the_published_default_year(): void
    {
        $this->actingAs($this->admin())
            ->get('/admin/tarifs')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/Tarifs/Index')
                ->where('selected.is_published', true)
            );

        $this->assertSame(1, FeeSchedule::count());
    }

    public function test_secretary_can_update_and_site_shows_new_amount(): void
    {
        FeeSchedule::ensureDefault();
        $schedule = FeeSchedule::first();

        $data = FeeSchedule::normalize($schedule->data);
        $data['cycles']['maternelle']['fees'][0]['amount'] = 110000;

        $this->actingAs($this->admin('secretary'))
            ->put("/admin/tarifs/{$schedule->id}", ['data' => $data])
            ->assertSessionHasNoErrors();

        $this->get('/admissions/maternelle')
            ->assertInertia(fn (Assert $page) => $page
                ->where('tarifs.cycles.maternelle.fees.0.amount', 110000)
            );
    }

    public function test_a_draft_year_is_not_shown_until_published(): void
    {
        FeeSchedule::ensureDefault();
        $admin = $this->admin();

        $this->actingAs($admin)->post('/admin/tarifs', ['school_year' => '2027-2028'])
            ->assertSessionHasNoErrors();

        $draft = FeeSchedule::where('school_year', '2027-2028')->firstOrFail();
        $this->assertFalse($draft->is_published);

        $data = FeeSchedule::normalize($draft->data);
        $data['cycles']['college']['fees'][0]['amount'] = 140000;
        $this->actingAs($admin)->put("/admin/tarifs/{$draft->id}", ['data' => $data]);

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('tarifs.cycles.college.fees.0.amount', 130000)
        );

        $this->actingAs($admin)->patch("/admin/tarifs/{$draft->id}/publier");

        $this->get('/')->assertInertia(fn (Assert $page) => $page
            ->where('tarifs.school_year', '2027-2028')
            ->where('tarifs.cycles.college.fees.0.amount', 140000)
        );

        $this->assertSame(1, FeeSchedule::where('is_published', true)->count());
    }

    public function test_invalid_amount_is_rejected(): void
    {
        FeeSchedule::ensureDefault();
        $schedule = FeeSchedule::first();

        $data = FeeSchedule::normalize($schedule->data);
        $data['cycles']['primaire']['fees'][0]['amount'] = '100 000';

        $this->actingAs($this->admin())
            ->put("/admin/tarifs/{$schedule->id}", ['data' => $data])
            ->assertSessionHasErrors('data.cycles.primaire.fees.0.amount');
    }

    public function test_published_year_cannot_be_deleted(): void
    {
        FeeSchedule::ensureDefault();
        $schedule = FeeSchedule::first();

        $this->actingAs($this->admin())->delete("/admin/tarifs/{$schedule->id}");

        $this->assertModelExists($schedule);
    }

    public function test_guests_cannot_access_the_module(): void
    {
        $this->get('/admin/tarifs')->assertRedirect();
    }
}
