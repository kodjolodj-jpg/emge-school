<?php

namespace App\Support;

use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

/**
 * Envoi d'e-mails qui ne fait jamais planter la requête.
 *
 * - sendAfterResponse() : envoie l'e-mail APRÈS que la réponse a été
 *   renvoyée au visiteur. Aucun worker de file d'attente n'est requis.
 *   Une panne SMTP est simplement journalisée.
 * - sendNow() : envoie immédiatement et indique si l'envoi a réussi,
 *   pour pouvoir afficher un message clair dans l'administration.
 */
class SafeMailer
{
    public static function sendAfterResponse(?string $to, Mailable $mailable): void
    {
        if (blank($to)) {
            return;
        }

        app()->terminating(function () use ($to, $mailable) {
            static::sendNow($to, $mailable);
        });
    }

    public static function sendNow(?string $to, Mailable $mailable): bool
    {
        if (blank($to)) {
            return false;
        }

        try {
            Mail::to($to)->send($mailable);

            return true;
        } catch (Throwable $e) {
            Log::error('Échec de l\'envoi d\'un e-mail', [
                'to' => $to,
                'mailable' => $mailable::class,
                'error' => $e->getMessage(),
            ]);

            return false;
        }
    }
}
