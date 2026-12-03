<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Les tests n'ont pas besoin des fichiers compilés par Vite.
        $this->withoutVite();
    }

    public function test_the_application_returns_a_successful_response(): void
    {
        $this->get('/')->assertOk();
    }

    public function test_public_events_page_is_available(): void
    {
        $this->get('/evenements')->assertOk();
    }

    public function test_public_contact_page_is_available(): void
    {
        $this->get('/contact')->assertOk();
    }
}
