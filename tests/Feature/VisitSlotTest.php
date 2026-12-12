<?php

namespace Tests\Feature;

use App\Mail\VisiteConfirmationMail;
use App\Mail\VisiteConfirmeeMail;
use App\Models\User;
use App\Models\Visite;
use App\Models\VisitSlot;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class VisitSlotTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
        Mail::fake();
        // Lundi 4 janvier 2027, 8 h
        Carbon::setTestNow('2027-01-04 08:00:00');
    }

    protected function tearDown(): void
    {
        Carbon::setTestNow();
        parent::tearDown();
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

    private function slot(array $attributes = []): VisitSlot
    {
        return VisitSlot::create([
            'date' => '2027-01-06',
            'start_time' => '09:00:00',
            'end_time' => '10:00:00',
            'capacity' => 1,
            'is_open' => true,
            ...$attributes,
        ]);
    }

    private function book(array $overrides = [])
    {
        return $this->post('/visite', [
            'website' => '',
            'name' => 'Ama Mensah',
            'email' => 'ama@example.com',
            'phone' => '+228 90 12 34 56',
            'cycle' => 'primaire',
            ...$overrides,
        ]);
    }

    public function test_public_page_only_lists_bookable_slots(): void
    {
        $open = $this->slot();
        $this->slot(['start_time' => '10:00:00', 'end_time' => '11:00:00', 'is_open' => false]);
        $this->slot(['date' => '2027-01-04', 'start_time' => '07:00:00', 'end_time' => '07:30:00']);
        $full = $this->slot(['start_time' => '11:00:00', 'end_time' => '12:00:00']);
        Visite::create(['name' => 'X', 'phone' => '1', 'cycle' => 'college', 'status' => 'confirmed', 'visit_slot_id' => $full->id]);

        $this->get('/visite')->assertInertia(fn (Assert $page) => $page
            ->component('Visite')
            ->has('slots', 1)
            ->where('slots.0.id', $open->id)
            ->where('slots.0.start', '09:00')
        );
    }

    public function test_booking_a_slot_confirms_the_visit_immediately(): void
    {
        $slot = $this->slot();

        $this->book(['visit_slot_id' => $slot->id])->assertSessionHasNoErrors();

        $visite = Visite::firstOrFail();
        $this->assertSame('confirmed', $visite->status);
        $this->assertSame($slot->id, $visite->visit_slot_id);
        $this->assertSame('2027-01-06', $visite->confirmed_date->format('Y-m-d'));
        $this->assertSame('09:00', substr($visite->confirmed_time, 0, 5));
        Mail::assertSent(VisiteConfirmeeMail::class);
    }

    public function test_a_full_or_closed_slot_cannot_be_booked(): void
    {
        $slot = $this->slot();
        $this->book(['visit_slot_id' => $slot->id])->assertSessionHasNoErrors();
        $this->book(['visit_slot_id' => $slot->id, 'email' => 'autre@example.com'])->assertSessionHasErrors('visit_slot_id');

        $closed = $this->slot(['start_time' => '14:00:00', 'end_time' => '15:00:00', 'is_open' => false]);
        $this->book(['visit_slot_id' => $closed->id])->assertSessionHasErrors('visit_slot_id');

        $this->assertSame(1, Visite::count());
    }

    public function test_a_free_request_still_works_without_slot(): void
    {
        $this->book()->assertSessionHasErrors('preferred_date');

        $this->book(['preferred_date' => '2027-01-08', 'preferred_time' => '10:30'])->assertSessionHasNoErrors();

        $visite = Visite::firstOrFail();
        $this->assertSame('pending', $visite->status);
        $this->assertNull($visite->visit_slot_id);
        Mail::assertSent(VisiteConfirmationMail::class);
    }

    public function test_admin_creates_slots_on_chosen_weekdays_and_skips_duplicates(): void
    {
        $admin = $this->admin();
        $payload = [
            'from' => '2027-01-04',
            'to' => '2027-01-17',
            'weekdays' => [1, 3],
            'times' => [['start' => '09:00', 'end' => '10:00'], ['start' => '15:00', 'end' => '16:00']],
            'capacity' => 2,
        ];

        $this->actingAs($admin)->post('/admin/visites/creneaux', $payload)
            ->assertRedirect()
            ->assertSessionHasNoErrors()
            ->assertSessionHas('success', '8 créneaux ajoutés.');

        // 4 jours (lun 4, mer 6, lun 11, mer 13) x 2 horaires = 8
        $this->assertSame(8, VisitSlot::count());
        $this->assertSame(0, VisitSlot::whereDate('date', '2027-01-05')->count());

        $this->actingAs($admin)->post('/admin/visites/creneaux', $payload)->assertRedirect();
        $this->assertSame(8, VisitSlot::count());

        $this->actingAs($admin)->post('/admin/visites/creneaux', [
            ...$payload,
            'times' => [['start' => '10:00', 'end' => '09:00']],
        ])->assertSessionHasErrors('times.0.end');
    }

    public function test_booked_slot_keeps_its_bookings_safe(): void
    {
        $admin = $this->admin();
        $slot = $this->slot(['capacity' => 2]);
        $this->book(['visit_slot_id' => $slot->id]);
        $this->book(['visit_slot_id' => $slot->id, 'email' => 'b@example.com']);

        $this->actingAs($admin)->patch("/admin/visites/creneaux/{$slot->id}", ['capacity' => 1])->assertSessionHasErrors('capacity');

        $this->actingAs($admin)->delete("/admin/visites/creneaux/{$slot->id}");
        $this->assertModelExists($slot);

        $this->actingAs($admin)->get('/admin/visites/creneaux')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Visites/Creneaux')
            ->has('slots.0.bookings', 2)
            ->where('stats.free', 0)
        );
    }

    public function test_cancelling_or_moving_a_visit_frees_the_place(): void
    {
        $admin = $this->admin();
        $slot = $this->slot();
        $this->book(['visit_slot_id' => $slot->id]);
        $visite = Visite::firstOrFail();

        $this->actingAs($admin)->patch("/admin/visites/{$visite->id}", [
            'status' => 'confirmed',
            'confirmed_date' => '2027-01-07',
            'confirmed_time' => '11:00',
        ])->assertSessionHasNoErrors();

        $this->assertNull($visite->fresh()->visit_slot_id);
        $this->assertTrue($slot->fresh()->isBookable());

        $this->book(['visit_slot_id' => $slot->id, 'email' => 'c@example.com'])->assertSessionHasNoErrors();
        $second = Visite::latest('id')->firstOrFail();

        $this->actingAs($admin)->patch("/admin/visites/{$second->id}", ['status' => 'cancelled'])->assertSessionHasNoErrors();
        $this->assertTrue($slot->fresh()->isBookable());
    }
}
