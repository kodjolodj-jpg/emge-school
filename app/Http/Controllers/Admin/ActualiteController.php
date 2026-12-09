<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\Translations;
use App\Models\Actualite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ActualiteController extends Controller
{
    /** Champs de la version anglaise et leur longueur maximale. */
    private const TRANSLATABLE = ['title' => 255, 'excerpt' => 500, 'content' => 20000];

    /*
    |--------------------------------------------------------------------------
    | Catégories disponibles
    |--------------------------------------------------------------------------
    */

    private function categories(): array
    {
        return [
            'Actualité',
            'Annonce',
            'Vie scolaire',
            'Résultats',
        ];
    }


    /*
    |--------------------------------------------------------------------------
    | Liste des actualités
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        $query = Actualite::query()
            ->with('author')
            ->latest();


        /*
        |--------------------------------------------------------------------------
        | Recherche
        |--------------------------------------------------------------------------
        */

        if ($request->filled('search')) {
            $search = trim($request->search);

            $query->where(function ($query) use ($search) {
                $query
                    ->where('title', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%")
                    ->orWhere('excerpt', 'like', "%{$search}%")
                    ->orWhere('content', 'like', "%{$search}%");
            });
        }


        /*
        |--------------------------------------------------------------------------
        | Filtre publication
        |--------------------------------------------------------------------------
        */

        if ($request->filled('status')) {
            match ($request->status) {
                'published' =>
                    $query->where('is_published', true),

                'draft' =>
                    $query->where('is_published', false),

                'featured' =>
                    $query->where('is_featured', true),

                default => null,
            };
        }


        /*
        |--------------------------------------------------------------------------
        | Filtre catégorie
        |--------------------------------------------------------------------------
        */

        if ($request->filled('category')) {
            $query->where(
                'category',
                $request->category
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Pagination
        |--------------------------------------------------------------------------
        */

        $actualites = $query
            ->paginate(10)
            ->withQueryString();


        return Inertia::render(
            'Admin/Actualites/Index',
            [
                'actualites' => $actualites,

                'filters' => [
                    'search' => $request->search ?? '',
                    'status' => $request->status ?? '',
                    'category' => $request->category ?? '',
                ],

                'categories' => $this->categories(),
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Formulaire de création
    |--------------------------------------------------------------------------
    */

    public function create()
    {
        return Inertia::render(
            'Admin/Actualites/Create',
            [
                'categories' => $this->categories(),
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | Enregistrer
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
                'in:' . implode(
                    ',',
                    $this->categories()
                ),
            ],

            'excerpt' => [
                'nullable',
                'string',
                'max:500',
            ],

            'content' => [
                'required',
                'string',
            ],

            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'is_published' => [
                'nullable',
                'boolean',
            ],

            'is_featured' => [
                'nullable',
                'boolean',
            ],
        ]);


        /*
        |--------------------------------------------------------------------------
        | Image
        |--------------------------------------------------------------------------
        */

        $imagePath = null;

        if ($request->hasFile('image')) {
            $imagePath = $request
                ->file('image')
                ->store(
                    'actualites',
                    'public'
                );
        }


        /*
        |--------------------------------------------------------------------------
        | Création
        |--------------------------------------------------------------------------
        */

        Actualite::create([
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
                $validated['excerpt'] ?? null,

            'content' =>
                $validated['content'],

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
                $request->user()->id,
        ]);


        return redirect()
            ->route(
                'admin.actualites.index'
            )
            ->with(
                'success',
                'Actualité créée avec succès.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Formulaire de modification
    |--------------------------------------------------------------------------
    */

    public function edit(
        Actualite $actualite
    ) {
        return Inertia::render(
            'Admin/Actualites/Edit',
            [
                'actualite' =>
                    $actualite,

                'categories' =>
                    $this->categories(),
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
        Actualite $actualite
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
                'in:' . implode(
                    ',',
                    $this->categories()
                ),
            ],

            'excerpt' => [
                'nullable',
                'string',
                'max:500',
            ],

            'content' => [
                'required',
                'string',
            ],

            'image' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'remove_image' => [
                'nullable',
                'boolean',
            ],

            'is_published' => [
                'nullable',
                'boolean',
            ],

            'is_featured' => [
                'nullable',
                'boolean',
            ],
        ]);


        /*
        |--------------------------------------------------------------------------
        | Image actuelle
        |--------------------------------------------------------------------------
        */

        $imagePath = $actualite->image;


        /*
        |--------------------------------------------------------------------------
        | Suppression volontaire de l'image
        |--------------------------------------------------------------------------
        */

        if (
            $request->boolean(
                'remove_image'
            )
            &&
            $actualite->image
        ) {
            Storage::disk('public')
                ->delete(
                    $actualite->image
                );

            $imagePath = null;
        }


        /*
        |--------------------------------------------------------------------------
        | Nouvelle image
        |--------------------------------------------------------------------------
        */

        if ($request->hasFile('image')) {

            if (
                $actualite->image
                &&
                Storage::disk('public')
                    ->exists(
                        $actualite->image
                    )
            ) {
                Storage::disk('public')
                    ->delete(
                        $actualite->image
                    );
            }


            $imagePath = $request
                ->file('image')
                ->store(
                    'actualites',
                    'public'
                );
        }


        /*
        |--------------------------------------------------------------------------
        | Mise à jour
        |--------------------------------------------------------------------------
        */

        $actualite->update([
            'translations' =>
                Translations::clean($validated['translations'] ?? null, self::TRANSLATABLE),

            'title' =>
                $validated['title'],

            // L'adresse (slug) ne change plus au renommage :
            // les liens déjà partagés restent valides.
            'slug' =>
                $actualite->slug,

            'category' =>
                $validated['category'],

            'excerpt' =>
                $validated['excerpt'] ?? null,

            'content' =>
                $validated['content'],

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
                    ? (
                        $actualite
                            ->published_at
                            ?? now()
                    )
                    : null,
        ]);


        return redirect()
            ->route(
                'admin.actualites.index'
            )
            ->with(
                'success',
                'Actualité mise à jour.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Suppression
    |--------------------------------------------------------------------------
    */

    public function destroy(
        Actualite $actualite
    ) {
        if ($actualite->image) {
            Storage::disk('public')
                ->delete(
                    $actualite->image
                );
        }


        $actualite->delete();


        return redirect()
            ->route(
                'admin.actualites.index'
            )
            ->with(
                'success',
                'Actualité supprimée.'
            );
    }


    /*
    |--------------------------------------------------------------------------
    | Générer un slug unique
    |--------------------------------------------------------------------------
    */

    private function generateUniqueSlug(
        string $title,
        ?int $ignoreId = null
    ): string {
        $baseSlug =
            Str::slug($title) ?: 'actualite';


        if (!$baseSlug) {
            $baseSlug = 'actualite';
        }


        $slug = $baseSlug;

        $counter = 1;


        while (
            Actualite::where(
                'slug',
                $slug
            )
                ->when(
                    $ignoreId,
                    function ($query)
                    use ($ignoreId) {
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