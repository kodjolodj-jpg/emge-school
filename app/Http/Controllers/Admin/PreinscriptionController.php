<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Preinscription;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Mail\PreinscriptionDecisionMail;
use App\Support\SafeMailer;

class PreinscriptionController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LISTE
    |--------------------------------------------------------------------------
    */

    public function index(
        Request $request
    ) {
        $query =
            Preinscription::query()
                ->latest();


        /*
        |--------------------------------------------------------------------------
        | FILTRE PAR STATUT
        |--------------------------------------------------------------------------
        */

        if (
            $request->filled(
                'status'
            )
        ) {
            $query->where(
                'status',
                $request->status
            );
        }


        /*
        |--------------------------------------------------------------------------
        | RECHERCHE
        |--------------------------------------------------------------------------
        */

        if (
            $request->filled(
                'search'
            )
        ) {
            $search =
                $request->search;

            $query->where(
                function ($query) use ($search) {
                    $query
                        ->where(
                            'student_first_name',
                            'like',
                            "%{$search}%"
                        )
                        ->orWhere(
                            'student_last_name',
                            'like',
                            "%{$search}%"
                        )
                        ->orWhere(
                            'parent_name',
                            'like',
                            "%{$search}%"
                        )
                        ->orWhere(
                            'phone',
                            'like',
                            "%{$search}%"
                        )
                        ->orWhere(
                            'email',
                            'like',
                            "%{$search}%"
                        );
                }
            );
        }


        /*
        |--------------------------------------------------------------------------
        | LISTE PAGINÉE
        |--------------------------------------------------------------------------
        */

        $preinscriptions =
            $query
                ->paginate(15)
                ->withQueryString()
                ->through(
                    function ($preinscription) {
                        return $this
                            ->formatPreinscription(
                                $preinscription
                            );
                    }
                );


        /*
        |--------------------------------------------------------------------------
        | PRÉINSCRIPTION À OUVRIR DIRECTEMENT
        |--------------------------------------------------------------------------
        */

        $selectedPreinscription =
            null;

        $openId =
            $request->integer(
                'open'
            );


        if ($openId) {

            $item =
                Preinscription::find(
                    $openId
                );


            if ($item) {

                $selectedPreinscription =
                    $this
                        ->formatPreinscription(
                            $item
                        );
            }
        }


        /*
        |--------------------------------------------------------------------------
        | RENDU INERTIA
        |--------------------------------------------------------------------------
        */

        return Inertia::render(
            'Admin/Preinscription/Index',
            [
                'preinscriptions' =>
                    $preinscriptions,

                'filters' => [
                    'status' =>
                        $request->status,

                    'search' =>
                        $request->search,
                ],

                'selectedPreinscription' =>
                    $selectedPreinscription,

                'stats' => [
                    'total' =>
                        Preinscription::count(),

                    'pending' =>
                        Preinscription::where(
                            'status',
                            'pending'
                        )->count(),

                    'contacted' =>
                        Preinscription::where(
                            'status',
                            'contacted'
                        )->count(),

                    'accepted' =>
                        Preinscription::where(
                            'status',
                            'accepted'
                        )->count(),
                ],
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | METTRE À JOUR LE STATUT
    |--------------------------------------------------------------------------
    */

    public function updateStatus(
        Request $request,
        Preinscription $preinscription
    ) {
        $validated =
            $request->validate([
                'status' => [
                    'required',
                    'in:pending,contacted,accepted,rejected',
                ],

                'admin_note' => [
                    'nullable',
                    'string',
                    'max:2000',
                ],
            ]);


        /*
        |--------------------------------------------------------------------------
        | ANCIEN STATUT
        |--------------------------------------------------------------------------
        */

        $oldStatus =
            $preinscription->status;


        /*
        |--------------------------------------------------------------------------
        | MISE À JOUR
        |--------------------------------------------------------------------------
        */

        $preinscription->update([
            'status' =>
                $validated['status'],

            'admin_note' =>
                $validated['admin_note']
                ?? null,
        ]);


        /*
        |--------------------------------------------------------------------------
        | ENVOI DE LA DÉCISION AU PARENT
        |--------------------------------------------------------------------------
        |
        | Le mail est envoyé uniquement si le statut vient réellement
        | de passer à "accepted" ou "rejected".
        |
        */

        $decisionStatuses = [
            'accepted',
            'rejected',
        ];

        $isDecision =
            $oldStatus !== $preinscription->status
            && in_array(
                $preinscription->status,
                $decisionStatuses,
                true
            );

        if ($isDecision && blank($preinscription->email)) {
            return back()->with(
                'success',
                'Préinscription mise à jour. Aucun e-mail renseigné : pensez à informer la famille par téléphone.'
            );
        }

        if (
            $isDecision
            && ! SafeMailer::sendNow(
                $preinscription->email,
                new PreinscriptionDecisionMail($preinscription)
            )
        ) {
            return back()->with(
                'error',
                'Préinscription mise à jour, mais l\'e-mail de décision n\'a pas pu être envoyé. Informez la famille par téléphone.'
            );
        }


        return back()->with(
            'success',
            'Préinscription mise à jour.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | SUPPRIMER
    |--------------------------------------------------------------------------
    */

    public function destroy(
        Preinscription $preinscription
    ) {
        $preinscription
            ->delete();


        return back()->with(
            'success',
            'Préinscription supprimée.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | FORMATTER UNE PRÉINSCRIPTION
    |--------------------------------------------------------------------------
    */

    private function formatPreinscription(
        Preinscription $preinscription
    ): array {
        return [
            'id' =>
                $preinscription->id,

            'student_first_name' =>
                $preinscription
                    ->student_first_name,

            'student_last_name' =>
                $preinscription
                    ->student_last_name,

            'student_name' =>
                trim(
                    $preinscription
                        ->student_first_name
                    .
                    ' '
                    .
                    $preinscription
                        ->student_last_name
                ),

            'birth_date' =>
                $preinscription
                    ->birth_date
                        ?->format(
                        'Y-m-d'
                    ),

            'cycle' =>
                $preinscription
                    ->cycle,

            'class_level' =>
                $preinscription
                    ->class_level,

            'parent_name' =>
                $preinscription
                    ->parent_name,

            'email' =>
                $preinscription
                    ->email,

            'phone' =>
                $preinscription
                    ->phone,

            'message' =>
                $preinscription
                    ->message,

            'status' =>
                $preinscription
                    ->status,

            'admin_note' =>
                $preinscription
                    ->admin_note,

            'created_at' =>
                $preinscription
                    ->created_at
                        ?->format(
                        'Y-m-d H:i'
                    ),
        ];
    }
}