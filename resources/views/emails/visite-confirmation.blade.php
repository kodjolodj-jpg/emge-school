<!DOCTYPE html>

<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">

    <title>
        {{ __('Confirmation de demande de visite') }}
    </title>
</head>

<body style="
    margin: 0;
    padding: 0;
    background-color: #f8fafc;
    font-family: Arial, Helvetica, sans-serif;
    color: #1e293b;
">

    <div style="
        max-width: 650px;
        margin: 40px auto;
        background: #ffffff;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    ">

        <div style="
            background: #1d4ed8;
            color: white;
            padding: 30px;
        ">

            <h1 style="
                margin: 0;
                font-size: 24px;
            ">
                {{ __('Complexe Scolaire Bilingue E.M.G.E.') }}
            </h1>

            <p style="
                margin-top: 8px;
                margin-bottom: 0;
                opacity: 0.9;
            ">
                {{ __('Discipline - Travail - Réussite') }}
            </p>

        </div>


        <div style="padding: 32px;">

            <h2 style="
                margin-top: 0;
                color: #0f172a;
            ">
                {{ __('Demande de visite reçue') }}
            </h2>


            <p>
                {{ __('Bonjour') }}
                <strong>
                    {{ $visite->name }}
                </strong>,
            </p>


            <p style="line-height: 1.7;">
                {{ __('Nous avons bien reçu votre demande de visite du Complexe Scolaire Bilingue E.M.G.E.') }}
            </p>


            <div style="
                margin: 25px 0;
                padding: 20px;
                background: #eff6ff;
                border-radius: 12px;
            ">

                <p style="margin-top: 0;">
                    <strong>{{ __('Cycle :') }}</strong>
                    {{ __(ucfirst($visite->cycle)) }}
                </p>

                <p>
                    <strong>{{ __('Date souhaitée :') }}</strong>
                    {{ \Carbon\Carbon::parse($visite->preferred_date)->format('d/m/Y') }}
                </p>

                @if($visite->preferred_time)

                    <p style="margin-bottom: 0;">
                        <strong>{{ __('Heure souhaitée :') }}</strong>
                        {{ substr($visite->preferred_time, 0, 5) }}
                    </p>

                @endif

            </div>


            <p style="line-height: 1.7;">
                {{ __('La date et l\'heure renseignées correspondent à votre préférence. Notre équipe vous contactera pour confirmer le rendez-vous définitif ou vous proposer un autre créneau.') }}
            </p>


            <p style="
                margin-top: 30px;
                line-height: 1.7;
            ">
                {{ __('Cordialement,') }}<br>

                <strong>
                    {{ __('L\'administration du Complexe Scolaire Bilingue E.M.G.E.') }}
                </strong>
            </p>

        </div>


        <div style="
            padding: 20px 32px;
            background: #f1f5f9;
            font-size: 13px;
            color: #64748b;
        ">

            {{ __('Ce message a été envoyé automatiquement à la suite de votre demande de visite.') }}

        </div>

    </div>

</body>

</html>