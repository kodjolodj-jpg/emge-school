<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="UTF-8">
    <title>@yield('title')</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: Arial, Helvetica, sans-serif; color: #1e293b;">
    <div style="max-width: 650px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.06);">
        <div style="background: #1d4ed8; color: white; padding: 30px;">
            <h1 style="margin: 0; font-size: 24px;">{{ __('Complexe Scolaire Bilingue EMGE') }}</h1>
            <p style="margin-top: 8px; margin-bottom: 0; opacity: 0.9;">{{ __('Discipline - Travail - Réussite') }}</p>
        </div>

        <div style="padding: 32px;">
            @yield('content')

            <p style="margin-top: 30px; line-height: 1.7;">
                {{ __('Cordialement,') }}<br>
                <strong>{{ __('L\'administration du Complexe Scolaire Bilingue EMGE') }}</strong>
            </p>
        </div>

        <div style="padding: 20px 32px; background: #f1f5f9; font-size: 13px; color: #64748b;">
            @yield('footer', 'Ce message a été envoyé automatiquement par le Complexe Scolaire Bilingue EMGE.')
        </div>
    </div>
</body>
</html>
