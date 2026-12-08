<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VisitSlot;
use Illuminate\Http\Request;
use Carbon\CarbonImmutable;
use Inertia\Inertia;

class VisitSlotController extends Controller
{
    /** Limites d'une création groupée, pour éviter les erreurs de saisie. */
    private const MAX_RANGE_DAYS = 120;

    private const MAX_SLOTS_PER_BATCH = 400;

    public function index()
    {
        $slots = VisitSlot::query()
            ->upcoming()
            ->with(['activeVisites' => fn ($q) => $q->orderBy('created_at')])
            ->limit(500)
            ->get()
            ->map(fn (VisitSlot $slot) => [
                'id' => $slot->id,
                'date' => $slot->date->format('Y-m-d'),
                'start' => substr($slot->start_time, 0, 5),
                'end' => substr($slot->end_time, 0, 5),
                'capacity' => $slot->capacity,
                'is_open' => $slot->is_open,
                'bookings' => $slot->activeVisites->map(fn ($v) => [
                    'id' => $v->id,
                    'name' => $v->name,
                    'phone' => $v->phone,
                    'cycle' => $v->cycle,
                ])->values(),
            ]);

        return Inertia::render('Admin/Visites/Creneaux', [
            'slots' => $slots,
            'stats' => [
                'slots' => $slots->count(),
                'booked' => $slots->sum(fn ($s) => count($s['bookings'])),
                'free' => $slots->sum(fn ($s) => $s['is_open'] ? max(0, $s['capacity'] - count($s['bookings'])) : 0),
            ],
        ]);
    }

    /**
     * Création groupée : une plage de dates, des jours de la semaine et des horaires.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'from' => ['required', 'date', 'after_or_equal:today'],
            'to' => ['required', 'date', 'after_or_equal:from'],
            'weekdays' => ['required', 'array', 'min:1'],
            'weekdays.*' => ['integer', 'between:1,7'],
            'times' => ['required', 'array', 'min:1', 'max:12'],
            'times.*.start' => ['required', 'date_format:H:i'],
            'times.*.end' => ['required', 'date_format:H:i'],
            'capacity' => ['required', 'integer', 'between:1,20'],
        ], [
            'weekdays.required' => 'Choisissez au moins un jour.',
            'times.required' => 'Ajoutez au moins un horaire.',
        ]);

        $from = CarbonImmutable::parse($validated['from'])->startOfDay();
        $to = CarbonImmutable::parse($validated['to'])->startOfDay();

        if ($from->diffInDays($to, true) > self::MAX_RANGE_DAYS) {
            return back()->withErrors(['to' => 'La période ne peut pas dépasser '.self::MAX_RANGE_DAYS.' jours.']);
        }

        foreach ($validated['times'] as $i => $time) {
            if ($time['end'] <= $time['start']) {
                return back()->withErrors(["times.$i.end" => "L'heure de fin doit suivre l'heure de début."]);
            }
        }

        $weekdays = array_map('intval', $validated['weekdays']);
        $days = [];

        // Boucle bornée : au plus MAX_RANGE_DAYS + 1 tours.
        for ($day = $from; $day->lte($to); $day = $day->addDay()) {
            if (in_array($day->dayOfWeekIso, $weekdays, true)) {
                $days[] = $day->format('Y-m-d');
            }
        }

        if (count($days) * count($validated['times']) > self::MAX_SLOTS_PER_BATCH) {
            return back()->withErrors(['to' => 'Trop de créneaux d\'un coup. Réduisez la période ou le nombre d\'horaires.']);
        }

        $created = 0;

        foreach ($days as $date) {
            foreach ($validated['times'] as $time) {
                $start = $time['start'].':00';

                if (CarbonImmutable::parse("$date $start")->isPast()) {
                    continue;
                }

                $exists = VisitSlot::query()
                    ->whereDate('date', $date)
                    ->where('start_time', $start)
                    ->exists();

                if (! $exists) {
                    VisitSlot::create([
                        'date' => $date,
                        'start_time' => $start,
                        'end_time' => $time['end'].':00',
                        'capacity' => $validated['capacity'],
                        'is_open' => true,
                    ]);
                    $created++;
                }
            }
        }

        return back()->with('success', $created
            ? "$created créneau".($created > 1 ? 'x' : '').' ajouté'.($created > 1 ? 's' : '').'.'
            : 'Aucun nouveau créneau : ils existent déjà ou sont passés.');
    }

    public function update(Request $request, VisitSlot $slot)
    {
        $booked = $slot->activeVisites()->count();

        $validated = $request->validate([
            'is_open' => ['sometimes', 'boolean'],
            'capacity' => ['sometimes', 'integer', 'between:1,20', 'min:'.max(1, $booked)],
        ], [
            'capacity.min' => "Ce créneau compte déjà $booked réservation(s).",
        ]);

        $slot->update($validated);

        return back()->with('success', 'Créneau mis à jour.');
    }

    public function destroy(VisitSlot $slot)
    {
        if ($slot->activeVisites()->exists()) {
            return back()->with('error', 'Ce créneau a des réservations. Fermez-le, ou annulez d\'abord les visites concernées.');
        }

        $slot->delete();

        return back()->with('success', 'Créneau supprimé.');
    }
}
