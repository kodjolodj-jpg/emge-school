<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Symfony\Component\HttpFoundation\Response;

/**
 * Règle la langue du site public d'après la route : français ou anglais (/en).
 */
class SetLocale
{
    public const SUPPORTED = ['fr', 'en'];

    public function handle(Request $request, Closure $next, string $locale = 'fr'): Response
    {
        $locale = in_array($locale, self::SUPPORTED, true) ? $locale : 'fr';

        // Accueil français : on respecte la langue choisie lors d'une visite précédente.
        if ($locale === 'fr' && $request->isMethod('GET') && $request->path() === '/' && $this->prefersEnglish($request)) {
            return redirect('/en');
        }

        app()->setLocale($locale);
        Carbon::setLocale($locale);

        return $next($request);
    }

    private function prefersEnglish(Request $request): bool
    {
        $choice = $request->cookie('locale');

        if ($choice !== null) {
            return $choice === 'en';
        }

        // Première visite : navigateur réglé en anglais.
        return $request->getPreferredLanguage(self::SUPPORTED) === 'en'
            && ! str_contains(strtolower((string) $request->header('Accept-Language')), 'fr');
    }
}
