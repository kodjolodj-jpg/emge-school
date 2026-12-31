<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        {{ __('Décision concernant votre préinscription') }}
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
                    {{ __('Complexe Scolaire Bilingue E.M.G.E.') }}
                </h1>

                <p style="
                    margin: 10px 0 0;
                ">
                    {{ __('Suivi de votre demande de préinscription') }}
                </p>

            </div>


            {{-- CONTENU --}}

            <div style="
                padding: 35px 30px;
                line-height: 1.7;
            ">

                <p>
                    {{ __('Bonjour') }}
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
                        {{ __('Préinscription acceptée') }}
                    </h2>

                    <p>
                        {{ __('Nous avons le plaisir de vous informer que la demande de préinscription de') }}
                        <strong>
                            {{ $preinscription->student_first_name }}
                            {{ $preinscription->student_last_name }}
                        </strong>
                        {{ __('a été acceptée.') }}
                    </p>

                    <p>
                        {{ __('Notre équipe pourra vous contacter pour vous donner plus d\'informations sur les prochaines étapes nécessaires à la finalisation de l\'inscription.') }}
                    </p>


                @elseif (
                    $preinscription->status === 'rejected'
                )

                    <h2 style="
                        color: #b91c1c;
                        margin-top: 25px;
                    ">
                        {{ __('Décision concernant votre préinscription') }}
                    </h2>

                    <p>
                        {{ __('Nous vous informons que la demande de préinscription de') }}
                        <strong>
                            {{ $preinscription->student_first_name }}
                            {{ $preinscription->student_last_name }}
                        </strong>
                        {{ __('n\'a malheureusement pas pu être retenue.') }}
                    </p>

                    <p>
                        {{ __('Nous vous remercions pour l\'intérêt porté à notre établissement.') }}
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
                        <strong>{{ __('Élève :') }}</strong>

                        {{ $preinscription->student_first_name }}
                        {{ $preinscription->student_last_name }}
                    </p>

                    <p>
                        <strong>{{ __('Cycle :') }}</strong>

                        {{ $preinscription->cycle }}
                    </p>

                    <p style="margin-bottom: 0;">
                        <strong>{{ __('Classe :') }}</strong>

                        {{ $preinscription->class_level }}
                    </p>

                </div>


                {{-- MESSAGE À LA FAMILLE (la note interne n'est jamais envoyée) --}}

                @if ($preinscription->parent_message)

                    <div style="
                        margin: 25px 0;
                        padding: 20px;
                        border-left: 4px solid #2563eb;
                        border-radius: 8px;
                        background-color: #eff6ff;
                    ">

                        <strong>
                            {{ __('Message de l\'administration :') }}
                        </strong>

                        <p style="
                            margin-bottom: 0;
                            white-space: pre-line;
                        ">
                            {{ $preinscription->parent_message }}
                        </p>

                    </div>

                @endif


                @include('emails.partials.suivi')

            <p style="
                    margin-top: 30px;
                ">
                    {{ __('Cordialement,') }}
                    <br>

                    <strong>
                        {{ __('L\'équipe du Complexe Scolaire Bilingue E.M.G.E.') }}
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

                {{ __('Complexe Scolaire Bilingue E.M.G.E.') }}

            </div>

        </div>

    </div>

</body>

</html>