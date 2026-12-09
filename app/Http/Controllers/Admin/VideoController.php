<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Video;
use App\Support\Translations;
use App\Support\UploadLimit;
use App\Support\VideoLink;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/**
 * Vidéos de la galerie Médias et des événements : fichier envoyé ou lien.
 */
class VideoController extends Controller
{
    /** Plafond applicatif des fichiers vidéo, en octets (200 Mo). */
    public const MAX_FILE_BYTES = 200 * 1024 * 1024;

    /** Champs de la version anglaise et leur longueur maximale. */
    private const TRANSLATABLE = ['title' => 255, 'caption' => 500];

    public static function maxUploadMb(): int
    {
        return UploadLimit::megabytes(self::MAX_FILE_BYTES);
    }

    public function store(Request $request)
    {
        $maxKb = (int) floor(UploadLimit::bytes(self::MAX_FILE_BYTES) / 1024);

        $validated = $request->validate([
            'evenement_id' => ['nullable', 'integer', 'exists:evenements,id'],
            'category' => ['nullable', 'string', 'max:100'],
            'title' => ['nullable', 'string', 'max:255'],
            'caption' => ['nullable', 'string', 'max:500'],
            'video' => ['required_without:url', 'nullable', 'file', 'mimes:'.Video::UPLOAD_MIMES, 'mimetypes:video/mp4,video/webm,video/quicktime', "max:$maxKb"],
            'url' => ['required_without:video', 'nullable', 'string', 'max:500'],
        ], [
            'video.required_without' => 'Choisissez un fichier vidéo ou collez un lien.',
            'url.required_without' => 'Choisissez un fichier vidéo ou collez un lien.',
            'video.mimes' => 'Formats acceptés : MP4, WebM ou MOV.',
            'video.mimetypes' => 'Formats acceptés : MP4, WebM ou MOV.',
            'video.max' => 'La vidéo dépasse la taille maximale de '.self::maxUploadMb().' Mo.',
        ]);

        if ($request->hasFile('video')) {
            $source = 'file';
            $path = $request->file('video')->store('videos', 'public');
            $url = null;
        } else {
            $link = VideoLink::parse($validated['url']);

            if (! $link) {
                return back()->withErrors(['url' => 'Ce lien n\'est pas reconnu. Collez un lien YouTube, Vimeo ou Facebook.']);
            }

            [$source, $path, $url] = [$link['source'], null, trim($validated['url'])];
        }

        $evenementId = $validated['evenement_id'] ?? null;

        Video::create([
            'evenement_id' => $evenementId,
            'category' => $evenementId ? null : ($validated['category'] ?? 'Activités'),
            'title' => $validated['title'] ?? null,
            'caption' => $validated['caption'] ?? null,
            'source' => $source,
            'path' => $path,
            'url' => $url,
            'sort_order' => (int) Video::where('evenement_id', $evenementId)->max('sort_order') + 1,
            'is_published' => true,
            'user_id' => $request->user()?->id,
        ]);

        return back()->with('success', 'Vidéo ajoutée.');
    }

    public function update(Request $request, Video $video)
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'nullable', 'string', 'max:255'],
            'caption' => ['sometimes', 'nullable', 'string', 'max:500'],
            'category' => ['sometimes', 'nullable', 'string', 'max:100'],
            'is_published' => ['sometimes', 'boolean'],
            ...Translations::rules(self::TRANSLATABLE),
        ]);

        if (array_key_exists('translations', $validated)) {
            $validated['translations'] = Translations::clean($validated['translations'], self::TRANSLATABLE);
        }

        $video->update($validated);

        return back()->with('success', 'Vidéo mise à jour.');
    }

    public function move(Request $request, Video $video)
    {
        $request->validate(['direction' => ['required', Rule::in(['up', 'down'])]]);
        $up = $request->input('direction') === 'up';

        $neighbour = Video::query()
            ->where('evenement_id', $video->evenement_id)
            ->where(fn ($q) => $q
                ->where('sort_order', $up ? '<' : '>', $video->sort_order)
                ->orWhere(fn ($q) => $q->where('sort_order', $video->sort_order)->where('id', $up ? '<' : '>', $video->id)))
            ->orderBy('sort_order', $up ? 'desc' : 'asc')
            ->orderBy('id', $up ? 'desc' : 'asc')
            ->first();

        if ($neighbour) {
            DB::transaction(function () use ($video, $neighbour) {
                [$a, $b] = [$video->sort_order, $neighbour->sort_order];

                if ($a === $b) {
                    $b = $a + ($neighbour->id > $video->id ? 1 : -1);
                }

                $video->update(['sort_order' => $b]);
                $neighbour->update(['sort_order' => $a]);
            });
        }

        return back();
    }

    public function destroy(Video $video)
    {
        $video->delete();

        return back()->with('success', 'Vidéo supprimée.');
    }
}
