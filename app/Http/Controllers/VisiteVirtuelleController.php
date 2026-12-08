<?php

namespace App\Http\Controllers;

use App\Models\TourStop;
use App\Models\TourStopPhoto;
use Inertia\Inertia;

class VisiteVirtuelleController extends Controller
{
    public function show()
    {
        $stops = TourStop::query()
            ->ordered()
            ->where('is_published', true)
            ->whereHas('photos')
            ->with('photos')
            ->get()
            ->map(fn (TourStop $stop) => [
                'id' => $stop->id,
                'title' => $stop->title,
                'summary' => $stop->summary,
                'description' => $stop->description,
                'cycle' => $stop->cycle,
                'panorama' => $stop->panoramaUrl(),
                'photos' => $stop->photos->map(fn (TourStopPhoto $p) => [
                    'id' => $p->id,
                    'url' => $p->url(),
                    'caption' => $p->caption,
                ])->values(),
            ])
            ->values();

        return Inertia::render('VisiteVirtuelle', [
            'stops' => $stops,
            'cycles' => TourStop::CYCLES,
        ]);
    }
}
