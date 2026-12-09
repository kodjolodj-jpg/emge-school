<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Piège anti-robots pour les formulaires publics.
 *
 * Les formulaires contiennent un champ caché « website » invisible
 * pour les humains. Les robots qui remplissent tous les champs le
 * remplissent aussi : on fait alors semblant d'accepter la demande
 * sans rien enregistrer ni envoyer.
 */
class Honeypot
{
    public const FIELD = 'website';

    public function handle(Request $request, Closure $next): Response
    {
        if (filled($request->input(self::FIELD))) {
            return back()->with(
                'success',
                __('Votre demande a bien été envoyée.')
            );
        }

        return $next($request);
    }
}
