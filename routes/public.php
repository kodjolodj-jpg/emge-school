<?php

/*
|--------------------------------------------------------------------------
| Site public
|--------------------------------------------------------------------------
| Ces routes sont chargées deux fois par routes/web.php : en français
| (adresses sans préfixe) et en anglais (préfixe /en, noms « en.* »).
| Pour une redirection vers une page publique, utiliser LocalizedRoute
| afin de rester dans la langue du visiteur.
*/

use App\Http\Controllers\ActualiteController;
use App\Http\Controllers\VisiteController;
use App\Http\Controllers\VisiteVirtuelleController;
use App\Http\Controllers\ContactMessageController;
use App\Http\Controllers\PreinscriptionController;
use App\Http\Controllers\SuiviController;
use App\Models\Actualite;
use App\Models\Evenement;
use App\Models\EvenementImage;
use App\Models\Media;
use App\Models\Video;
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
