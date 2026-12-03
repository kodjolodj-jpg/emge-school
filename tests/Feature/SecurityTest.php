<?php

namespace Tests\Feature;

use App\Models\ContactMessage;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class SecurityTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->withoutVite();
    }

    public function test_honeypot_silently_drops_bot_submissions(): void
    {
        $this->from('/')
            ->post('/contact', [
                'name' => 'Robot',
                'email' => 'robot@example.com',
                'phone' => '90000000',
                'subject' => 'Spam',
                'message' => 'Message de spam',
                'website' => 'http://spam.example',
            ])
            ->assertRedirect('/')
            ->assertSessionHas('success');

        $this->assertSame(0, ContactMessage::count());
    }

    public function test_admin_login_is_rate_limited(): void
    {
        User::create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);

        for ($i = 0; $i < 5; $i++) {
            $this->from('/admin/login')->post('/admin/login', [
                'email' => 'admin@example.com',
                'password' => 'mauvais',
            ]);
        }

        $this->from('/admin/login')
            ->post('/admin/login', [
                'email' => 'admin@example.com',
                'password' => 'Bon-MotDePasse-123',
            ])
            ->assertSessionHasErrors('email');

        $this->assertGuest();
    }

    public function test_seeder_does_not_use_a_hardcoded_password(): void
    {
        $this->seed();

        $admin = User::where('email', 'fondatrice@emge.tg')->firstOrFail();

        $this->assertFalse(Hash::check('ChangeMoi123!', $admin->password));
    }

    public function test_seeder_never_resets_an_existing_password(): void
    {
        User::create([
            'name' => 'Fondatrice EMGE',
            'email' => 'fondatrice@emge.tg',
            'password' => Hash::make('Mon-Vrai-MotDePasse-1'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);

        $this->seed();

        $admin = User::where('email', 'fondatrice@emge.tg')->firstOrFail();

        $this->assertTrue(Hash::check('Mon-Vrai-MotDePasse-1', $admin->password));
    }
}
