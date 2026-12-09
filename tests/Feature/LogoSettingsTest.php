<?php

namespace Tests\Feature;

use App\Models\Setting;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class LogoSettingsTest extends TestCase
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
            'name' => 'Direction',
            'email' => 'direction@example.com',
            'password' => Hash::make('Bon-MotDePasse-123'),
            'role' => 'super_admin',
            'is_active' => true,
        ]);
    }

    private function sendLogo(UploadedFile $file)
    {
        return $this->actingAs($this->admin())->post('/admin/parametres', [
            'school_name' => 'Complexe Scolaire Bilingue E.M.G.E.',
            'school_short_name' => 'E.M.G.E.',
            'logo' => $file,
        ]);
    }

    public function test_svg_logo_is_accepted_and_cleaned(): void
    {
        $svg = '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>alert(2)</script><circle r="10"/></svg>';

        $this->sendLogo(UploadedFile::fake()->createWithContent('logo.svg', $svg))
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $path = Setting::current()->logo;
        $this->assertStringEndsWith('.svg', $path);

        $stored = Storage::disk('public')->get($path);
        $this->assertStringContainsString('<circle', $stored);
        $this->assertStringNotContainsString('script', $stored);
        $this->assertStringNotContainsString('onload', $stored);
    }

    public function test_fake_svg_and_non_images_are_refused(): void
    {
        $this->sendLogo(UploadedFile::fake()->createWithContent('logo.svg', '<html><script>x</script></html>'))
            ->assertSessionHasErrors('logo');

        $this->sendLogo(UploadedFile::fake()->createWithContent('logo.png', 'pas une image'))
            ->assertSessionHasErrors('logo');

        $this->assertNull(Setting::current()->logo);
    }

    public function test_png_logo_still_works_and_can_be_reset_to_the_official_one(): void
    {
        $this->sendLogo(UploadedFile::fake()->image('logo.png', 300, 300))->assertSessionHasNoErrors();

        $path = Setting::current()->logo;
        Storage::disk('public')->assertExists($path);

        $this->actingAs(User::firstOrFail())->delete('/admin/parametres/logo')->assertRedirect();

        $this->assertNull(Setting::current()->fresh()->logo);
        Storage::disk('public')->assertMissing($path);
    }
}
