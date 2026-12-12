<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TourStop;
use App\Models\TourStopPhoto;
use App\Support\ImageOptimizer;
use App\Support\Translations;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

/**
 * Visite virtuelle : les espaces de l'école présentés étape par étape.
 */
class TourStopController extends Controller
{
    private const IMAGE_RULE = ['image', 'mimes:jpg,jpeg,png,webp', 'max:8192'];

    /** Un panorama 360° est une grande image équirectangulaire. */
    private const PANORAMA_RULE = ['image', 'mimes:jpg,jpeg,webp', 'max:20480'];

    private const MAX_PHOTOS_PER_STOP = 20;

    /** Champs de la version anglaise et leur longueur maximale. */
    private const TRANSLATABLE = ['title' => 120, 'summary' => 300, 'description' => 3000];

    public function index(Request $request)
    {
        $stops = TourStop::query()->ordered()->with('photos')->get();
        $selected = $stops->firstWhere('id', $request->integer('etape'));

        return Inertia::render('Admin/VisiteVirtuelle/Index', [
            'stops' => $stops->map(fn (TourStop $stop) => [
                'id' => $stop->id,
                'title' => $stop->title,
                'cycle' => $stop->cycle,
                'is_published' => $stop->is_published,
                'photos_count' => $stop->photos->count(),
                'cover' => $stop->photos->first()?->url(),
                'has_panorama' => (bool) $stop->panorama,
            ])->values(),
            'selected' => $selected ? [
                'id' => $selected->id,
                'title' => $selected->title,
                'summary' => $selected->summary,
                'description' => $selected->description,
                'translations' => $selected->translations,
                'cycle' => $selected->cycle,
                'is_published' => $selected->is_published,
                'panorama' => $selected->panoramaUrl(),
                'photos' => $selected->photos->map(fn (TourStopPhoto $p) => [
                    'id' => $p->id,
                    'url' => $p->url(),
                    'caption' => $p->caption,
                ])->values(),
            ] : null,
            'cycles' => TourStop::CYCLES,
            'maxPhotos' => self::MAX_PHOTOS_PER_STOP,
        ]);
    }

    public function store(Request $request)
    {
        $stop = TourStop::create([
            ...$this->validateStop($request),
            'position' => TourStop::nextPosition(),
        ]);

        return redirect("/admin/visite-virtuelle?etape={$stop->id}")
            ->with('success', 'Espace créé. Ajoutez maintenant ses photos.');
    }

    public function update(Request $request, TourStop $stop)
    {
        $stop->update($this->validateStop($request));

        return back()->with('success', 'Espace enregistré.');
    }

    public function togglePublished(TourStop $stop)
    {
        if (! $stop->is_published && ! $stop->photos()->exists()) {
            return back()->with('error', 'Ajoutez au moins une photo avant de publier cet espace.');
        }

        $stop->update(['is_published' => ! $stop->is_published]);

        return back()->with('success', $stop->is_published ? 'Espace publié.' : 'Espace masqué du site.');
    }

    public function move(Request $request, TourStop $stop)
    {
        $this->swap($stop, TourStop::query(), $request->input('direction'));

        return back();
    }

    public function destroy(TourStop $stop)
    {
        $stop->deleteWithFiles();

        return redirect('/admin/visite-virtuelle')->with('success', 'Espace supprimé avec ses photos.');
    }

    /*
    |--------------------------------------------------------------------------
    | Photos
    |--------------------------------------------------------------------------
    */

    public function storePhotos(Request $request, TourStop $stop)
    {
        $room = self::MAX_PHOTOS_PER_STOP - $stop->photos()->count();

        $request->validate([
            'photos' => ['required', 'array', 'min:1', 'max:'.max(1, $room)],
            'photos.*' => self::IMAGE_RULE,
        ], [
            'photos.max' => $room > 0
                ? "Vous pouvez encore ajouter $room photo(s) à cet espace."
                : 'Cet espace a déjà '.self::MAX_PHOTOS_PER_STOP.' photos.',
            'photos.*.max' => 'Chaque photo doit faire moins de 8 Mo.',
            'photos.*.image' => 'Seules les images JPG, PNG ou WEBP sont acceptées.',
        ]);

        if ($room <= 0) {
            return back()->withErrors(['photos' => 'Cet espace a déjà '.self::MAX_PHOTOS_PER_STOP.' photos.']);
        }

        $position = (int) $stop->photos()->max('position');

        foreach ($request->file('photos') as $file) {
            $stop->photos()->create([
                'path' => ImageOptimizer::store($file, 'visite-virtuelle'),
                'position' => ++$position,
            ]);
        }

        return back()->with('success', 'Photos ajoutées.');
    }

    public function updatePhoto(Request $request, TourStopPhoto $photo)
    {
        $validated = $request->validate([
            'caption' => ['nullable', 'string', 'max:200'],
            'direction' => ['nullable', Rule::in(['up', 'down'])],
        ]);

        if (! empty($validated['direction'])) {
            $this->swap($photo, TourStopPhoto::query()->where('tour_stop_id', $photo->tour_stop_id), $validated['direction']);
        } else {
            $photo->update(['caption' => $validated['caption'] ?? null]);
        }

        return back();
    }

    public function destroyPhoto(TourStopPhoto $photo)
    {
        Storage::disk('public')->delete($photo->path);
        $stop = $photo->stop;
        $photo->delete();

        // Un espace publié sans photo n'aurait rien à montrer.
        if ($stop->is_published && ! $stop->photos()->exists()) {
            $stop->update(['is_published' => false]);

            return back()->with('success', "Photo supprimée. L'espace n'a plus de photo et a été masqué du site.");
        }

        return back()->with('success', 'Photo supprimée.');
    }

    /*
    |--------------------------------------------------------------------------
    | Panorama 360° (facultatif)
    |--------------------------------------------------------------------------
    */

    public function storePanorama(Request $request, TourStop $stop)
    {
        $request->validate(['panorama' => ['required', ...self::PANORAMA_RULE]], [
            'panorama.max' => 'Le panorama doit faire moins de 20 Mo.',
        ]);

        if ($stop->panorama) {
            Storage::disk('public')->delete($stop->panorama);
        }

        $stop->update(['panorama' => $request->file('panorama')->store('visite-virtuelle/360', 'public')]);

        return back()->with('success', 'Vue 360° ajoutée.');
    }

    public function destroyPanorama(TourStop $stop)
    {
        if ($stop->panorama) {
            Storage::disk('public')->delete($stop->panorama);
            $stop->update(['panorama' => null]);
        }

        return back()->with('success', 'Vue 360° retirée.');
    }

    /*
    |--------------------------------------------------------------------------
    | Outils
    |--------------------------------------------------------------------------
    */

    private function validateStop(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:120'],
            'summary' => ['nullable', 'string', 'max:300'],
            'description' => ['nullable', 'string', 'max:3000'],
            'cycle' => ['nullable', Rule::in(array_keys(TourStop::CYCLES))],
            ...Translations::rules(self::TRANSLATABLE),
        ]);

        $validated['translations'] = Translations::clean($validated['translations'] ?? null, self::TRANSLATABLE);

        return $validated;
    }

    /** Échange la position d'un élément avec son voisin (les positions sont uniques). */
    private function swap(Model $item, $siblings, ?string $direction): void
    {
        $up = $direction === 'up';

        $neighbour = $siblings
            ->where('position', $up ? '<' : '>', $item->position)
            ->orderBy('position', $up ? 'desc' : 'asc')
            ->first();

        if (! $neighbour) {
            return;
        }

        DB::transaction(function () use ($item, $neighbour) {
            [$a, $b] = [$item->position, $neighbour->position];
            $item->update(['position' => $b]);
            $neighbour->update(['position' => $a]);
        });
    }
}
