<?php

namespace App\Http\Controllers;

use App\Mail\PreinscriptionConfirmationMail;
use App\Models\Preinscription;
use App\Models\User;
use App\Notifications\NewPreinscriptionNotification;
use App\Support\PreinscriptionFiles;
use App\Support\SafeMailer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;
use Inertia\Response;

class PreinscriptionController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | FORMULAIRE PUBLIC (en étapes)
    |--------------------------------------------------------------------------
    */
    public function create(): Response
    {
        return Inertia::render('Preinscription', [
            'documentTypes' => array_map(fn ($label) => __($label), Preinscription::DOCUMENT_TYPES),
        ]);
    }

    /*
    |--------------------------------------------------------------------------
    | ENREGISTRER UNE DEMANDE
    |--------------------------------------------------------------------------
    */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'student_first_name' => ['required', 'string', 'max:100'],
            'student_last_name' => ['required', 'string', 'max:100'],
            'birth_date' => ['nullable', 'date', 'before:today'],
            'cycle' => ['required', 'in:maternelle,primaire,college'],
            'class_level' => ['required', 'string', 'max:100'],
            'parent_name' => ['required', 'string', 'max:150'],
            'email' => ['nullable', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'message' => ['nullable', 'string', 'max:2000'],
            'privacy_consent' => ['accepted'],
            ...PreinscriptionFiles::rules(),
        ], [
            ...PreinscriptionFiles::messages(),
            'privacy_consent.accepted' => __('Veuillez accepter la politique de confidentialité pour envoyer la demande.'),
        ]);

        unset($validated['documents'], $validated['privacy_consent']);
        $validated['privacy_accepted_at'] = now();

        $preinscription = DB::transaction(function () use ($validated, $request) {
            $preinscription = Preinscription::create([...$validated, 'status' => 'pending', 'locale' => app()->getLocale()]);
            $preinscription->assignReference();

            $documents = PreinscriptionFiles::store($preinscription, $request);

            $preinscription->log('created', [
                'to_status' => 'pending',
                'message' => $documents ? 'Pièces jointes : '.implode(', ', $documents).'.' : null,
            ]);

            return $preinscription;
        });

        // Notification de l'administration
        $recipients = User::query()
            ->where('is_active', true)
            ->whereIn('role', ['secretary', 'super_admin'])
            ->get();

        if ($recipients->isNotEmpty()) {
            Notification::send($recipients, new NewPreinscriptionNotification($preinscription));
        }

        // E-mail de confirmation au parent, avec le numéro de dossier
        if ($preinscription->email) {
            SafeMailer::sendAfterResponse($preinscription->email, new PreinscriptionConfirmationMail($preinscription));
        }

        return redirect()
            ->back()
            ->with('reference', $preinscription->reference)
            ->with(
                'success',
                __('Votre demande de préinscription a bien été envoyée. Notre équipe vous contactera prochainement pour la suite de la procédure.')
            );
    }
}
