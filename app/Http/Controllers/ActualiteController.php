<?php

namespace App\Http\Controllers;

use App\Models\Actualite;
use App\Models\Evenement;
use Inertia\Inertia;

class ActualiteController extends Controller
{
    public function index()
    {
        $actualites = Actualite::query()
            ->where('is_published', true)
            ->where(function ($query) {
                $query
                    ->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            })
            ->latest('published_at')
            ->latest('created_at')
            ->get();

        $evenementsAVenir = Evenement::query()
            ->where('is_published', true)
            ->whereDate('event_date', '>=', today())
            ->orderBy('event_date')
            ->orderBy('start_time')
            ->get();

        $evenementsPasses = Evenement::query()
            ->where('is_published', true)
            ->whereDate('event_date', '<', today())
            ->orderByDesc('event_date')
            ->get();

        return Inertia::render('Actualites', [
            'actualites' => $actualites,
            'evenementsAVenir' => $evenementsAVenir,
            'evenementsPasses' => $evenementsPasses,
        ]);
    }

    public function show(string $slug)
    {
        $actualite = Actualite::query()
            ->where('slug', $slug)
            ->where('is_published', true)
            ->where(function ($query) {
                $query
                    ->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            })
            ->firstOrFail();

        $autresActualites = Actualite::query()
            ->where('is_published', true)
            ->where('id', '!=', $actualite->id)
            ->where(function ($query) {
                $query
                    ->whereNull('published_at')
                    ->orWhere('published_at', '<=', now());
            })
            ->latest('published_at')
            ->latest('created_at')
            ->limit(3)
            ->get([
                'id',
                'title',
                'slug',
                'category',
                'excerpt',
                'image',
                'published_at',
            ]);

        return Inertia::render('ActualiteShow', [
            'actualite' => [
                'id' => $actualite->id,
                'title' => $actualite->title,
                'slug' => $actualite->slug,
                'category' => $actualite->category,
                'excerpt' => $actualite->excerpt,
                'content' => $actualite->content,
                'image' => $actualite->image,
                'published_at' => $actualite->published_at,
            ],

            'autresActualites' => $autresActualites,
        ]);
    }
}