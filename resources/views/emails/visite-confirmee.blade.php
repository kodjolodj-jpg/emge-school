<!DOCTYPE html>

<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">

    <title>{{ __('Confirmation de votre visite') }}</title>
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
        background: white;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0,0,0,0.06);
    ">

        <div style="
            background: #1c54ce;
            color: white;
            padding: 30px;
        ">

            <h1 style="margin: 0; font-size: 24px;">
                {{ __('Complexe Scolaire Bilingue EMGE') }}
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
                {{ __('Votre rendez-vous est confirmé') }}
            </h2>


            <p>
                {{ __('Bonjour') }}
                <strong>{{ $visite->name }}</strong>,
            </p>


            <p style="line-height: 1.7;">
                {{ __('Nous avons le plaisir de vous confirmer votre rendez-vous pour une visite du Complexe Scolaire Bilingue EMGE.') }}
            </p>


            <div style="
                margin: 25px 0;
                padding: 22px;
                background: #eff6ff;
                border-radius: 12px;
            ">

                <p style="margin-top: 0;">
                    <strong>{{ __('Date :') }}</strong>

                    {{ \Carbon\Carbon::parse($visite->confirmed_date)->format('d/m/Y') }}
                </p>


                @if($visite->confirmed_time)

                    <p>
                        <strong>{{ __('Heure :') }}</strong>

                        {{ substr($visite->confirmed_time, 0, 5) }}
                    </p>

                @endif


                <p>
                    <strong>{{ __('Cycle concerné :') }}</strong>

                    {{ __(ucfirst($visite->cycle)) }}
                </p>


                @if($visite->student_name)

                    <p style="margin-bottom: 0;">
                        <strong>{{ __('Élève :') }}</strong>

                        {{ $visite->student_name }}
                    </p>

                @endif

            </div>


            <p style="line-height: 1.7;">
                {{ __('Nous vous invitons à vous présenter à l\'établissement quelques minutes avant l\'heure prévue.') }}
            </p>


            <p style="line-height: 1.7;">
                {{ __('Si vous n\'êtes finalement pas disponible pour ce créneau, merci de contacter l\'administration afin qu\'un nouveau rendez-vous puisse être fixé.') }}
            </p>


            <p style="
                margin-top: 30px;
                line-height: 1.7;
            ">
                {{ __('Cordialement,') }}<br>

                <strong>
                    {{ __('L\'administration du Complexe Scolaire Bilingue EMGE') }}
                </strong>
            </p>

        </div>


        <div style="
            padding: 20px 32px;
            background: #f1f5f9;
            font-size: 13px;
            color: #64748b;
        ">

            {{ __('Ce message vous a été envoyé automatiquement à la suite de la confirmation de votre rendez-vous.') }}

        </div>

    </div>

</body>

</html>