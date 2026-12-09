@extends('emails.layout')

@section('title', 'Pièces manquantes')

@section('content')
    <h2 style="margin-top: 0; color: #0f172a;">{{ __('Votre dossier doit être complété') }}</h2>

    <p>{{ __('Bonjour') }} <strong>{{ $preinscription->parent_name }}</strong>,</p>

    <p style="line-height: 1.7;">
        {{ __('Nous avons bien étudié la demande de préinscription de') }}
        <strong>{{ $preinscription->studentName() }}</strong>{{ __('. Pour poursuivre, il nous manque encore quelques éléments :') }}
    </p>

    <div style="margin: 25px 0; padding: 20px; background: #fffbeb; border-radius: 12px; border-left: 4px solid #f59e0b; line-height: 1.7;">
        {!! nl2br(e($preinscription->parent_message)) !!}
    </div>

    <p style="line-height: 1.7;">
        {{ __('Vous pouvez envoyer ces pièces directement depuis votre page de suivi, ou les déposer au secrétariat de l\'établissement.') }}
    </p>

    @include('emails.partials.suivi')
@endsection

@section('footer', 'Ce message a été envoyé automatiquement à la suite de l\'étude de votre demande de préinscription.')
