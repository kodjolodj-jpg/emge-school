<?php

namespace Tests;

use Illuminate\Foundation\Testing\TestCase as BaseTestCase;

abstract class TestCase extends BaseTestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        // Symfony envoie « en-us » par défaut, ce qui renverrait l'accueil vers /en.
        // On simule un visiteur francophone, comme la plupart des familles.
        $this->withHeader('Accept-Language', 'fr-FR,fr;q=0.9');
    }
}
