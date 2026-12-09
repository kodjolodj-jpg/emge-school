<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class MediaController extends Controller
{
    public function index()
    {
        $medias = Media::query()
            ->orderBy('sort_order')
            ->orderByDesc('id')
            ->get()
            ->map(function ($media) {
                return [
                    'id' => $media->id,
                    'title' => $media->title,
                    'category' => $media->category,
                    'image' => $media->image,
                    'caption' => $media->caption,
                    'sort_order' => $media->sort_order,
                    'is_published' => $media->is_published,
                ];
            });

        return Inertia::render(
            'Admin/Galerie/Index',
            [
                'medias' => $medias,
                'videos' => Video::query()
                    ->whereNull('evenement_id')
                    ->ordered()
                    ->get()
                    ->map(fn (Video $video) => $video->present())
                    ->values(),
                'maxVideoMb' => VideoController::maxUploadMb(),
            ]
        );
    }


    public function store(
        Request $request
    ) {
        $validated = $request->validate([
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

            'category' => [
                'required',
                'string',
                'max:100',
            ],
        ]);


        $currentOrder =
            Media::max(
                'sort_order'
            ) ?? 0;


        foreach (
            $request->file('images')
            as $index => $image
        ) {
            $path =
                $image->store(
                    'medias',
                    'public'
                );


            Media::create([
                'category' =>
                    $validated['category'],

                'image' =>
                    $path,

                'sort_order' =>
                    $currentOrder +
                    $index +
                    1,

                'is_published' =>
                    true,

                'user_id' =>
                    $request
                        ->user()
                        ?->id,
            ]);
        }


        return back()->with(
            'success',
            'Photos ajoutées à la galerie.'
        );
    }


    public function update(
        Request $request,
        Media $media
    ) {
        $validated =
            $request->validate([
                'title' => [
                    'nullable',
                    'string',
                    'max:255',
                ],

                'caption' => [
                    'nullable',
                    'string',
                    'max:500',
                ],

                'category' => [
                    'required',
                    'string',
                    'max:100',
                ],

                'is_published' => [
                    'boolean',
                ],
            ]);


        $media->update([
            'title' =>
                $validated['title']
                ?? null,

            'caption' =>
                $validated['caption']
                ?? null,

            'category' =>
                $validated['category'],

            'is_published' =>
                $request->boolean(
                    'is_published'
                ),
        ]);


        return back()->with(
            'success',
            'Photo mise à jour.'
        );
    }


    public function reorder(
        Request $request
    ) {
        $validated =
            $request->validate([
                'medias' => [
                    'required',
                    'array',
                    'min:1',
                ],

                'medias.*.id' => [
                    'required',
                    'integer',
                    'exists:medias,id',
                ],

                'medias.*.sort_order' => [
                    'required',
                    'integer',
                    'min:1',
                ],
            ]);


        foreach (
            $validated['medias']
            as $item
        ) {
            Media::where(
                'id',
                $item['id']
            )->update([
                'sort_order' =>
                    $item[
                        'sort_order'
                    ],
            ]);
        }


        return back()->with(
            'success',
            'Ordre mis à jour.'
        );
    }


    public function destroy(
        Media $media
    ) {
        Storage::disk(
            'public'
        )->delete(
            $media->image
        );


        $media->delete();


        return back()->with(
            'success',
            'Photo supprimée.'
        );
    }
}