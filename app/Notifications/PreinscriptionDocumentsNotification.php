<?php

namespace App\Notifications;

use App\Models\Preinscription;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

/**
 * Prévient l'administration qu'une famille a ajouté des pièces à son dossier.
 */
class PreinscriptionDocumentsNotification extends Notification
{
    use Queueable;

    public function __construct(
        public Preinscription $preinscription,
        public array $documents = []
    ) {
    }

    public function via(object $notifiable): array
    {
        return ['database'];
    }

    public function toDatabase(object $notifiable): array
    {
        return [
            'title' => 'Pièces ajoutées à un dossier',
            'message' => "Nouvelles pièces pour {$this->preinscription->studentName()} ({$this->preinscription->reference}) : "
                .implode(', ', $this->documents).'.',
            'url' => '/admin/preinscriptions?open='.$this->preinscription->id,
            'preinscription_id' => $this->preinscription->id,
        ];
    }

    public function toArray(object $notifiable): array
    {
        return $this->toDatabase($notifiable);
    }
}
