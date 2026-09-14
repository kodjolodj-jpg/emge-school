<?php

namespace App\Notifications;

use App\Models\Visite;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewVisiteNotification extends Notification
{
    use Queueable;

    public function __construct(
        public Visite $visite
    ) {
    }

    public function via(
        object $notifiable
    ): array {
        return [
            'database',
        ];
    }

    public function toArray(
        object $notifiable
    ): array {
        return [
            'type' =>
                'new_visite',

            'title' =>
                'Nouvelle demande de visite',

            'message' =>
                $this->visite->name
                . ' vient d\'envoyer une demande de visite.',

            'visite_id' =>
                $this->visite->id,

            'parent_name' =>
                $this->visite->name,

            'student_name' =>
                $this->visite->student_name,

            'cycle' =>
                $this->visite->cycle,

            'url' =>
                '/admin/visites',
        ];
    }
}