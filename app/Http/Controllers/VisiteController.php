<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Mail\VisiteConfirmationMail;
use App\Models\Visite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use App\Models\User;
use App\Notifications\NewVisiteNotification;
use Illuminate\Support\Facades\Notification;

class VisiteController extends Controller
{
    /**
     * Affiche le formulaire public de demande de visite.
     */
    public function create()
    {
        return Inertia::render('Visite');
    }


    /**
     * Enregistre une nouvelle demande de visite.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:150',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
            ],

            'phone' => [
                'required',
                'string',
                'max:50',
            ],

            'student_name' => [
                'nullable',
                'string',
                'max:150',
            ],

            'cycle' => [
                'required',
                'in:maternelle,primaire,college',
            ],

            'preferred_date' => [
                'required',
                'date',
                'after_or_equal:today',
            ],

            'preferred_time' => [
                'required',
                'date_format:H:i',
            ],

            'message' => [
                'nullable',
                'string',
                'max:2000',
            ],
        ]);


        /*
        |--------------------------------------------------------------------------
        | Création de la demande
        |--------------------------------------------------------------------------
        */

        $visite = Visite::create([
            ...$validated,
            'status' => 'pending',
        ]);

        /*
|--------------------------------------------------------------------------
| Notification de l'administration
|--------------------------------------------------------------------------
*/

        $recipients = User::query()
            ->where('is_active', true)
            ->whereIn(
                'role',
                [
                    'secretary',
                    'super_admin',
                ]
            )
            ->get();


        if ($recipients->isNotEmpty()) {

            Notification::send(
                $recipients,
                new NewVisiteNotification(
                    $visite
                )
            );
        }


        /*
        |--------------------------------------------------------------------------
        | Accusé de réception par e-mail
        |--------------------------------------------------------------------------
        */

        if ($visite->email) {
            Mail::to($visite->email)
                ->send(
                    new VisiteConfirmationMail($visite)
                );
        }


        /*
        |--------------------------------------------------------------------------
        | Retour vers le formulaire
        |--------------------------------------------------------------------------
        */

        return back()->with(
            'success',
            'Votre demande de visite a bien été envoyée.'
        );
    }
}