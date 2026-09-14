<!DOCTYPE html>

<html lang="fr">

<head>
    <meta charset="UTF-8">

    <title>Confirmation de votre visite</title>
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
            background: #1d4ed8;
            color: white;
            padding: 30px;
        ">

            <h1 style="margin: 0; font-size: 24px;">
                Complexe Scolaire Bilingue EMGE
            </h1>

            <p style="
                margin-top: 8px;
                margin-bottom: 0;
                opacity: 0.9;
            ">
                Discipline - Travail - Réussite
            </p>

        </div>


        <div style="padding: 32px;">

            <h2 style="
                margin-top: 0;
                color: #0f172a;
            ">
                Votre rendez-vous est confirmé
            </h2>


            <p>
                Bonjour
                <strong>{{ $visite->name }}</strong>,
            </p>


            <p style="line-height: 1.7;">
                Nous avons le plaisir de vous confirmer votre rendez-vous
                pour une visite du Complexe Scolaire Bilingue EMGE.
            </p>


            <div style="
                margin: 25px 0;
                padding: 22px;
                background: #eff6ff;
                border-radius: 12px;
            ">

                <p style="margin-top: 0;">
                    <strong>Date :</strong>

                    {{ \Carbon\Carbon::parse($visite->confirmed_date)->format('d/m/Y') }}
                </p>


                @if($visite->confirmed_time)

                    <p>
                        <strong>Heure :</strong>

                        {{ substr($visite->confirmed_time, 0, 5) }}
                    </p>

                @endif


                <p>
                    <strong>Cycle concerné :</strong>

                    {{ ucfirst($visite->cycle) }}
                </p>


                @if($visite->student_name)

                    <p style="margin-bottom: 0;">
                        <strong>Élève :</strong>

                        {{ $visite->student_name }}
                    </p>

                @endif

            </div>


            <p style="line-height: 1.7;">
                Nous vous invitons à vous présenter à l'établissement
                quelques minutes avant l'heure prévue.
            </p>


            <p style="line-height: 1.7;">
                Si vous n'êtes finalement pas disponible pour ce créneau,
                merci de contacter l'administration afin qu'un nouveau
                rendez-vous puisse être fixé.
            </p>


            <p style="
                margin-top: 30px;
                line-height: 1.7;
            ">
                Cordialement,<br>

                <strong>
                    L'administration du Complexe Scolaire Bilingue EMGE
                </strong>
            </p>

        </div>


        <div style="
            padding: 20px 32px;
            background: #f1f5f9;
            font-size: 13px;
            color: #64748b;
        ">

            Ce message vous a été envoyé automatiquement
            à la suite de la confirmation de votre rendez-vous.

        </div>

    </div>

</body>

</html>