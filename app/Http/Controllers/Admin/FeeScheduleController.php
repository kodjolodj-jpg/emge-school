<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FeeSchedule;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Admin > Tarifs et infos pratiques.
 *
 * Chaque année scolaire est un brouillon jusqu'à sa publication. On peut
 * préparer l'année suivante sans toucher à ce qui est affiché sur le site.
 */
class FeeScheduleController extends Controller
{
    public function index(Request $request): Response
    {
        FeeSchedule::ensureDefault();

        $schedules = FeeSchedule::query()
            ->orderByDesc('school_year')
            ->get(['id', 'school_year', 'is_published', 'published_at', 'updated_at']);

        $selected = FeeSchedule::query()->find($request->integer('annee'))
            ?? FeeSchedule::query()->where('is_published', true)->first()
            ?? $schedules->first();

        return Inertia::render('Admin/Tarifs/Index', [
            'schedules' => $schedules->map(fn (FeeSchedule $s) => [
                'id' => $s->id,
                'school_year' => $s->school_year,
                'is_published' => $s->is_published,
                'published_at' => $s->published_at?->toIso8601String(),
                'updated_at' => $s->updated_at?->toIso8601String(),
            ]),
            'selected' => $selected ? [
                'id' => $selected->id,
                'school_year' => $selected->school_year,
                'is_published' => $selected->is_published,
                'data' => FeeSchedule::normalize($selected->data),
            ] : null,
            'units' => FeeSchedule::UNITS,
            'nextYear' => $this->nextSchoolYear($schedules->pluck('school_year')->all()),
        ]);
    }

    /**
     * Nouvelle année scolaire : copie de l'année publiée, en brouillon.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'school_year' => ['required', 'regex:/^\d{4}-\d{4}$/', Rule::unique('fee_schedules', 'school_year')],
        ], [
            'school_year.regex' => "L'année scolaire doit être au format 2027-2028.",
            'school_year.unique' => 'Cette année scolaire existe déjà.',
        ]);

        [$start, $end] = array_map('intval', explode('-', $validated['school_year']));

        if ($end !== $start + 1) {
            return back()->withErrors(['school_year' => "L'année de fin doit suivre l'année de début (exemple : 2027-2028)."]);
        }

        $source = FeeSchedule::query()->where('is_published', true)->first();

        $schedule = FeeSchedule::create([
            'school_year' => $validated['school_year'],
            'data' => FeeSchedule::normalize($source?->data ?? config('tarifs')),
            'is_published' => false,
            'updated_by' => $request->user()?->id,
        ]);

        return redirect()
            ->route('admin.tarifs.index', ['annee' => $schedule->id])
            ->with('success', "L'année {$schedule->school_year} a été créée en brouillon, à partir des tarifs en ligne.");
    }

    public function update(Request $request, FeeSchedule $tarif): RedirectResponse
    {
        $cycles = implode(',', FeeSchedule::CYCLES);

        $validated = $request->validate([
            'data' => ['required', 'array'],
            'data.cycles' => ['required', 'array', "required_array_keys:{$cycles}"],
            'data.cycles.*.label' => ['required', 'string', 'max:40'],

            'data.cycles.*.fees' => ['array', 'max:15'],
            'data.cycles.*.fees.*.key' => ['nullable', 'string', 'max:40'],
            'data.cycles.*.fees.*.title' => ['required', 'string', 'max:80'],
            'data.cycles.*.fees.*.amount' => ['required', 'integer', 'min:0', 'max:100000000'],
            'data.cycles.*.fees.*.unit' => ['nullable', Rule::in(FeeSchedule::UNITS)],
            'data.cycles.*.fees.*.description' => ['nullable', 'string', 'max:200'],

            'data.cycles.*.installments' => ['array', 'max:6'],
            'data.cycles.*.installments.*.label' => ['required', 'string', 'max:60'],
            'data.cycles.*.installments.*.due' => ['nullable', 'string', 'max:80'],
            'data.cycles.*.installments.*.amount' => ['required', 'integer', 'min:0', 'max:100000000'],

            'data.cycles.*.schedule' => ['array', 'max:8'],
            'data.cycles.*.schedule.*' => ['nullable', 'string', 'max:120'],
        ], [
            'data.cycles.*.fees.*.title.required' => 'Chaque frais doit avoir un intitulé.',
            'data.cycles.*.fees.*.amount.required' => 'Chaque frais doit avoir un montant.',
            'data.cycles.*.fees.*.amount.integer' => 'Les montants doivent être des nombres entiers, sans espace.',
            'data.cycles.*.installments.*.label.required' => 'Chaque tranche doit avoir un nom.',
            'data.cycles.*.installments.*.amount.integer' => 'Les montants doivent être des nombres entiers, sans espace.',
        ]);

        $tarif->update([
            'data' => FeeSchedule::normalize($validated['data']),
            'updated_by' => $request->user()?->id,
        ]);

        $message = $tarif->is_published
            ? "Les tarifs {$tarif->school_year} ont été enregistrés et sont déjà visibles sur le site."
            : "Le brouillon {$tarif->school_year} a été enregistré. Publiez-le pour l'afficher sur le site.";

        return back()->with('success', $message);
    }

    public function publish(FeeSchedule $tarif): RedirectResponse
    {
        $tarif->publish();

        return redirect()
            ->route('admin.tarifs.index', ['annee' => $tarif->id])
            ->with('success', "Les tarifs {$tarif->school_year} sont maintenant affichés sur le site.");
    }

    public function destroy(FeeSchedule $tarif): RedirectResponse
    {
        if ($tarif->is_published) {
            return back()->with('error', "L'année publiée ne peut pas être supprimée. Publiez d'abord une autre année.");
        }

        $year = $tarif->school_year;
        $tarif->delete();

        return redirect()
            ->route('admin.tarifs.index')
            ->with('success', "Le brouillon {$year} a été supprimé.");
    }

    /**
     * Propose l'année qui suit la plus récente, par exemple 2027-2028.
     */
    private function nextSchoolYear(array $years): string
    {
        $latest = collect($years)
            ->map(fn ($y) => (int) substr((string) $y, 0, 4))
            ->max();

        $start = $latest ? $latest + 1 : (int) now()->format('Y');

        return $start.'-'.($start + 1);
    }
}
