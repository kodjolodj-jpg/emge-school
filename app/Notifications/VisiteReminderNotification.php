<?php

namespace App\Notifications;

use App\Models\Visite;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class VisiteReminderNotification extends Notification
{
    use Queueable;


    public function __construct(
        public Visite $visite
    ) {
    }


    /**
     * On stocke la notification en base de données.
     */
    public function via(
        object $notifiable
    ): array {

        return [
            'database',
        ];
    }


    /**
     * Données enregistrées dans la table notifications.
     */
    public function toArray(
        object $notifiable
    ): array {

        $time =
            $this
                ->visite
                ->confirmed_time;

        if ($time) {

            $time =
                substr(
                    $time,
                    0,
                    5
                );
        }


        return [

            'type' =>
                'visite_reminder',

            'title' =>
                'Rappel de visite',

            'message' =>
                'Une visite de '
                . $this
                    ->visite
                    ->name
                . ' est prévue aujourd\'hui à '
                . (
                    $time
                    ?? 'l\'heure prévue'
                )
                . '.',

            'visite_id' =>
                $this
                    ->visite
                    ->id,

            'parent_name' =>
                $this
                    ->visite
                    ->name,

            'student_name' =>
                $this
                    ->visite
                    ->student_name,

            'cycle' =>
                $this
                    ->visite
                    ->cycle,

            'confirmed_date' =>
                $this
                    ->visite
                    ->confirmed_date
                    ?->format(
                        'Y-m-d'
                    ),

            'confirmed_time' =>
                $this
                    ->visite
                    ->confirmed_time,

            'url' =>
                '/admin/visites',
        ];
    }
}