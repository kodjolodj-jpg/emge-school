<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Actualite;
use App\Models\Evenement;
use App\Models\Media;
use App\Models\Preinscription;
use App\Models\Visite;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        /*
        |--------------------------------------------------------------------------
        | STATISTIQUES GÉNÉRALES
        |--------------------------------------------------------------------------
        */

        $stats = [
            'actualites' =>
                Actualite::count(),

            'actualites_publiees' =>
                Actualite::where(
                    'is_published',
                    true
                )->count(),

            'evenements' =>
                Evenement::count(),

            'evenements_a_venir' =>
                Evenement::where(
                    'is_published',
                    true
                )
                    ->whereDate(
                        'event_date',
                        '>=',
                        today()
                    )
                    ->count(),

            'medias' =>
                Media::count(),

            'preinscriptions' =>
                Preinscription::count(),

            'preinscriptions_pending' =>
                Preinscription::where(
                    'status',
                    'pending'
                )->count(),

            'visites' =>
                Visite::count(),

            'visites_pending' =>
                Visite::where(
                    'status',
                    'pending'
                )->count(),
        ];


        /*
        |--------------------------------------------------------------------------
        | DERNIÈRES PRÉINSCRIPTIONS
        |--------------------------------------------------------------------------
        */

        $latestPreinscriptions =
            Preinscription::query()
                ->latest()
                ->limit(5)
                ->get()
                ->map(
                    function (
                        $preinscription
                    ) {
                        return [
                            'id' =>
                                $preinscription->id,

                            'student_name' =>
                                trim(
                                    $preinscription->student_first_name
                                    . ' '
                                    . $preinscription->student_last_name
                                ),

                            'parent_name' =>
                                $preinscription->parent_name,

                            'cycle' =>
                                $preinscription->cycle,

                            'status' =>
                                $preinscription->status,

                            'created_at' =>
                                $preinscription
                                    ->created_at
                                    ?->format(
                                        'Y-m-d H:i'
                                    ),
                        ];
                    }
                );


        /*
        |--------------------------------------------------------------------------
        | DERNIÈRES DEMANDES DE VISITE
        |--------------------------------------------------------------------------
        */

        $latestVisites =
            Visite::query()
                ->latest()
                ->limit(5)
                ->get()
                ->map(
                    function (
                        $visite
                    ) {
                        return [
                            'id' =>
                                $visite->id,

                            'name' =>
                                $visite->name,

                            'cycle' =>
                                $visite->cycle,

                            'preferred_date' =>
                                $visite
                                    ->preferred_date
                                    ?->format(
                                        'Y-m-d'
                                    ),

                            'status' =>
                                $visite->status,

                            'created_at' =>
                                $visite
                                    ->created_at
                                    ?->format(
                                        'Y-m-d H:i'
                                    ),
                        ];
                    }
                );


        return Inertia::render(
            'Admin/Dashboard',
            [
                'stats' =>
                    $stats,

                'latestPreinscriptions' =>
                    $latestPreinscriptions,

                'latestVisites' =>
                    $latestVisites,
            ]
        );
    }
}