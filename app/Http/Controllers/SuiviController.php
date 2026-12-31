<?php

namespace App\Http\Controllers;

use App\Models\Preinscription;
use App\Models\User;
use App\Notifications\PreinscriptionDocumentsNotification;
use App\Support\LocalizedRoute;
use App\Support\PreinscriptionFiles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Suivi d'un dossier de préinscription par la famille.
 *
 * La famille s'identifie avec son numéro de dossier et le téléphone donné
 * lors de la demande. Le dossier est ensuite mémorisé dans la session :
 * aucune donnée n'apparaît dans l'adresse de la page.
 */
class SuiviController extends Controller
{
    private const SESSION_KEY = 'suivi_dossier';

    /** Statuts pour lesquels la famille peut encore ajouter des pièces. */
    private const OPEN_STATUSES = ['pending', 'contacted', 'incomplete'];

    public function show(Request $request): Response
    {
        $dossier = $this->current($request);

        return Inertia::render('Suivi', [
            'dossier' => $dossier ? $this->present($dossier) : null,
            'reference' => $request->query('ref'),
            'documentTypes' => array_map(fn ($label) => __($label), Preinscription::DOCUMENT_TYPES),
        ]);
    }

    public function lookup(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'reference' => ['required', 'string', 'max:20'],
            'phone' => ['required', 'string', 'max:50'],
        ], [
            'reference.required' => __('Indiquez votre numéro de dossier.'),
            'phone.required' => __('Indiquez le numéro de téléphone donné lors de la demande.'),
        ]);

        $dossier = Preinscription::findForTracking($validated['reference'], $validated['phone']);

        if (! $dossier) {
            return back()->withErrors([
                'reference' => __('Aucun dossier ne correspond à ce numéro de référence et à ce numéro de téléphone. Vérifiez vos informations et réessayez.'),
            ]);
        }

        $request->session()->put(self::SESSION_KEY, $dossier->id);
        $request->session()->regenerate();

        return redirect(LocalizedRoute::to('suivi'));
    }

    public function upload(Request $request): RedirectResponse
    {
        $dossier = $this->current($request);

        if (! $dossier) {
            return redirect(LocalizedRoute::to('suivi'));
        }

        if (! in_array($dossier->status, self::OPEN_STATUSES, true)) {
            return back()->with('error', __("Ce dossier est clôturé : il n'est plus possible d'ajouter des pièces."));
        }

        $request->validate(PreinscriptionFiles::rules(), PreinscriptionFiles::messages());

        $added = PreinscriptionFiles::store($dossier, $request);

        if (! $added) {
            return back()->withErrors(['documents' => __('Choisissez au moins un fichier à envoyer.')]);
        }

        // Un dossier incomplet repasse « en cours d'étude » dès que la famille complète.
        $from = $dossier->status;
        if ($from === 'incomplete') {
            $dossier->update(['status' => 'contacted']);
        }

        $dossier->log('documents', [
            'from_status' => $from,
            'to_status' => $dossier->status,
            'message' => 'Pièces ajoutées par la famille : '.implode(', ', $added).'.',
        ]);

        $recipients = User::query()
            ->where('is_active', true)
            ->whereIn('role', ['secretary', 'super_admin'])
            ->get();

        if ($recipients->isNotEmpty()) {
            Notification::send($recipients, new PreinscriptionDocumentsNotification($dossier, $added));
        }

        return back()->with('success', __('Merci, vos pièces ont bien été ajoutées au dossier.'));
    }

    public function logout(Request $request): RedirectResponse
    {
        $request->session()->forget(self::SESSION_KEY);

        return redirect(LocalizedRoute::to('suivi'));
    }

    private function current(Request $request): ?Preinscription
    {
        $id = $request->session()->get(self::SESSION_KEY);

        return $id ? Preinscription::with(['documents', 'events' => fn ($q) => $q->oldest('id')])->find($id) : null;
    }

    /** Ce que la famille voit : aucune note interne de l'administration. */
    private function present(Preinscription $dossier): array
    {
        return [
            'reference' => $dossier->reference,
            'student_first_name' => $dossier->student_first_name,
            'cycle' => $dossier->cycle,
            'class_level' => $dossier->class_level,
            'status' => $dossier->status,
            'status_label' => $dossier->statusLabel(),
            'parent_message' => $dossier->parent_message,
            'created_at' => $dossier->created_at?->toIso8601String(),
            'can_upload' => in_array($dossier->status, self::OPEN_STATUSES, true),
            'documents' => $dossier->documents->map(fn ($d) => [
                'type' => $d->type,
                'label' => $d->typeLabel(),
                'uploaded_at' => $d->created_at?->toIso8601String(),
            ])->values(),
            'events' => $dossier->events->map(fn ($e) => [
                'type' => $e->type,
                'status_label' => isset(Preinscription::STATUSES[$e->to_status]) ? __(Preinscription::STATUSES[$e->to_status]) : null,
                'message' => $e->message,
                'date' => $e->created_at?->toIso8601String(),
            ])->values(),
        ];
    }
}
