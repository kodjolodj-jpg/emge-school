<!DOCTYPE html>

<html lang="fr">

<head>
    <meta charset="UTF-8">

    <title>
        Confirmation de préinscription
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
            background: #1c54ce;
            color: white;
            padding: 30px;
        ">

            <h1 style="
                margin: 0;
                font-size: 24px;
            ">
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


        <div style="
            padding: 32px;
        ">

            <h2 style="
                margin-top: 0;
                color: #0f172a;
            ">
                Demande de préinscription reçue
            </h2>


            <p>
                Bonjour
                <strong>
                    {{ $preinscription->parent_name }}
                </strong>,
            </p>


            <p style="line-height: 1.7;">
                Nous vous confirmons la bonne réception de votre
                demande de préinscription auprès du
                Complexe Scolaire Bilingue EMGE.
            </p>


            <div style="
                margin: 25px 0;
                padding: 20px;
                background: #eff6ff;
                border-radius: 12px;
            ">

                <p style="margin-top: 0;">
                    <strong>Élève :</strong>
                    {{ $preinscription->student_first_name }}
                    {{ $preinscription->student_last_name }}
                </p>

                <p>
                    <strong>Cycle demandé :</strong>
                    {{ ucfirst($preinscription->cycle) }}
                </p>

                @if($preinscription->class_level)

                    <p style="margin-bottom: 0;">
                        <strong>Classe souhaitée :</strong>
                        {{ $preinscription->class_level }}
                    </p>

                @endif

            </div>


            @include('emails.partials.suivi')

            <p style="line-height: 1.7;">
                Notre équipe examinera votre demande et vous
                contactera prochainement afin de vous indiquer
                les prochaines étapes de la procédure d'admission.
            </p>


            <p style="line-height: 1.7;">
                Cet e-mail confirme uniquement la réception de votre
                demande. Il ne constitue pas encore une admission
                définitive.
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

            Ce message a été envoyé automatiquement à la suite
            de votre demande de préinscription.

        </div>

    </div>

</body>

</html>