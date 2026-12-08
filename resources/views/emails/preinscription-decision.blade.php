<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        Décision concernant votre préinscription
    </title>
</head>

<body style="
    margin: 0;
    padding: 0;
    background-color: #f8fafc;
    font-family: Arial, Helvetica, sans-serif;
    color: #334155;
">

    <div style="
        max-width: 650px;
        margin: 0 auto;
        padding: 40px 20px;
    ">

        <div style="
            overflow: hidden;
            border-radius: 16px;
            background-color: #ffffff;
            box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        ">

            {{-- EN-TÊTE --}}

            <div style="
                background-color: #2563eb;
                padding: 30px;
                text-align: center;
                color: #ffffff;
            ">

                <h1 style="
                    margin: 0;
                    font-size: 25px;
                ">
                    Complexe Scolaire Bilingue E.M.G.E.
                </h1>

                <p style="
                    margin: 10px 0 0;
                ">
                    Suivi de votre demande de préinscription
                </p>

            </div>


            {{-- CONTENU --}}

            <div style="
                padding: 35px 30px;
                line-height: 1.7;
            ">

                <p>
                    Bonjour
                    <strong>
                        {{ $preinscription->parent_name }}
                    </strong>,
                </p>


                @if (
                    $preinscription->status === 'accepted'
                )

                    <h2 style="
                        color: #15803d;
                        margin-top: 25px;
                    ">
                        Préinscription acceptée
                    </h2>

                    <p>
                        Nous avons le plaisir de vous informer
                        que la demande de préinscription de
                        <strong>
                            {{ $preinscription->student_first_name }}
                            {{ $preinscription->student_last_name }}
                        </strong>
                        a été acceptée.
                    </p>

                    <p>
                        Notre équipe pourra vous contacter
                        afin de vous communiquer les prochaines
                        étapes nécessaires à la finalisation
                        de l'inscription.
                    </p>


                @elseif (
                    $preinscription->status === 'rejected'
                )

                    <h2 style="
                        color: #b91c1c;
                        margin-top: 25px;
                    ">
                        Décision concernant votre préinscription
                    </h2>

                    <p>
                        Nous vous informons que la demande de
                        préinscription de
                        <strong>
                            {{ $preinscription->student_first_name }}
                            {{ $preinscription->student_last_name }}
                        </strong>
                        n'a malheureusement pas pu être retenue.
                    </p>

                    <p>
                        Nous vous remercions pour l'intérêt
                        porté à notre établissement.
                    </p>

                @endif


                {{-- INFORMATIONS DE LA DEMANDE --}}

                <div style="
                    margin: 25px 0;
                    padding: 20px;
                    border-radius: 10px;
                    background-color: #f8fafc;
                ">

                    <p style="margin-top: 0;">
                        <strong>Élève :</strong>

                        {{ $preinscription->student_first_name }}
                        {{ $preinscription->student_last_name }}
                    </p>

                    <p>
                        <strong>Cycle :</strong>

                        {{ $preinscription->cycle }}
                    </p>

                    <p style="margin-bottom: 0;">
                        <strong>Classe :</strong>

                        {{ $preinscription->class_level }}
                    </p>

                </div>


                {{-- NOTE DE L'ADMINISTRATION --}}

                @if ($preinscription->admin_note)

                    <div style="
                        margin: 25px 0;
                        padding: 20px;
                        border-left: 4px solid #2563eb;
                        border-radius: 8px;
                        background-color: #eff6ff;
                    ">

                        <strong>
                            Message de l'administration :
                        </strong>

                        <p style="
                            margin-bottom: 0;
                            white-space: pre-line;
                        ">
                            {{ $preinscription->admin_note }}
                        </p>

                    </div>

                @endif


                @include('emails.partials.suivi')

            <p style="
                    margin-top: 30px;
                ">
                    Cordialement,
                    <br>

                    <strong>
                        L'équipe du Complexe Scolaire
                        Bilingue E.M.G.E.
                    </strong>
                </p>

            </div>


            {{-- PIED DE PAGE --}}

            <div style="
                background-color: #f1f5f9;
                padding: 20px 30px;
                text-align: center;
                font-size: 13px;
                color: #64748b;
            ">

                Complexe Scolaire Bilingue E.M.G.E.

            </div>

        </div>

    </div>

</body>

</html>