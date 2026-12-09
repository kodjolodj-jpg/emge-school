<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        /*
        |--------------------------------------------------------------------------
        | HTTPS
        |--------------------------------------------------------------------------
        | Force les liens en https uniquement si APP_URL est en https
        | (ne casse donc rien en local ou sur un hébergement http).
        */

        if (str_starts_with((string) config('app.url'), 'https://')) {
            URL::forceScheme('https');
        }

        /*
        |--------------------------------------------------------------------------
        | Politique de mots de passe des comptes administrateurs
        |--------------------------------------------------------------------------
        */

        Password::defaults(function () {
            return Password::min(10)
                ->letters()
                ->mixedCase()
                ->numbers();
        });

        /*
        |--------------------------------------------------------------------------
        | Limitation des tentatives
        |--------------------------------------------------------------------------
        */

        // Connexion admin : 5 essais par minute pour un même e-mail + IP,
        // et 20 par minute par IP (contre le test de nombreux comptes).
        RateLimiter::for('login', function (Request $request) {
            $email = Str::lower((string) $request->input('email'));

            $response = fn () => back()
                ->withErrors([
                    'email' => 'Trop de tentatives de connexion. Réessayez dans une minute.',
                ])
                ->onlyInput('email');

            return [
                Limit::perMinute(5)
                    ->by($email . '|' . $request->ip())
                    ->response($response),
                Limit::perMinute(20)
                    ->by('login-ip|' . $request->ip())
                    ->response($response),
            ];
        });

        // Formulaires publics (contact, visite, préinscription) :
        // 3 envois par minute et 15 par jour pour une même IP.
        RateLimiter::for('public-forms', function (Request $request) {
            $response = fn () => back()
                ->withErrors([
                    'form' => __('Vous avez envoyé trop de demandes. Merci de réessayer plus tard ou de nous appeler.'),
                ])
                ->withInput();

            return [
                Limit::perMinute(3)
                    ->by('forms-min|' . $request->ip())
                    ->response($response),
                Limit::perDay(15)
                    ->by('forms-day|' . $request->ip())
                    ->response($response),
            ];
        });
    }
}
