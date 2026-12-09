<?php

use App\Http\Middleware\RoleMiddleware;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use App\Http\Middleware\HandleInertiaRequests;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        $middleware->web(
            append: [
                HandleInertiaRequests::class,
            ]
        );

        $middleware->alias([
            'role' => RoleMiddleware::class,
            'active' => \App\Http\Middleware\EnsureUserIsActive::class,
            'honeypot' => \App\Http\Middleware\Honeypot::class,
            'locale' => \App\Http\Middleware\SetLocale::class,
        ]);

        // Le choix de langue est écrit par le navigateur (bouton FR / EN) : cookie non chiffré.
        $middleware->encryptCookies(except: ['locale']);

        $middleware->redirectGuestsTo('/admin/login');

        // Un admin déjà connecté qui ouvre /admin/login va au tableau de bord.
        $middleware->redirectUsersTo('/admin');
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })
    ->create();