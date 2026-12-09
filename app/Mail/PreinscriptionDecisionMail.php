<?php

namespace App\Mail;

use App\Models\Preinscription;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PreinscriptionDecisionMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Preinscription $preinscription
    ) {
    }

    public function envelope(): Envelope
    {
        $subject = match (
            $this->preinscription->status
        ) {
            'accepted' =>
                __('Préinscription acceptée - EMGE'),

            'rejected' =>
                __('Décision concernant votre préinscription - EMGE'),

            default =>
                __('Mise à jour de votre préinscription - EMGE'),
        };

        return new Envelope(
            subject: $subject
        );
    }

    public function content(): Content
    {
        return new Content(
            view:
            'emails.preinscription-decision'
        );
    }

    public function attachments(): array
    {
        return [];
    }
}