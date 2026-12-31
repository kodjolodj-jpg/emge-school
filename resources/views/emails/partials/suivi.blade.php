{{-- Numéro de dossier et lien vers la page de suivi --}}
@if($preinscription->reference)
    <div style="margin: 25px 0; padding: 20px; background: #f0fdf4; border-radius: 12px; border: 1px solid #bbf7d0;">
        <p style="margin: 0 0 6px; font-size: 13px; color: #166534;">{{ __('Votre numéro de dossier') }}</p>
        <p style="margin: 0; font-size: 22px; font-weight: bold; letter-spacing: 1px; color: #14532d;">
            {{ $preinscription->reference }}
        </p>
        <p style="margin: 14px 0 0; line-height: 1.6; color: #334155;">
            {{ __('Suivez à tout moment l\'avancement de votre dossier avec ce numéro de référence et le numéro de téléphone indiqué dans votre demande.') }}
        </p>
        <p style="margin: 16px 0 0;">
            <a href="{{ \App\Support\LocalizedRoute::url('/suivi?ref='.urlencode($preinscription->reference)) }}"
               style="display: inline-block; padding: 12px 22px; background: #1c54ce; color: #ffffff; text-decoration: none; border-radius: 999px; font-weight: bold;">
                {{ __('Suivre mon dossier') }}
            </a>
        </p>
    </div>
@endif
