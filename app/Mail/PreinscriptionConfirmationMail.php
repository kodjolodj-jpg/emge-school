<?php

namespace App\Mail;

use App\Models\Preinscription;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PreinscriptionConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Preinscription $preinscription
    ) {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: __('Confirmation de votre demande de préinscription')
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.preinscription-confirmation'
        );
    }

    public function attachments(): array
    {
        return [];
    }
}