<?php

namespace App\Http\Controllers;

use App\Mail\PreinscriptionConfirmationMail;
use App\Models\Preinscription;
use App\Models\User;
use App\Notifications\NewPreinscriptionNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;

class PreinscriptionController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | FORMULAIRE PUBLIC
    |--------------------------------------------------------------------------
    */

    public function create()
    {
        return Inertia::render(
            'Preinscription'
        );
    }


    /*
    |--------------------------------------------------------------------------
    | ENREGISTRER UNE DEMANDE
    |--------------------------------------------------------------------------
    */

    public function store(
        Request $request
    ) {
        /*
        |--------------------------------------------------------------------------
        | Validation
        |--------------------------------------------------------------------------
        */

        $validated =
            $request->validate([
                'student_first_name' => [
                    'required',
                    'string',
                    'max:100',
                ],

                'student_last_name' => [
                    'required',
                    'string',
                    'max:100',
                ],

                'birth_date' => [
                    'nullable',
                    'date',
                    'before:today',
                ],

                'cycle' => [
                    'required',
                    'in:maternelle,primaire,college',
                ],

                'class_level' => [
                    'required',
                    'string',
                    'max:100',
                ],

                'parent_name' => [
                    'required',
                    'string',
                    'max:150',
                ],

                'email' => [
                    'nullable',
                    'email',
                    'max:255',
                ],

                'phone' => [
                    'required',
                    'string',
                    'max:50',
                ],

                'message' => [
                    'nullable',
                    'string',
                    'max:2000',
                ],
            ]);


        /*
        |--------------------------------------------------------------------------
        | Création de la préinscription
        |--------------------------------------------------------------------------
        */

        $preinscription =
            Preinscription::create([
                ...$validated,

                'status' =>
                    'pending',
            ]);


        /*
        |--------------------------------------------------------------------------
        | Notification de l'administration
        |--------------------------------------------------------------------------
        */

        $recipients =
            User::query()
                ->where(
                    'is_active',
                    true
                )
                ->whereIn(
                    'role',
                    [
                        'secretary',
                        'super_admin',
                    ]
                )
                ->get();


        if (
            $recipients->isNotEmpty()
        ) {
            Notification::send(
                $recipients,

                new NewPreinscriptionNotification(
                    $preinscription
                )
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Email de confirmation au parent
        |--------------------------------------------------------------------------
        */

        if (
            $preinscription->email
        ) {
            Mail::to(
                $preinscription->email
            )->send(
                new PreinscriptionConfirmationMail(
                    $preinscription
                )
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Retour vers le formulaire
        |--------------------------------------------------------------------------
        */

        return redirect()
            ->back()
            ->with(
                'success',
                'Votre demande de préinscription a bien été envoyée. Notre équipe vous contactera prochainement pour la suite de la procédure.'
            );
    }
}