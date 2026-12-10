/** Logo choisi dans les Paramètres (PNG, JPG, WEBP ou SVG), sinon le logo officiel. */
export const DEFAULT_LOGO = "/images/logo-emge.svg";

export function logoUrl(settings = {}) {
    return settings.logo ? `/storage/${String(settings.logo).replace(/^\/?(storage\/)?/, "")}` : DEFAULT_LOGO;
}

/** Les réseaux sociaux n'acceptent pas le SVG en aperçu : on garde alors le PNG officiel. */
export function shareLogoUrl(settings = {}) {
    return settings.logo && !/\.svg$/i.test(settings.logo) ? logoUrl(settings) : "/images/logo-emge.png";
}
