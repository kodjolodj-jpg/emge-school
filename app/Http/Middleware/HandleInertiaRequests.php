<?php

namespace App\Http\Middleware;

use App\Models\FeeSchedule;
use App\Models\Setting;
use App\Models\TourStop;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),

            'auth' => [
                'user' => $user
                    ? [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'role' => $user->role,
                        'is_active' => $user->is_active,
                    ]
                    : null,
            ],

            /*
            |--------------------------------------------------------------------------
            | PARAMÈTRES GÉNÉRAUX DE L'ÉCOLE
            |--------------------------------------------------------------------------
            */

            'settings' => function () {

                $settings = Setting::current();

                return [
                    'school_name' =>
                        $settings->school_name,

                    'school_short_name' =>
                        $settings->school_short_name,

                    'slogan' =>
                        $settings->slogan,

                    'logo' =>
                        $settings->logo,

                    'email' =>
                        $settings->email,

                    'phone' =>
                        $settings->phone,

                    'phone_secondary' =>
                        $settings->phone_secondary,

                    'address' =>
                        $settings->address,

                    'city' =>
                        $settings->city,

                    'country' =>
                        $settings->country,

                    'opening_hours' =>
                        $settings->opening_hours,

                    'facebook' =>
                        $settings->facebook,

                    'instagram' =>
                        $settings->instagram,

                    'youtube' =>
                        $settings->youtube,

                    'whatsapp' =>
                        $settings->whatsapp,

                    'footer_description' =>
                        $settings->footer_description,
                ];
            },

            /*
            |--------------------------------------------------------------------------
            | TARIFS ET INFOS PRATIQUES (année publiée)
            |--------------------------------------------------------------------------
            | Source unique pour les pages admission, cycles et la FAQ.
            */

            'tarifs' => fn () => FeeSchedule::publicData(),

            // La visite virtuelle n'apparaît dans le menu qu'une fois un espace publié.
            'locale' => fn () => app()->getLocale(),

            // Le bouton « Traduire automatiquement » n'apparaît que si DeepL est configuré.
            'autoTranslate' => fn () => $request->user() !== null && \App\Support\AutoTranslator::available(),

            'has_tour' => fn () => TourStop::query()->where('is_published', true)->exists(),

            /*
            |--------------------------------------------------------------------------
            | MESSAGES FLASH
            |--------------------------------------------------------------------------
            */

            'flash' => [
                'success' =>
                    fn () =>
                    $request
                        ->session()
                        ->get('success'),

                'error' =>
                    fn () =>
                    $request
                        ->session()
                        ->get('error'),

                // Numéro de dossier affiché après une préinscription
                'reference' =>
                    fn () =>
                    $request
                        ->session()
                        ->get('reference'),
            ],

            /*
            |--------------------------------------------------------------------------
            | NOTIFICATIONS DE L'UTILISATEUR CONNECTÉ
            |--------------------------------------------------------------------------
            */

            'notifications' => function () use ($user) {

                if (!$user) {
                    return [
                        'items' => [],
                        'unread_count' => 0,
                    ];
                }


                $items = $user
                    ->notifications()
                    ->latest()
                    ->take(10)
                    ->get()
                    ->map(
                        function ($notification) {

                            return [
                                'id' =>
                                    $notification->id,

                                'title' =>
                                    $notification
                                        ->data['title']
                                    ?? 'Notification',

                                'message' =>
                                    $notification
                                        ->data['message']
                                    ?? '',

                                'url' =>
                                    $notification
                                        ->data['url']
                                    ?? null,

                                'read_at' =>
                                    $notification
                                        ->read_at
                                        ?->toDateTimeString(),

                                'created_at' =>
                                    $notification
                                        ->created_at
                                        ?->diffForHumans(),
                            ];
                        }
                    )
                    ->values();


                return [
                    'items' => $items,

                    'unread_count' =>
                        $user
                            ->unreadNotifications()
                            ->count(),
                ];
            },
        ];
    }
}