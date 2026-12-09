<?php

use App\Http\Controllers\Admin\ActualiteController as AdminActualiteController;
use App\Http\Controllers\Admin\EvenementController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\PreinscriptionController as AdminPreinscriptionController;
use App\Http\Controllers\Admin\TourStopController;
use App\Http\Controllers\Admin\VideoController;
use App\Http\Controllers\Admin\VisiteController as AdminVisiteController;
use App\Http\Controllers\Admin\VisitSlotController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\FeeScheduleController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;


use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

use Inertia\Inertia;


/*
|--------------------------------------------------------------------------
| SITE PUBLIC : français et anglais
|--------------------------------------------------------------------------
| Les mêmes pages existent en français (/contact) et en anglais
| (/en/contact). Le middleware « locale » règle la langue de la requête.
*/

Route::middleware('locale:fr')
    ->group(base_path('routes/public.php'));

Route::prefix('en')
    ->name('en.')
    ->middleware('locale:en')
    ->group(base_path('routes/public.php'));


/*
|--------------------------------------------------------------------------
| CONNEXION ADMIN
|--------------------------------------------------------------------------
*/

Route::middleware(
    'guest'
)->group(function () {

    Route::get(
        '/admin/login',
        function () {

            return Inertia::render(
                'Admin/Login'
            );
        }
    )->name(
            'admin.login'
        );


    Route::post(
        '/admin/login',
        function (Request $request) {

            $credentials =
                $request->validate([
                    'email' => [
                        'required',
                        'email',
                    ],

                    'password' => [
                        'required',
                        'string',
                    ],
                ]);


            if (
                Auth::attempt(
                    [
                        'email' =>
                            $credentials['email'],

                        'password' =>
                            $credentials['password'],

                        'is_active' =>
                            true,
                    ],
                    $request->boolean('remember')
                )
            ) {

                /*
                |--------------------------------------------------------------------------
                | Protection contre la fixation de session
                |--------------------------------------------------------------------------
                */

                $request
                    ->session()
                    ->regenerate();


                return redirect()
                    ->intended(
                        '/admin'
                    );
            }


            return back()

                ->withErrors([
                    'email' =>
                        'Adresse e-mail ou mot de passe incorrect.',
                ])

                ->onlyInput(
                    'email'
                );
        }
    )->middleware('throttle:login')
        ->name(
            'admin.login.submit'
        );
});


/*
|--------------------------------------------------------------------------
| DÉCONNEXION
|--------------------------------------------------------------------------
*/

Route::post(
    '/admin/logout',
    function (Request $request) {

        Auth::logout();


        $request
            ->session()
            ->invalidate();


        $request
            ->session()
            ->regenerateToken();


        return redirect(
            '/admin/login'
        );
    }
)
    ->middleware('auth')
    ->name(
        'admin.logout'
    );


Route::middleware(['auth', 'active'])
    ->prefix(
        'admin'
    )
    ->name(
        'admin.'
    )
    ->group(function () {


        /*
        |--------------------------------------------------------------------------
        | DASHBOARD
        |--------------------------------------------------------------------------
        */

        Route::get(
            '/',
            [
                DashboardController::class,
                'index',
            ]
        )->name(
                'dashboard'
            );

        /*
|--------------------------------------------------------------------------
| NOTIFICATIONS ADMIN
|--------------------------------------------------------------------------
*/

        /*
|--------------------------------------------------------------------------
| NOTIFICATIONS ADMIN
|--------------------------------------------------------------------------
*/

        /*
        |--------------------------------------------------------------------------
        | TOUT MARQUER COMME LU
        |--------------------------------------------------------------------------
        |
        | IMPORTANT :
        | Cette route doit rester AVANT la route dynamique
        | notifications/{notification}/read
        |
        */

        Route::patch(
            'notifications/read-all',
            function (Request $request) {

                $request
                    ->user()
                    ->unreadNotifications()
                    ->update([
                        'read_at' => now(),
                    ]);

                return back();
            }
        )->name(
                'notifications.read-all'
            );


        /*
        |--------------------------------------------------------------------------
        | MARQUER UNE NOTIFICATION COMME LUE
        |--------------------------------------------------------------------------
        */

        Route::patch(
            'notifications/{notification}/read',
            function (Request $request, string $notification) {

                $item = $request
                    ->user()
                    ->notifications()
                    ->where(
                        'id',
                        $notification
                    )
                    ->firstOrFail();

                $item->markAsRead();

                return back();
            }
        )->name(
                'notifications.read'
            );


        Route::delete(
            'notifications/{notification}',
            function (Request $request, string $notification) {
                $item = $request
                    ->user()
                    ->notifications()
                    ->where(
                        'id',
                        $notification
                    )
                    ->firstOrFail();

                $item->delete();

                return back()->with(
                    'success',
                    'Notification supprimée.'
                );
            }
        )->name(
                'admin.notifications.destroy'
            );

        /*
        |--------------------------------------------------------------------------
        | SECRÉTAIRE + SUPER ADMIN
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'role:super_admin,secretary'
        )->group(function () {


            /*
            |--------------------------------------------------------------------------
            | ACTUALITÉS
            |--------------------------------------------------------------------------
            */

            Route::resource(
                'actualites',
                AdminActualiteController::class
            )->except([
                        'show',
                    ]);


            /*
            |--------------------------------------------------------------------------
            | GALERIE DES ÉVÉNEMENTS
            |--------------------------------------------------------------------------
            */

            Route::post(
                'evenements/{evenement}/images',
                [
                    EvenementController::class,
                    'storeImages',
                ]
            )->name(
                    'evenements.images.store'
                );


            Route::patch(
                'evenements/{evenement}/images/reorder',
                [
                    EvenementController::class,
                    'reorderImages',
                ]
            )->name(
                    'evenements.images.reorder'
                );


            Route::patch(
                'evenements/{evenement}/images/{image}/caption',
                [
                    EvenementController::class,
                    'updateImageCaption',
                ]
            )->name(
                    'evenements.images.caption'
                );


            Route::delete(
                'evenements/{evenement}/images/{image}',
                [
                    EvenementController::class,
                    'destroyImage',
                ]
            )->name(
                    'evenements.images.destroy'
                );


            /*
            |--------------------------------------------------------------------------
            | ÉVÉNEMENTS
            |--------------------------------------------------------------------------
            */

            Route::resource(
                'evenements',
                EvenementController::class
            )->except([
                        'show',
                    ]);


            /*
            |--------------------------------------------------------------------------
            | GALERIE GÉNÉRALE
            |--------------------------------------------------------------------------
            */

            Route::get(
                'galerie',
                [
                    MediaController::class,
                    'index',
                ]
            )->name(
                    'galerie.index'
                );


            // Traduction automatique des contenus (bouton dans les formulaires)
            Route::post('traduction', \App\Http\Controllers\Admin\TranslationController::class)
                ->middleware('throttle:30,1')
                ->name('translate');

            // Vidéos de la galerie et des événements (fichier ou lien)
            Route::post('videos', [VideoController::class, 'store'])->name('videos.store');
            Route::patch('videos/{video}', [VideoController::class, 'update'])->name('videos.update');
            Route::post('videos/{video}/deplacer', [VideoController::class, 'move'])->name('videos.move');
            Route::delete('videos/{video}', [VideoController::class, 'destroy'])->name('videos.destroy');


            Route::post(
                'galerie',
                [
                    MediaController::class,
                    'store',
                ]
            )->name(
                    'galerie.store'
                );

            Route::patch(
                'galerie/reorder',
                [
                    MediaController::class,
                    'reorder',
                ]
            )->name(
                    'galerie.reorder'
                );


            Route::patch(
                'galerie/{media}',
                [
                    MediaController::class,
                    'update',
                ]
            )->name(
                    'galerie.update'
                );


            Route::delete(
                'galerie/{media}',
                [
                    MediaController::class,
                    'destroy',
                ]
            )->name(
                    'galerie.destroy'
                );


            /*
            |--------------------------------------------------------------------------
            | VISITES
            |--------------------------------------------------------------------------
            */

            Route::get(
                'visites',
                [
                    AdminVisiteController::class,
                    'index',
                ]
            )->name('visites.index');


            // Créneaux de visite ouverts aux familles
            Route::get('visites/creneaux', [VisitSlotController::class, 'index'])->name('visites.slots.index');
            Route::post('visites/creneaux', [VisitSlotController::class, 'store'])->name('visites.slots.store');
            Route::patch('visites/creneaux/{slot}', [VisitSlotController::class, 'update'])->name('visites.slots.update');
            Route::delete('visites/creneaux/{slot}', [VisitSlotController::class, 'destroy'])->name('visites.slots.destroy');

            // Visite virtuelle : espaces de l'école, photos et vue 360° facultative
            Route::get('visite-virtuelle', [TourStopController::class, 'index'])->name('tour.index');
            Route::post('visite-virtuelle', [TourStopController::class, 'store'])->name('tour.store');
            Route::patch('visite-virtuelle/photos/{photo}', [TourStopController::class, 'updatePhoto'])->name('tour.photos.update');
            Route::delete('visite-virtuelle/photos/{photo}', [TourStopController::class, 'destroyPhoto'])->name('tour.photos.destroy');
            Route::patch('visite-virtuelle/{stop}', [TourStopController::class, 'update'])->name('tour.update');
            Route::delete('visite-virtuelle/{stop}', [TourStopController::class, 'destroy'])->name('tour.destroy');
            Route::post('visite-virtuelle/{stop}/publication', [TourStopController::class, 'togglePublished'])->name('tour.publish');
            Route::post('visite-virtuelle/{stop}/deplacer', [TourStopController::class, 'move'])->name('tour.move');
            Route::post('visite-virtuelle/{stop}/photos', [TourStopController::class, 'storePhotos'])->name('tour.photos.store');
            Route::post('visite-virtuelle/{stop}/panorama', [TourStopController::class, 'storePanorama'])->name('tour.panorama.store');
            Route::delete('visite-virtuelle/{stop}/panorama', [TourStopController::class, 'destroyPanorama'])->name('tour.panorama.destroy');


            Route::patch(
                'visites/{visite}',
                [
                    AdminVisiteController::class,
                    'update',
                ]
            )->name('visites.update');


            Route::delete(
                'visites/{visite}',
                [
                    AdminVisiteController::class,
                    'destroy',
                ]
            )->name('visites.destroy');


            /*
            |--------------------------------------------------------------------------
            | PRÉINSCRIPTIONS
            |--------------------------------------------------------------------------
            |
            | Ici nous utilisons maintenant le vrai contrôleur.
            |
            */

            Route::get(
                'preinscriptions',
                [
                    AdminPreinscriptionController::class,
                    'index',
                ]
            )->name(
                    'preinscriptions.index'
                );

            Route::patch(
                'preinscriptions/{preinscription}/status',
                [
                    AdminPreinscriptionController::class,
                    'updateStatus',
                ]
            )->name(
                    'preinscriptions.status'
                );

            // Pièce jointe d'un dossier (fichier privé, réservé à l'administration)
            Route::get(
                'preinscriptions/{preinscription}/documents/{document}',
                [AdminPreinscriptionController::class, 'document']
            )->name('preinscriptions.document');


            Route::delete(
                'preinscriptions/{preinscription}',
                [
                    AdminPreinscriptionController::class,
                    'destroy',
                ]
            )->name(
                    'preinscriptions.destroy'
                );

            Route::get(
                'messages',
                [AdminContactMessageController::class, 'index']
            )->name('messages.index');

            Route::patch(
                'messages/{contactMessage}/read',
                [AdminContactMessageController::class, 'markAsRead']
            )->name('messages.read');

            Route::post(
                'messages/{contactMessage}/reply',
                [AdminContactMessageController::class, 'reply']
            )->name('messages.reply');

            Route::delete(
                'messages/{contactMessage}',
                [AdminContactMessageController::class, 'destroy']
            )->name('messages.destroy');

            /*
            |--------------------------------------------------------------------------
            | PARAMÈTRES
            |--------------------------------------------------------------------------
            */

            Route::get(
                'parametres',
                [
                    SettingController::class,
                    'edit',
                ]
            )->name(
                    'parametres.index'
                );


            Route::post(
                'parametres',
                [
                    SettingController::class,
                    'update',
                ]
            )->name(
                    'parametres.update'
                );


            Route::delete('parametres/logo', [SettingController::class, 'resetLogo'])->name('parametres.logo.reset');


            /*
            |--------------------------------------------------------------------------
            | TARIFS ET INFOS PRATIQUES (par année scolaire)
            |--------------------------------------------------------------------------
            */

            Route::get('tarifs', [FeeScheduleController::class, 'index'])
                ->name('tarifs.index');

            Route::post('tarifs', [FeeScheduleController::class, 'store'])
                ->name('tarifs.store');

            Route::put('tarifs/{tarif}', [FeeScheduleController::class, 'update'])
                ->name('tarifs.update');

            Route::patch('tarifs/{tarif}/publier', [FeeScheduleController::class, 'publish'])
                ->name('tarifs.publish');

            Route::delete('tarifs/{tarif}', [FeeScheduleController::class, 'destroy'])
                ->name('tarifs.destroy');


        });


        /*
        |--------------------------------------------------------------------------
        | SUPER ADMIN UNIQUEMENT
        |--------------------------------------------------------------------------
        */

        Route::middleware(
            'role:super_admin'
        )->group(function () {


            /*
            |--------------------------------------------------------------------------
            | UTILISATEURS
            |--------------------------------------------------------------------------
            */

            Route::get(
                'utilisateurs',
                [
                    UserController::class,
                    'index',
                ]
            )->name(
                    'utilisateurs.index'
                );


            Route::post(
                'utilisateurs',
                [
                    UserController::class,
                    'store',
                ]
            )->name(
                    'utilisateurs.store'
                );


            Route::patch(
                'utilisateurs/{user}',
                [
                    UserController::class,
                    'update',
                ]
            )->name(
                    'utilisateurs.update'
                );


            Route::delete(
                'utilisateurs/{user}',
                [
                    UserController::class,
                    'destroy',
                ]
            )->name(
                    'utilisateurs.destroy'
                );
        });

    });