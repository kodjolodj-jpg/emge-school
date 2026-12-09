<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Model;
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
            Mail::to($to)->send(static::localize($mailable));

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

    /**
     * Envoie l'e-mail dans la langue de la famille : celle enregistrée sur
     * la demande (préinscription, visite, message), sinon le français.
     */
    private static function localize(Mailable $mailable): Mailable
    {
        if ($mailable->locale) {
            return $mailable;
        }

        foreach (get_object_vars($mailable) as $value) {
            if ($value instanceof Model && in_array($value->getAttribute('locale'), ['fr', 'en'], true)) {
                return $mailable->locale($value->getAttribute('locale'));
            }
        }

        return $mailable->locale('fr');
    }
}
