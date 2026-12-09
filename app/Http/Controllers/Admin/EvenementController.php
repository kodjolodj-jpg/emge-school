<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Translations;
use App\Models\Evenement;
use App\Models\EvenementImage;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class EvenementController extends Controller
{
    /** Champs de la version anglaise et leur longueur maximale. */
    private const TRANSLATABLE = ['title' => 255, 'excerpt' => 500, 'description' => 20000, 'location' => 255];

    /*
    |--------------------------------------------------------------------------
    | Liste
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        $search = trim(
            (string) $request->input('search', '')
        );

        $evenements = Evenement::query()
            ->when(
                $search !== '',
                function ($query) use ($search) {
                    $query->where(function ($subQuery) use ($search) {
                        $subQuery
                            ->where(
                                'title',
                                'like',
                                "%{$search}%"
                            )
                            ->orWhere(
                                'location',
                                'like',
                                "%{$search}%"
                            )
                            ->orWhere(
                                'category',
                                'like',
                                "%{$search}%"
                            );
                    });
                }
            )
            ->orderByDesc('event_date')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render(
            'Admin/Evenements/Index',
            [
                'evenements' => $evenements,

                'filters' => [
                    'search' => $search,
                ],
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Création
    |--------------------------------------------------------------------------
    */

    public function create()
    {
        return Inertia::render(
            'Admin/Evenements/Create'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Enregistrement
    |--------------------------------------------------------------------------
    */

    public function store(Request $request)
    {
        $validated = $request->validate([
            ...Translations::rules(self::TRANSLATABLE),
            'title' => [
                'required',
                'string',
                'max:255',
            ],

            'category' => [
                'required',
                'string',
                'max:100',
            ],

            'excerpt' => [
                'nullable',
                'string',
                'max:500',
            ],

            'description' => [
                'required',
                'string',
            ],

            'event_date' => [
                'required',
                'date',
            ],

            'start_time' => [
                'nullable',
                'date_format:H:i',
            ],

            'end_time' => [
                'nullable',
                'date_format:H:i',
                'after:start_time',
            ],

            'location' => [
                'nullable',
                'string',
                'max:255',
            ],

            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'is_published' => [
                'boolean',
            ],

            'is_featured' => [
                'boolean',
            ],
        ]);


        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request
                ->file('image')
                ->store(
                    'evenements',
                    'public'
                );
        }


        Evenement::create([
            'translations' =>
                Translations::clean($validated['translations'] ?? null, self::TRANSLATABLE),

            'title' =>
                $validated['title'],

            'slug' =>
                $this->generateUniqueSlug(
                    $validated['title']
                ),

            'category' =>
                $validated['category'],

            'excerpt' =>
                $validated['excerpt']
                ?? null,

            'description' =>
                $validated['description'],

            'event_date' =>
                $validated['event_date'],

            'start_time' =>
                $validated['start_time']
                ?? null,

            'end_time' =>
                $validated['end_time']
                ?? null,

            'location' =>
                $validated['location']
                ?? null,

            'image' =>
                $imagePath,

            'is_published' =>
                $request->boolean(
                    'is_published'
                ),

            'is_featured' =>
                $request->boolean(
                    'is_featured'
                ),

            'published_at' =>
                $request->boolean(
                    'is_published'
                )
                ? now()
                : null,

            'user_id' =>
                $request->user()?->id,
        ]);


        return redirect()
            ->route(
                'admin.evenements.index'
            )
            ->with(
                'success',
                'Événement créé avec succès.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Modification
    |--------------------------------------------------------------------------
    */

    public function edit(
        Evenement $evenement
    ) {
        $evenement->load('images');

        return Inertia::render(
            'Admin/Evenements/Edit',
            [
                'evenement' => [
                    'id' =>
                        $evenement->id,

                    'title' =>
                        $evenement->title,

                    'slug' =>
                        $evenement->slug,

                    'category' =>
                        $evenement->category,

                    'excerpt' =>
                        $evenement->excerpt,

                    'description' =>
                        $evenement->description,

                    'translations' =>
                        $evenement->translations,

                    'event_date' =>
                        $evenement->event_date
                        ? $evenement
                            ->event_date
                            ->format('Y-m-d')
                        : null,

                    'start_time' =>
                        $evenement->start_time,

                    'end_time' =>
                        $evenement->end_time,

                    'location' =>
                        $evenement->location,

                    'image' =>
                        $evenement->image,

                    'is_published' =>
                        $evenement->is_published,

                    'is_featured' =>
                        $evenement->is_featured,

                    'published_at' =>
                        $evenement->published_at,

                    'images' =>
                        $evenement
                            ->images
                            ->map(
                                function ($image) {
                                    return [
                                        'id' =>
                                            $image->id,

                                        'image' =>
                                            $image->image,

                                        'caption' =>
                                            $image->caption,

                                        'sort_order' =>
                                            $image->sort_order,
                                    ];
                                }
                            )
                            ->values(),

                    'videos' =>
                        $evenement
                            ->videos()
                            ->get()
                            ->map(fn (Video $video) => $video->present())
                            ->values(),
                ],

                'maxVideoMb' => VideoController::maxUploadMb(),
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Mise à jour
    |--------------------------------------------------------------------------
    */

    public function update(
        Request $request,
        Evenement $evenement
    ) {
        $validated = $request->validate([
            ...Translations::rules(self::TRANSLATABLE),
            'title' => [
                'required',
                'string',
                'max:255',
            ],

            'category' => [
                'required',
                'string',
                'max:100',
            ],

            'excerpt' => [
                'nullable',
                'string',
                'max:500',
            ],

            'description' => [
                'required',
                'string',
            ],

            'event_date' => [
                'required',
                'date',
            ],

            'start_time' => [
                'nullable',
                'date_format:H:i',
            ],

            'end_time' => [
                'nullable',
                'date_format:H:i',
                'after:start_time',
            ],

            'location' => [
                'nullable',
                'string',
                'max:255',
            ],

            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'is_published' => [
                'boolean',
            ],

            'is_featured' => [
                'boolean',
            ],
        ]);


        $imagePath =
            $evenement->image;


        if ($request->hasFile('image')) {

            if ($evenement->image) {
                Storage::disk('public')
                    ->delete(
                        $evenement->image
                    );
            }

            $imagePath = $request
                ->file('image')
                ->store(
                    'evenements',
                    'public'
                );
        }


        $wasPublished =
            $evenement->is_published;

        $willBePublished =
            $request->boolean(
                'is_published'
            );


        $evenement->update([
            'translations' =>
                Translations::clean($validated['translations'] ?? null, self::TRANSLATABLE),

            'title' =>
                $validated['title'],

            // L'adresse (slug) ne change plus au renommage :
            // les liens déjà partagés restent valides.
            'slug' =>
                $evenement->slug,

            'category' =>
                $validated['category'],

            'excerpt' =>
                $validated['excerpt']
                ?? null,

            'description' =>
                $validated['description'],

            'event_date' =>
                $validated['event_date'],

            'start_time' =>
                $validated['start_time']
                ?? null,

            'end_time' =>
                $validated['end_time']
                ?? null,

            'location' =>
                $validated['location']
                ?? null,

            'image' =>
                $imagePath,

            'is_published' =>
                $willBePublished,

            'is_featured' =>
                $request->boolean(
                    'is_featured'
                ),

            'published_at' =>
                $willBePublished
                ? (
                    $wasPublished
                    ? $evenement
                        ->published_at
                    : now()
                )
                : null,
        ]);


        return redirect()
            ->route(
                'admin.evenements.index'
            )
            ->with(
                'success',
                'Événement mis à jour avec succès.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Supprimer l'événement
    |--------------------------------------------------------------------------
    */

    public function destroy(
        Evenement $evenement
    ) {
        $evenement->load('images');

        // Supprime aussi les fichiers vidéo envoyés pour cet événement.
        $evenement->videos()->get()->each->delete();


        if ($evenement->image) {
            Storage::disk('public')
                ->delete(
                    $evenement->image
                );
        }


        foreach (
            $evenement->images
            as $galleryImage
        ) {
            Storage::disk('public')
                ->delete(
                    $galleryImage->image
                );
        }


        $evenement->delete();


        return redirect()
            ->route(
                'admin.evenements.index'
            )
            ->with(
                'success',
                'Événement supprimé avec succès.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Ajouter des photos
    |--------------------------------------------------------------------------
    */

    public function storeImages(
        Request $request,
        Evenement $evenement
    ) {
        $request->validate([
            'images' => [
                'required',
                'array',
                'min:1',
                'max:20',
            ],

            'images.*' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],
        ]);


        $currentMaxOrder =
            $evenement
                ->images()
                ->max('sort_order')
            ?? 0;


        foreach (
            $request->file('images')
            as $index => $image
        ) {
            $path = $image->store(
                'evenements/galerie',
                'public'
            );

            $evenement
                ->images()
                ->create([
                    'image' => $path,

                    'sort_order' =>
                        $currentMaxOrder
                        + $index
                        + 1,
                ]);
        }


        return back()->with(
            'success',
            'Photos ajoutées à la galerie.'
        );
    }

    public function updateImageCaption(
        Request $request,
        Evenement $evenement,
        EvenementImage $image
    ) {
        abort_unless(
            $image->evenement_id === $evenement->id,
            404
        );

        $validated = $request->validate([
            'caption' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        $image->update([
            'caption' =>
                $validated['caption']
                ?? null,
        ]);

        return back()->with(
            'success',
            'Légende mise à jour.'
        );
    }

    public function reorderImages(
        Request $request,
        Evenement $evenement
    ) {
        $validated = $request->validate([
            'images' => [
                'required',
                'array',
                'min:1',
            ],

            'images.*.id' => [
                'required',
                'integer',
                'exists:evenement_images,id',
            ],

            'images.*.sort_order' => [
                'required',
                'integer',
                'min:1',
            ],
        ]);


        foreach (
            $validated['images']
            as $item
        ) {
            $image =
                EvenementImage::find(
                    $item['id']
                );


            /*
            | Empêche la modification
            | d'une image appartenant
            | à un autre événement.
            */

            abort_unless(
                $image &&
                $image->evenement_id ===
                $evenement->id,
                404
            );


            $image->update([
                'sort_order' =>
                    $item['sort_order'],
            ]);
        }


        return back()->with(
            'success',
            'Ordre des photos mis à jour.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Supprimer une photo
    |--------------------------------------------------------------------------
    */

    public function destroyImage(
        Evenement $evenement,
        EvenementImage $image
    ) {
        abort_unless(
            $image->evenement_id ===
            $evenement->id,
            404
        );


        Storage::disk('public')
            ->delete(
                $image->image
            );


        $image->delete();


        return back()->with(
            'success',
            'Photo supprimée de la galerie.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Slug unique
    |--------------------------------------------------------------------------
    */

    private function generateUniqueSlug(
        string $title,
        ?int $ignoreId = null
    ): string {
        $baseSlug =
            Str::slug($title) ?: 'evenement';

        $slug = $baseSlug;

        $counter = 1;


        while (
            Evenement::query()
                ->where(
                    'slug',
                    $slug
                )
                ->when(
                    $ignoreId,
                    function ($query) use ($ignoreId) {
                        $query->where(
                            'id',
                            '!=',
                            $ignoreId
                        );
                    }
                )
                ->exists()
        ) {
            $slug =
                $baseSlug
                . '-'
                . $counter;

            $counter++;
        }


        return $slug;
    }
}