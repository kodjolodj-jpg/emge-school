<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\PreinscriptionDecisionMail;
use App\Mail\PreinscriptionIncompleteMail;
use App\Models\Preinscription;
use App\Models\PreinscriptionDocument;
use App\Support\PreinscriptionFiles;
use App\Support\SafeMailer;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Admin > Préinscriptions : pipeline des dossiers par statut.
 */
class PreinscriptionController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Preinscription::query()->withCount('documents')->latest();

        if ($request->filled('cycle')) {
            $query->where('cycle', $request->string('cycle'));
        }

        if ($request->filled('search')) {
            $search = $request->string('search');
            $query->where(function ($q) use ($search) {
                foreach (['reference', 'student_first_name', 'student_last_name', 'parent_name', 'phone', 'email'] as $column) {
                    $q->orWhere($column, 'like', "%{$search}%");
                }
            });
        }

        $selected = null;
        if ($openId = $request->integer('open')) {
            $item = Preinscription::with(['documents', 'events' => fn ($q) => $q->oldest('id'), 'events.user'])->withCount('documents')->find($openId);
            $selected = $item ? $this->detail($item) : null;
        }

        $counts = Preinscription::query()->selectRaw('status, count(*) as total')->groupBy('status')->pluck('total', 'status');

        return Inertia::render('Admin/Preinscription/Index', [
            'dossiers' => $query->limit(500)->get()->map(fn ($p) => $this->summary($p)),
            'statuses' => Preinscription::STATUSES,
            'filters' => $request->only(['search', 'cycle']),
            'selected' => $selected,
            'stats' => [
                'total' => $counts->sum(),
                'by_status' => $counts,
                'this_week' => Preinscription::where('created_at', '>=', now()->startOfWeek())->count(),
            ],
        ]);
    }

    public function updateStatus(Request $request, Preinscription $preinscription): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', Rule::in(array_keys(Preinscription::STATUSES))],
            'admin_note' => ['nullable', 'string', 'max:2000'],
            'parent_message' => ['nullable', 'string', 'max:2000'],
        ]);

        // Un champ absent de la requête est conservé (déplacement d'une carte dans le pipeline).
        $parentMessage = array_key_exists('parent_message', $validated)
            ? $validated['parent_message']
            : $preinscription->parent_message;
        $adminNote = array_key_exists('admin_note', $validated)
            ? $validated['admin_note']
            : $preinscription->admin_note;

        if ($validated['status'] === 'incomplete' && blank($parentMessage)) {
            return back()->withErrors([
                'parent_message' => 'Indiquez à la famille les pièces qui manquent : ce message apparaît sur sa page de suivi.',
            ]);
        }

        $oldStatus = $preinscription->status;
        $oldMessage = $preinscription->parent_message;

        $preinscription->update([
            'status' => $validated['status'],
            'admin_note' => $adminNote,
            'parent_message' => $parentMessage,
        ]);

        $statusChanged = $oldStatus !== $preinscription->status;
        $messageChanged = $oldMessage !== $preinscription->parent_message;

        // L'historique (visible par la famille) ne contient jamais la note interne.
        if ($statusChanged || $messageChanged) {
            $preinscription->log($statusChanged ? 'status' : 'message', [
                'user_id' => $request->user()?->id,
                'from_status' => $oldStatus,
                'to_status' => $preinscription->status,
                'message' => $messageChanged ? $preinscription->parent_message : null,
            ]);
        }

        return $this->notifyFamily($preinscription, $statusChanged);
    }

    /** Téléchargement d'une pièce, réservé à l'administration. */
    public function document(Preinscription $preinscription, PreinscriptionDocument $document): StreamedResponse
    {
        abort_unless($document->preinscription_id === $preinscription->id, 404);
        abort_unless(Storage::disk(PreinscriptionFiles::DISK)->exists($document->path), 404);

        $extension = pathinfo($document->path, PATHINFO_EXTENSION);
        $name = "{$preinscription->reference}-{$document->type}.{$extension}";

        return Storage::disk(PreinscriptionFiles::DISK)->download($document->path, $name);
    }

    public function destroy(Preinscription $preinscription): RedirectResponse
    {
        PreinscriptionFiles::deleteAll($preinscription);
        $preinscription->delete();

        return redirect('/admin/preinscriptions')->with('success', 'Préinscription supprimée.');
    }

    /*
    |--------------------------------------------------------------------------
    | E-mails à la famille selon le nouveau statut
    |--------------------------------------------------------------------------
    */
    private function notifyFamily(Preinscription $preinscription, bool $statusChanged): RedirectResponse
    {
        $mail = match (true) {
            ! $statusChanged => null,
            in_array($preinscription->status, ['accepted', 'rejected'], true) => new PreinscriptionDecisionMail($preinscription),
            $preinscription->status === 'incomplete' => new PreinscriptionIncompleteMail($preinscription),
            default => null,
        };

        if (! $mail) {
            return back()->with('success', 'Dossier mis à jour.');
        }

        if (blank($preinscription->email)) {
            return back()->with('success', 'Dossier mis à jour. Aucun e-mail renseigné : pensez à informer la famille par téléphone.');
        }

        if (! SafeMailer::sendNow($preinscription->email, $mail)) {
            return back()->with('error', "Dossier mis à jour, mais l'e-mail n'a pas pu être envoyé. Informez la famille par téléphone.");
        }

        return back()->with('success', 'Dossier mis à jour et famille prévenue par e-mail.');
    }

    private function summary(Preinscription $p): array
    {
        return [
            'id' => $p->id,
            'reference' => $p->reference,
            'student_name' => $p->studentName(),
            'cycle' => $p->cycle,
            'class_level' => $p->class_level,
            'parent_name' => $p->parent_name,
            'phone' => $p->phone,
            'status' => $p->status,
            'documents_count' => $p->documents_count ?? 0,
            'created_at' => $p->created_at?->toIso8601String(),
        ];
    }

    private function detail(Preinscription $p): array
    {
        return [
            ...$this->summary($p),
            'student_first_name' => $p->student_first_name,
            'student_last_name' => $p->student_last_name,
            'birth_date' => $p->birth_date?->format('Y-m-d'),
            'email' => $p->email,
            'message' => $p->message,
            'admin_note' => $p->admin_note,
            'parent_message' => $p->parent_message,
            'documents' => $p->documents->map(fn ($d) => [
                'id' => $d->id,
                'label' => $d->typeLabel(),
                'name' => $d->original_name,
                'size' => $d->size,
                'url' => "/admin/preinscriptions/{$p->id}/documents/{$d->id}",
                'uploaded_at' => $d->created_at?->toIso8601String(),
            ])->values(),
            'events' => $p->events->map(fn ($e) => [
                'type' => $e->type,
                'from' => Preinscription::STATUSES[$e->from_status] ?? null,
                'to' => Preinscription::STATUSES[$e->to_status] ?? null,
                'message' => $e->message,
                'user' => $e->user?->name,
                'date' => $e->created_at?->toIso8601String(),
            ])->values(),
        ];
    }
}
