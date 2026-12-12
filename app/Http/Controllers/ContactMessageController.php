<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\User;
use App\Notifications\NewContactMessageNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class ContactMessageController extends Controller
{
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
                'nullable',
                'string',
                'max:50',
            ],

            'subject' => [
                'nullable',
                'string',
                'max:255',
            ],

            'message' => [
                'required',
                'string',
                'max:3000',
            ],
        ]);

        $contactMessage = ContactMessage::create([
            'locale' => app()->getLocale(),
            ...$validated,
            'status' => 'new',
        ]);

        /*
        |--------------------------------------------------------------------------
        | Notification des administrateurs
        |--------------------------------------------------------------------------
        */

        $recipients = User::query()
            ->where('is_active', true)
            ->whereIn('role', [
                'secretary',
                'super_admin',
            ])
            ->get();

        if ($recipients->isNotEmpty()) {
            Notification::send(
                $recipients,
                new NewContactMessageNotification(
                    $contactMessage
                )
            );
        }

        /*
        |--------------------------------------------------------------------------
        | Accusé de réception au parent
        |--------------------------------------------------------------------------
        */

        return back()->with(
            'success',
            __('Votre message a bien été envoyé. Nous vous répondrons dans les meilleurs délais.')
        );
    }
}
