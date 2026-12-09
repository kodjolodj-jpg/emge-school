<?php

namespace App\Mail;

use App\Models\Preinscription;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Prévient la famille que des pièces manquent à son dossier.
 */
class PreinscriptionIncompleteMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Preinscription $preinscription)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(subject: __('Pièces manquantes pour votre dossier :reference - EMGE', ['reference' => $this->preinscription->reference]));
    }

    public function content(): Content
    {
        return new Content(view: 'emails.preinscription-incomplete');
    }
}
