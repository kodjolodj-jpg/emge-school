<!DOCTYPE html>

<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="UTF-8">

    <meta
        name="viewport"
        content="width=device-width, initial-scale=1.0"
    >

    <title>
        {{ __('Réponse à votre message') }}
    </title>
</head>

<body
    style="
        margin: 0;
        padding: 0;
        background-color: #f8fafc;
        font-family: Arial, sans-serif;
        color: #334155;
    "
>

    <div
        style="
            max-width: 650px;
            margin: 40px auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid #e2e8f0;
        "
    >

        <div
            style="
                background: #2563eb;
                padding: 30px;
                color: white;
            "
        >

            <h1
                style="
                    margin: 0;
                    font-size: 24px;
                "
            >
                {{ __('Complexe Scolaire Bilingue E.M.G.E.') }}
            </h1>

        </div>

        <div
            style="
                padding: 30px;
            "
        >

            <p>
                {{ __('Bonjour') }}
                <strong>
                    {{ $contactMessage->name }}
                </strong>,
            </p>

            <p>
                {{ __('Nous faisons suite au message que vous avez envoyé au Complexe Scolaire Bilingue E.M.G.E.') }}
            </p>

            @if($contactMessage->subject)

                <p>
                    <strong>
                        {{ __('Sujet :') }}
                    </strong>

                    {{ $contactMessage->subject }}
                </p>

            @endif

            <div
                style="
                    margin: 25px 0;
                    padding: 20px;
                    background: #f8fafc;
                    border-left: 4px solid #2563eb;
                    border-radius: 6px;
                "
            >

                {!! nl2br(e($reply)) !!}

            </div>

            <p>
                {{ __('Si vous avez besoin d\'informations supplémentaires, n\'hésitez pas à nous contacter.') }}
            </p>

            <p>
                {{ __('Cordialement,') }}
            </p>

            <p>
                <strong>
                    {{ __('L\'équipe du Complexe Scolaire Bilingue E.M.G.E.') }}
                </strong>
            </p>

        </div>

    </div>

</body>

</html>