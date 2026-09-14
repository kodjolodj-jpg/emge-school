<?php

namespace App\Notifications;

use App\Models\Preinscription;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewPreinscriptionNotification extends Notification
{
    use Queueable;

    public function __construct(
        public Preinscription $preinscription
    ) {
        //
    }


    /*
    |--------------------------------------------------------------------------
    | CANAUX
    |--------------------------------------------------------------------------
    */

    public function via(
        object $notifiable
    ): array {
        return [
            'database',
        ];
    }


    /*
    |--------------------------------------------------------------------------
    | DONNÉES ENREGISTRÉES EN BASE
    |--------------------------------------------------------------------------
    */

    public function toDatabase(
        object $notifiable
    ): array {
        $studentName = trim(
            $this->preinscription
                ->student_first_name
            .
            ' '
            .
            $this->preinscription
                ->student_last_name
        );


        return [
            'title' =>
                'Nouvelle préinscription',

            'message' =>
                "Une nouvelle demande de préinscription a été envoyée pour {$studentName}.",

            'url' =>
                '/admin/preinscriptions?open='
                .
                $this->preinscription->id,

            'preinscription_id' =>
                $this->preinscription->id,
        ];
    }


    /*
    |--------------------------------------------------------------------------
    | FORMAT ARRAY
    |--------------------------------------------------------------------------
    |
    | Cela permet aussi d'utiliser la notification
    | avec d'autres canaux plus tard si nécessaire.
    |
    */

    public function toArray(
        object $notifiable
    ): array {
        return $this
            ->toDatabase(
                $notifiable
            );
    }
}