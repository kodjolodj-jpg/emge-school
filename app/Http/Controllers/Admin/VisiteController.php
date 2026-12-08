<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\VisiteConfirmeeMail;
use App\Models\Visite;
use Illuminate\Http\Request;
use App\Support\SafeMailer;
use Inertia\Inertia;

class VisiteController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LISTE DES VISITES
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        /*
        |--------------------------------------------------------------------------
        | Liste générale des demandes
        |--------------------------------------------------------------------------
        */

        $query = Visite::query()
            ->latest();


        /*
        |--------------------------------------------------------------------------
        | Filtre par statut
        |--------------------------------------------------------------------------
        */

        if ($request->filled('status')) {

            $query->where(
                'status',
                $request->status
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Recherche
        |--------------------------------------------------------------------------
        */

        if ($request->filled('search')) {

            $search = $request->search;


            $query->where(
                function ($query) use ($search) {

                    $query
                        ->where(
                            'name',
                            'like',
                            "%{$search}%"
                        )

                        ->orWhere(
                            'student_name',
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
        | Pagination de la liste générale
        |--------------------------------------------------------------------------
        */

        $visites = $query
            ->paginate(15)
            ->withQueryString()
            ->through(
                function ($visite) {

                    return $this
                        ->formatVisite(
                            $visite
                        );
                }
            );


        /*
        |--------------------------------------------------------------------------
        | AGENDA
        |--------------------------------------------------------------------------
        |
        | L'agenda contient uniquement :
        |
        | - les visites confirmées ;
        | - ayant une date et une heure ;
        | - dont le rendez-vous n'est pas encore passé.
        |
        */

        $agenda = Visite::query()

            ->where(
                'status',
                'confirmed'
            )

            ->whereNotNull(
                'confirmed_date'
            )

            ->whereNotNull(
                'confirmed_time'
            )

            ->where(
                function ($query) {

                    /*
                     * Rendez-vous après aujourd'hui.
                     */

                    $query->whereDate(
                        'confirmed_date',
                        '>',
                        today()
                    );


                    /*
                     * OU rendez-vous aujourd'hui
                     * mais dont l'heure n'est pas encore passée.
                     */

                    $query->orWhere(
                        function ($query) {

                            $query
                                ->whereDate(
                                    'confirmed_date',
                                    today()
                                )

                                ->whereTime(
                                    'confirmed_time',
                                    '>=',
                                    now()->format(
                                        'H:i:s'
                                    )
                                );
                        }
                    );
                }
            )

            ->orderBy(
                'confirmed_date'
            )

            ->orderBy(
                'confirmed_time'
            )

            ->get()

            ->map(
                function ($visite) {

                    return $this
                        ->formatVisite(
                            $visite
                        );
                }
            );


        /*
        |--------------------------------------------------------------------------
        | HISTORIQUE
        |--------------------------------------------------------------------------
        |
        | On conserve les visites terminées ou annulées.
        | Elles ne sont donc pas supprimées de la base.
        |
        */

        $historique = Visite::query()

            ->whereIn(
                'status',
                [
                    'completed',
                    'cancelled',
                ]
            )

            ->orderByDesc(
                'confirmed_date'
            )

            ->orderByDesc(
                'confirmed_time'
            )

            ->get()

            ->map(
                function ($visite) {

                    return $this
                        ->formatVisite(
                            $visite
                        );
                }
            );

        /*
|--------------------------------------------------------------------------
| VISITE À OUVRIR DIRECTEMENT
|--------------------------------------------------------------------------
*/

        $selectedVisite = null;

        $openId =
            $request->integer(
                'open'
            );

        if ($openId) {

            $visiteToOpen =
                Visite::find(
                    $openId
                );

            if ($visiteToOpen) {

                $selectedVisite =
                    $this->formatVisite(
                        $visiteToOpen
                    );
            }
        }


        /*
        |--------------------------------------------------------------------------
        | NOMBRE GLOBAL DE DEMANDES EN ATTENTE
        |--------------------------------------------------------------------------
        */

        $pendingCount =
            Visite::query()
                ->where(
                    'status',
                    'pending'
                )
                ->count();


        /*
        |--------------------------------------------------------------------------
        | Données envoyées à React / Inertia
        |--------------------------------------------------------------------------
        */

        return Inertia::render(
            'Admin/Visites/Index',
            [
                /*
                 * Toutes les demandes
                 */
                'visites' =>
                    $visites,


                /*
                 * Rendez-vous à venir
                 */
                'agenda' =>
                    $agenda,


                /*
                 * Rendez-vous terminés / annulés
                 */
                'historique' =>
                    $historique,


                /*
                 * Filtres actuels
                 */
                'filters' => [

                    'status' =>
                        $request->status,

                    'search' =>
                        $request->search,
                ],


                /*
                 * Visite à ouvrir directement
                 */
                'selectedVisite' =>
                    $selectedVisite,


                /*
                 * Nombre global de demandes en attente
                 */
                'pendingCount' =>
                    $pendingCount,
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | MISE À JOUR D'UNE VISITE
    |--------------------------------------------------------------------------
    */

    public function update(
        Request $request,
        Visite $visite
    ) {

        /*
        |--------------------------------------------------------------------------
        | Validation
        |--------------------------------------------------------------------------
        */

        $validated =
            $request->validate([

                'status' => [
                    'required',
                    'in:pending,confirmed,completed,cancelled',
                ],


                'confirmed_date' => [
                    'required_if:status,confirmed',
                    'nullable',
                    'date',
                ],


                'confirmed_time' => [
                    'required_if:status,confirmed',
                    'nullable',
                    'date_format:H:i',
                ],


                'admin_note' => [
                    'nullable',
                    'string',
                    'max:2000',
                ],
            ]);


        /*
        |--------------------------------------------------------------------------
        | Anciennes informations
        |--------------------------------------------------------------------------
        */

        $oldStatus =
            $visite->status;


        $oldDate =
            $visite
                ->confirmed_date
                    ?->format(
                    'Y-m-d'
                );


        $oldTime =
            $visite
                ->confirmed_time;


        /*
        |--------------------------------------------------------------------------
        | Nouvelles informations demandées
        |--------------------------------------------------------------------------
        */

        $requestedDate =
            $validated['confirmed_date']
            ?? null;


        $requestedTime =
            $validated['confirmed_time']
            ?? null;


        /*
        |--------------------------------------------------------------------------
        | Déterminer les changements AVANT la mise à jour
        |--------------------------------------------------------------------------
        */

        $becameConfirmed =
            $oldStatus !== 'confirmed'
            &&
            $validated['status']
            === 'confirmed';


        $appointmentChanged =
            $oldStatus === 'confirmed'
            &&
            $validated['status']
            === 'confirmed'
            &&
            (
                $oldDate !==
                $requestedDate

                ||

                substr(
                    (string) $oldTime,
                    0,
                    5
                )
                !==
                $requestedTime
            );


        /*
        |--------------------------------------------------------------------------
        | Mise à jour
        |--------------------------------------------------------------------------
        */

        $visite->update([

            'status' =>
                $validated['status'],


            'confirmed_date' =>
                $requestedDate,


            'confirmed_time' =>
                $requestedTime,


            'admin_note' =>
                $validated['admin_note']
                ?? null,


            /*
             * Un rendez-vous déplacé hors de son créneau libère la place.
             */

            'visit_slot_id' =>
                $appointmentChanged
                ? null
                : $visite->visit_slot_id,


            /*
             * Si un rendez-vous vient d'être confirmé
             * ou modifié, il doit pouvoir recevoir
             * un nouveau rappel.
             */

            'reminder_sent_at' =>
                (
                    $becameConfirmed
                    ||
                    $appointmentChanged
                )
                ? null
                : $visite
                    ->reminder_sent_at,
        ]);


        /*
        |--------------------------------------------------------------------------
        | Rafraîchir le modèle
        |--------------------------------------------------------------------------
        */

        $visite->refresh();


        /*
        |--------------------------------------------------------------------------
        | Envoyer l'e-mail de confirmation
        |--------------------------------------------------------------------------
        */

        if (
            (
                $becameConfirmed
                ||
                $appointmentChanged
            )

            &&
            $visite->confirmed_date

            &&
            $visite->confirmed_time

            &&
            $visite->email
        ) {

            $mailSent = SafeMailer::sendNow(
                $visite->email,
                new VisiteConfirmeeMail($visite)
            );

            if (! $mailSent) {
                return back()->with(
                    'error',
                    'Le rendez-vous a été enregistré, mais l\'e-mail au parent n\'a pas pu être envoyé. Prévenez-le par téléphone.'
                );
            }
        }


        /*
        |--------------------------------------------------------------------------
        | Message de succès
        |--------------------------------------------------------------------------
        */

        if ($becameConfirmed) {

            return back()->with(
                'success',
                'Le rendez-vous a été confirmé et le parent a été informé.'
            );
        }


        if ($appointmentChanged) {

            return back()->with(
                'success',
                'Le rendez-vous a été modifié et le parent a reçu les nouvelles informations.'
            );
        }


        return back()->with(
            'success',
            'La demande de visite a été mise à jour.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | SUPPRESSION
    |--------------------------------------------------------------------------
    */

    public function destroy(
        Visite $visite
    ) {

        $visite->delete();


        return back()->with(
            'success',
            'Demande de visite supprimée.'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | FORMATAGE DES VISITES
    |--------------------------------------------------------------------------
    |
    | Cette méthode évite de répéter le même tableau
    | pour visites, agenda et historique.
    |
    */

    private function formatVisite(
        Visite $visite
    ): array {

        return [

            'id' =>
                $visite->id,


            'name' =>
                $visite->name,


            'email' =>
                $visite->email,


            'phone' =>
                $visite->phone,


            'student_name' =>
                $visite->student_name,


            'cycle' =>
                $visite->cycle,


            'preferred_date' =>
                $visite
                    ->preferred_date
                        ?->format(
                        'Y-m-d'
                    ),


            'preferred_time' =>
                $visite
                    ->preferred_time,


            'message' =>
                $visite
                    ->message,


            'status' =>
                $visite
                    ->status,


            'admin_note' =>
                $visite
                    ->admin_note,


            'confirmed_date' =>
                $visite
                    ->confirmed_date
                        ?->format(
                        'Y-m-d'
                    ),


            'confirmed_time' =>
                $visite
                    ->confirmed_time,


            'reminder_sent_at' =>
                $visite
                    ->reminder_sent_at
                        ?->format(
                        'Y-m-d H:i:s'
                    ),


            'created_at' =>
                $visite
                    ->created_at
                        ?->format(
                        'Y-m-d H:i'
                    ),
        ];
    }
}