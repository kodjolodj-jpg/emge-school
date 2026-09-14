<?php

namespace App\Notifications;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class NewContactMessageNotification extends Notification
{
    use Queueable;

    public function __construct(
        public ContactMessage $contactMessage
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
                'new_contact_message',

            'title' =>
                'Nouveau message',

            'message' =>
                $this->contactMessage->name
                . ' vient d\'envoyer un message.',

            'contact_message_id' =>
                $this->contactMessage->id,

            'sender_name' =>
                $this->contactMessage->name,

            'subject' =>
                $this->contactMessage->subject,

            'url' =>
                '/admin/messages?message='
                . $this->contactMessage->id,
        ];
    }
}