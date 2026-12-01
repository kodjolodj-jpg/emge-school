<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ContactMessageReplyMail;
use App\Models\ContactMessage;
use Illuminate\Http\Request;
use App\Support\SafeMailer;
use Inertia\Inertia;

class ContactMessageController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | LISTE DES MESSAGES
    |--------------------------------------------------------------------------
    */

    public function index(Request $request)
    {
        $query = ContactMessage::query()
            ->latest();

        /*
        |--------------------------------------------------------------------------
        | FILTRE PAR STATUT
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
        | RECHERCHE
        |--------------------------------------------------------------------------
        */

        if ($request->filled('search')) {

            $search = $request->search;

            $query->where(function ($q) use ($search) {

                $q->where(
                    'name',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'email',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'subject',
                    'like',
                    "%{$search}%"
                )
                ->orWhere(
                    'message',
                    'like',
                    "%{$search}%"
                );
            });
        }

        $messages = $query
            ->paginate(15)
            ->withQueryString();

        /*
        |--------------------------------------------------------------------------
        | MESSAGE À OUVRIR DIRECTEMENT
        |--------------------------------------------------------------------------
        */

        $selectedMessage = null;

        if ($request->filled('message')) {

            $messageToOpen =
                ContactMessage::find(
                    $request->message
                );

            if ($messageToOpen) {

                $selectedMessage =
                    $this->formatMessage(
                        $messageToOpen
                    );
            }
        }

        return Inertia::render(
            'Admin/Message/Index',
            [
                'messages' =>
                    $messages,

                'selectedMessage' =>
                    $selectedMessage,

                'filters' => [
                    'status' =>
                        $request->status,

                    'search' =>
                        $request->search,
                ],

                'stats' => [
                    'total' =>
                        ContactMessage::count(),

                    'new' =>
                        ContactMessage::where(
                            'status',
                            'new'
                        )->count(),

                    'replied' =>
                        ContactMessage::where(
                            'status',
                            'replied'
                        )->count(),
                ],
            ]
        );
    }

    /*
    |--------------------------------------------------------------------------
    | MARQUER COMME LU
    |--------------------------------------------------------------------------
    */

    public function markAsRead(
        ContactMessage $contactMessage
    ) {
        if ($contactMessage->status === 'new') {

            $contactMessage->update([
                'status' => 'read',
            ]);
        }

        return back();
    }

    /*
    |--------------------------------------------------------------------------
    | RÉPONDRE AU MESSAGE
    |--------------------------------------------------------------------------
    */

    public function reply(
        Request $request,
        ContactMessage $contactMessage
    ) {
        $validated = $request->validate([
            'reply' => [
                'required',
                'string',
                'max:5000',
            ],
        ]);

        /*
        |--------------------------------------------------------------------------
        | ENVOI DE L'EMAIL
        |--------------------------------------------------------------------------
        */

        $mailSent = SafeMailer::sendNow(
            $contactMessage->email,
            new ContactMessageReplyMail(
                $contactMessage,
                $validated['reply']
            )
        );

        if (! $mailSent) {
            return back()
                ->withInput()
                ->with(
                    'error',
                    'L\'e-mail n\'a pas pu être envoyé. Vérifiez la configuration e-mail du site puis réessayez.'
                );
        }

        /*
        |--------------------------------------------------------------------------
        | MISE À JOUR DU MESSAGE
        |--------------------------------------------------------------------------
        */

        $contactMessage->update([
            'admin_reply' =>
                $validated['reply'],

            'status' =>
                'replied',

            'replied_at' =>
                now(),
        ]);

        return back()->with(
            'success',
            'La réponse a bien été envoyée par email.'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | SUPPRIMER
    |--------------------------------------------------------------------------
    */

    public function destroy(
        ContactMessage $contactMessage
    ) {
        $contactMessage->delete();

        return back()->with(
            'success',
            'Le message a été supprimé.'
        );
    }

    /*
    |--------------------------------------------------------------------------
    | FORMAT
    |--------------------------------------------------------------------------
    */

    private function formatMessage(
        ContactMessage $message
    ): array {
        return [
            'id' =>
                $message->id,

            'name' =>
                $message->name,

            'email' =>
                $message->email,

            'phone' =>
                $message->phone,

            'subject' =>
                $message->subject,

            'message' =>
                $message->message,

            'status' =>
                $message->status,

            'admin_reply' =>
                $message->admin_reply,

            'replied_at' =>
                $message->replied_at
                    ?->format(
                        'd/m/Y H:i'
                    ),

            'created_at' =>
                $message->created_at
                    ?->format(
                        'd/m/Y H:i'
                    ),
        ];
    }
}