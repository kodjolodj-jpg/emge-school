<?php

use App\Http\Controllers\ActualiteController;
use App\Http\Controllers\Admin\ActualiteController as AdminActualiteController;
use App\Http\Controllers\Admin\EvenementController;
use App\Http\Controllers\Admin\MediaController;
use App\Http\Controllers\Admin\PreinscriptionController as AdminPreinscriptionController;
use App\Http\Controllers\VisiteController;
use App\Http\Controllers\VisiteVirtuelleController;
use App\Http\Controllers\Admin\TourStopController;
use App\Http\Controllers\Admin\VideoController;
use App\Http\Controllers\Admin\VisiteController as AdminVisiteController;
use App\Http\Controllers\Admin\VisitSlotController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\FeeScheduleController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\Admin\ContactMessageController as AdminContactMessageController;
use App\Http\Controllers\PreinscriptionController;
use App\Http\Controllers\SuiviController;

use App\Models\Actualite;
use App\Models\Evenement;
use App\Models\EvenementImage;
use App\Models\Media;
use App\Models\Video;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

use Inertia\Inertia;


/*
|--------------------------------------------------------------------------
| PAGE D'ACCUEIL
|--------------------------------------------------------------------------
*/

Route::get('/', function () {

    /*
    |--------------------------------------------------------------------------
    | Actualités mises en avant
    |--------------------------------------------------------------------------
    */

    $actualites = Actualite::query()
        ->where('is_published', true)
        ->where('is_featured', true)
        ->where(function ($query) {
            $query->whereNull('published_at')
                ->orWhere('published_at', '<=', now());
        })
        ->orderByDesc('published_at')
        ->limit(5)
        ->get([
            'id',
            'title',
            'slug',
            'category',
            'excerpt',
            'image',
            'published_at',
        ]);


    /*
    |--------------------------------------------------------------------------
    | Fallback : dernières actualités
    |--------------------------------------------------------------------------
    */

    if ($actualites->isEmpty()) {

        $actualites = Actualite::query()
            ->where('is_published', true)
            ->where(function ($query) {
                $query->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            })
            ->orderByDesc('published_at')
            ->limit(5)
            ->get([
                'id',
                'title',
                'slug',
                'category',
                'excerpt',
                'image',
                'published_at',
            ]);
    }


    return Inertia::render('Home', [
        'actualites' => $actualites,
    ]);

})->name('home');


/*
|--------------------------------------------------------------------------
| CYCLES
|--------------------------------------------------------------------------
*/

Route::get('/cycles', function () {

    return Inertia::render('Cycles');

})->name('cycles');


/*
|--------------------------------------------------------------------------
| ADMISSIONS
|--------------------------------------------------------------------------
*/

Route::get(
    '/admissions/maternelle',
    function () {

        return Inertia::render(
            'AdmissionMaternelle'
        );
    }
)->name('admissions.maternelle');


Route::get(
    '/admissions/primaire',
    function () {

        return Inertia::render(
            'AdmissionPrimaire'
        );
    }
)->name('admissions.primaire');


Route::get(
    '/admissions/college',
    function () {

        return Inertia::render(
            'AdmissionCollege'
        );
    }
)->name('admissions.college');


/*
|--------------------------------------------------------------------------
| MÉDIAS
|--------------------------------------------------------------------------
|
| La galerie publique regroupe :
| - les photos de la galerie générale publiées ;
| - les photos des événements publiés.
|
*/

Route::get('/medias', function () {

    /*
    |--------------------------------------------------------------------------
    | GALERIE GÉNÉRALE
    |--------------------------------------------------------------------------
    */

    $mediasGeneraux = Media::query()
        ->where(
            'is_published',
            true
        )
        ->orderBy(
            'sort_order'
        )
        ->orderByDesc(
            'created_at'
        )
        ->get()
        ->map(
            function ($media) {

                return [
                    'id' =>
                        'media-' .
                        $media->id,

                    'image' =>
                        $media->image,

                    'title' =>
                        $media->title,

                    'caption' =>
                        $media->caption,

                    'category' =>
                        $media->category,

                    'sort_order' =>
                        $media->sort_order,

                    'source' =>
                        'general',

                    'created_at' =>
                        $media
                            ->created_at
                                ?->toISOString(),

                    'evenement' =>
                        null,
                ];
            }
        );


    /*
    |--------------------------------------------------------------------------
    | PHOTOS DES ÉVÉNEMENTS
    |--------------------------------------------------------------------------
    */

    $photosEvenements =
        EvenementImage::query()

            ->whereHas(
                'evenement',
                function ($query) {

                    $query->where(
                        'is_published',
                        true
                    );
                }
            )

            ->with([
                'evenement:id,title,slug,category,event_date,is_published',
            ])

            ->get()

            ->map(
                function ($photo) {

                    return [
                        'id' =>
                            'event-' .
                            $photo->id,

                        'image' =>
                            $photo->image,

                        'title' =>
                            null,

                        'caption' =>
                            $photo->caption,

                        'category' =>
                            $photo
                                ->evenement
                                ->category,

                        'sort_order' =>
                            $photo->sort_order,

                        'source' =>
                            'event',

                        'created_at' =>
                            $photo
                                ->created_at
                                    ?->toISOString(),

                        'evenement' => [

                            'id' =>
                                $photo
                                    ->evenement
                                    ->id,

                            'title' =>
                                $photo
                                    ->evenement
                                    ->title,

                            'slug' =>
                                $photo
                                    ->evenement
                                    ->slug,

                            'category' =>
                                $photo
                                    ->evenement
                                    ->category,

                            'event_date' =>
                                $photo
                                    ->evenement
                                    ->event_date
                                        ?->format(
                                        'Y-m-d'
                                    ),
                        ],
                    ];
                }
            );


    /*
    |--------------------------------------------------------------------------
    | FUSION DES DEUX GALERIES
    |--------------------------------------------------------------------------
    */

    $photos =
        $mediasGeneraux
            ->concat(
                $photosEvenements
            )

            ->sortByDesc(
                'created_at'
            )

            ->values();


    /*
    |--------------------------------------------------------------------------
    | VIDÉOS (galerie générale et événements publiés)
    |--------------------------------------------------------------------------
    */

    $videos = Video::query()
        ->where('is_published', true)
        ->where(fn ($query) => $query
            ->whereNull('evenement_id')
            ->orWhereHas('evenement', fn ($q) => $q->where('is_published', true)))
        ->with('evenement:id,title,slug,category')
        ->latest()
        ->get()
        ->map(fn (Video $video) => [
            ...$video->present(),
            'category' => $video->evenement?->category ?? $video->category,
            'evenement' => $video->evenement ? [
                'title' => $video->evenement->title,
                'slug' => $video->evenement->slug,
            ] : null,
        ])
        ->values();


    return Inertia::render(
        'Medias',
        [
            'photos' =>
                $photos,

            'videos' =>
                $videos,
        ]
    );

})->name('medias');


/*
|--------------------------------------------------------------------------
| VISITE
|--------------------------------------------------------------------------
|
| Nous connecterons cette page à la base de données
| dans le prochain module.
|
*/

Route::get(
    '/visite',
    [
        VisiteController::class,
        'create',
    ]
)->name('visite');


Route::get('/visite-virtuelle', [VisiteVirtuelleController::class, 'show'])->name('visite-virtuelle');


Route::post(
    '/visite',
    [
        VisiteController::class,
        'store',
    ]
)->middleware(['throttle:public-forms', 'honeypot'])
    ->name('visite.store');

/*
|--------------------------------------------------------------------------
| PRÉINSCRIPTION PUBLIQUE
|--------------------------------------------------------------------------
*/

Route::get(
    '/preinscription',
    [
        PreinscriptionController::class,
        'create',
    ]
)->name(
        'preinscription'
    );


Route::post(
    '/preinscription',
    [
        PreinscriptionController::class,
        'store',
    ]
)->middleware(['throttle:public-forms', 'honeypot'])
    ->name(
        'preinscription.store'
    );

/*
|--------------------------------------------------------------------------
| SUIVI D'UN DOSSIER DE PRÉINSCRIPTION (familles)
|--------------------------------------------------------------------------
*/

Route::get('/suivi', [SuiviController::class, 'show'])->name('suivi');

Route::post('/suivi', [SuiviController::class, 'lookup'])
    ->middleware(['throttle:public-forms', 'honeypot'])
    ->name('suivi.lookup');

Route::post('/suivi/documents', [SuiviController::class, 'upload'])
    ->middleware('throttle:public-forms')
    ->name('suivi.documents');

Route::post('/suivi/quitter', [SuiviController::class, 'logout'])->name('suivi.logout');

/*
|--------------------------------------------------------------------------
| ACTUALITÉS PUBLIQUES
|--------------------------------------------------------------------------
*/

Route::get(
    '/actualites',
    [ActualiteController::class, 'index']
)->name('actualites.index');

Route::get(
    '/actualites/{slug}',
    [ActualiteController::class, 'show']
)->name('actualites.show');


/*
|--------------------------------------------------------------------------
| ÉVÉNEMENTS - LISTE PUBLIQUE
|--------------------------------------------------------------------------
*/

Route::get(
    '/evenements',
    function () {

        /*
        |--------------------------------------------------------------------------
        | Événements à venir
        |--------------------------------------------------------------------------
        */

        $evenementsAVenir =
            Evenement::query()

                ->with('coverVideo')
                ->withCount(['videos as published_videos_count' => fn ($q) => $q->where('is_published', true)])

                ->where(
                    'is_published',
                    true
                )

                ->whereDate(
                    'event_date',
                    '>=',
                    today()
                )

                ->orderBy(
                    'event_date'
                )

                ->get()

                ->map(
                    function ($evenement) {

                        return [
                            'id' =>
                                $evenement->id,

                            'title' =>
                                $evenement->title,

                            'slug' =>
                                $evenement->slug,

                            'category' =>
                                $evenement
                                    ->category,

                            'excerpt' =>
                                $evenement
                                    ->excerpt,

                            'event_date' =>
                                $evenement
                                    ->event_date
                                        ?->format(
                                        'Y-m-d'
                                    ),

                            'start_time' =>
                                $evenement
                                    ->start_time,

                            'end_time' =>
                                $evenement
                                    ->end_time,

                            'location' =>
                                $evenement
                                    ->location,

                            'image' =>
                                $evenement
                                    ->image,

                            'is_featured' =>
                                $evenement
                                    ->is_featured,

                            'video' =>
                                $evenement->cardVideo(),
                        ];
                    }
                );


        /*
        |--------------------------------------------------------------------------
        | Événements passés
        |--------------------------------------------------------------------------
        */

        $evenementsPasses =
            Evenement::query()

                ->with('coverVideo')
                ->withCount(['videos as published_videos_count' => fn ($q) => $q->where('is_published', true)])

                ->where(
                    'is_published',
                    true
                )

                ->whereDate(
                    'event_date',
                    '<',
                    today()
                )

                ->orderByDesc(
                    'event_date'
                )

                ->get()

                ->map(
                    function ($evenement) {

                        return [
                            'id' =>
                                $evenement->id,

                            'title' =>
                                $evenement->title,

                            'slug' =>
                                $evenement->slug,

                            'category' =>
                                $evenement
                                    ->category,

                            'excerpt' =>
                                $evenement
                                    ->excerpt,

                            'event_date' =>
                                $evenement
                                    ->event_date
                                        ?->format(
                                        'Y-m-d'
                                    ),

                            'start_time' =>
                                $evenement
                                    ->start_time,

                            'end_time' =>
                                $evenement
                                    ->end_time,

                            'location' =>
                                $evenement
                                    ->location,

                            'image' =>
                                $evenement
                                    ->image,

                            'video' =>
                                $evenement->cardVideo(),
                        ];
                    }
                );


        return Inertia::render(
            'Evenements',
            [
                'evenementsAVenir' =>
                    $evenementsAVenir,

                'evenementsPasses' =>
                    $evenementsPasses,
            ]
        );
    }
)->name(
        'evenements.index'
    );


/*
|--------------------------------------------------------------------------
| ÉVÉNEMENT - PAGE DÉTAILLÉE
|--------------------------------------------------------------------------
*/

Route::get(
    '/evenements/{evenement:slug}',
    function (Evenement $evenement) {

        /*
        |--------------------------------------------------------------------------
        | Seuls les événements publiés sont accessibles
        |--------------------------------------------------------------------------
        */

        abort_unless(
            $evenement->is_published,
            404
        );


        /*
        |--------------------------------------------------------------------------
        | Galerie
        |--------------------------------------------------------------------------
        */

        $evenement->load(
            'images'
        );


        return Inertia::render(
            'EvenementShow',
            [
                'evenement' => [

                    'id' =>
                        $evenement->id,

                    'title' =>
                        $evenement->title,

                    'slug' =>
                        $evenement->slug,

                    'category' =>
                        $evenement
                            ->category,

                    'excerpt' =>
                        $evenement
                            ->excerpt,

                    'description' =>
                        $evenement
                            ->description,

                    'event_date' =>
                        $evenement
                            ->event_date
                                ?->format(
                                'Y-m-d'
                            ),

                    'start_time' =>
                        $evenement
                            ->start_time,

                    'end_time' =>
                        $evenement
                            ->end_time,

                    'location' =>
                        $evenement
                            ->location,

                    'image' =>
                        $evenement
                            ->image,

                    'images' =>
                        $evenement
                            ->images
                            ->map(
                                function ($image) {

                                    return [
                                        'id' =>
                                            $image->id,

                                        'image' =>
                                            $image
                                                ->image,

                                        'caption' =>
                                            $image
                                                ->caption,

                                        'sort_order' =>
                                            $image
                                                ->sort_order,
                                    ];
                                }
                            )
                            ->values(),

                    'videos' =>
                        $evenement
                            ->videos()
                            ->where('is_published', true)
                            ->get()
                            ->map(fn (Video $video) => $video->present())
                            ->values(),
                ],
            ]
        );
    }
)->name(
        'evenements.show'
    );

Route::get('/contact', fn () => Inertia::render('Contact'))
    ->name('contact');

Route::post(
    '/contact',
    [ContactMessageController::class, 'store']
)->middleware(['throttle:public-forms', 'honeypot'])
    ->name('contact.store');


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