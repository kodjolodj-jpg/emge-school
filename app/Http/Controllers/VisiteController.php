<?php

namespace App\Http\Controllers;

use App\Mail\VisiteConfirmationMail;
use App\Mail\VisiteConfirmeeMail;
use App\Models\User;
use App\Models\VisitSlot;
use App\Models\Visite;
use App\Notifications\NewVisiteNotification;
use App\Support\SafeMailer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Notification;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class VisiteController extends Controller
{
    /** Horizon de réservation proposé aux familles. */
    private const BOOKING_WINDOW_DAYS = 60;

    /**
     * Formulaire public : créneaux ouverts par l'école, ou date souhaitée à défaut.
     */
    public function create()
    {
        $slots = VisitSlot::query()
            ->upcoming()
            ->where('is_open', true)
            ->whereDate('date', '<=', today()->addDays(self::BOOKING_WINDOW_DAYS))
            ->withCount('activeVisites')
            ->get()
            ->filter(fn (VisitSlot $slot) => $slot->remaining($slot->active_visites_count) > 0)
            ->map(fn (VisitSlot $slot) => [
                'id' => $slot->id,
                'date' => $slot->date->format('Y-m-d'),
                'start' => substr($slot->start_time, 0, 5),
                'end' => substr($slot->end_time, 0, 5),
                'remaining' => $slot->remaining($slot->active_visites_count),
            ])
            ->values();

        return Inertia::render('Visite', ['slots' => $slots]);
    }

    /**
     * Enregistre une réservation de créneau, ou une demande libre.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'student_name' => ['nullable', 'string', 'max:150'],
            'cycle' => ['required', 'in:maternelle,primaire,college'],
            'visit_slot_id' => ['nullable', 'integer'],
            'preferred_date' => ['required_without:visit_slot_id', 'nullable', 'date', 'after_or_equal:today'],
            'preferred_time' => ['nullable', 'date_format:H:i'],
            'message' => ['nullable', 'string', 'max:2000'],
        ], [
            'preferred_date.required_without' => __('Choisissez un créneau ou indiquez la date qui vous conviendrait.'),
        ]);

        $visite = filled($validated['visit_slot_id'] ?? null)
            ? $this->book($validated)
            : Visite::create([...$validated, 'visit_slot_id' => null, 'status' => 'pending', 'locale' => app()->getLocale()]);

        $this->notifyAdmins($visite);

        if ($visite->status === 'confirmed') {
            SafeMailer::sendAfterResponse($visite->email, new VisiteConfirmeeMail($visite));

            return back()->with('success', __('Votre visite est réservée pour le :date. Une confirmation vous a été envoyée par e-mail.', [
                'date' => $visite->slot->label(),
            ]));
        }

        SafeMailer::sendAfterResponse($visite->email, new VisiteConfirmationMail($visite));

        return back()->with('success', __('Votre demande de visite a bien été envoyée.'));
    }

    /**
     * Réserve une place sur un créneau. Le verrou évite de dépasser la capacité
     * quand deux familles valident au même moment.
     */
    private function book(array $validated): Visite
    {
        return DB::transaction(function () use ($validated) {
            $slot = VisitSlot::query()->lockForUpdate()->find($validated['visit_slot_id']);

            if (! $slot || ! $slot->isBookable()) {
                throw ValidationException::withMessages([
                    'visit_slot_id' => __("Ce créneau vient d'être réservé ou n'est plus disponible. Choisissez-en un autre."),
                ]);
            }

            $time = substr($slot->start_time, 0, 5);

            return Visite::create([
                ...$validated,
                'visit_slot_id' => $slot->id,
                'preferred_date' => $slot->date,
                'preferred_time' => $time,
                'confirmed_date' => $slot->date,
                'confirmed_time' => $time,
                'status' => 'confirmed',
                'locale' => app()->getLocale(),
            ]);
        });
    }

    private function notifyAdmins(Visite $visite): void
    {
        $recipients = User::query()
            ->where('is_active', true)
            ->whereIn('role', ['secretary', 'super_admin'])
            ->get();

        if ($recipients->isNotEmpty()) {
            Notification::send($recipients, new NewVisiteNotification($visite));
        }
    }
}
