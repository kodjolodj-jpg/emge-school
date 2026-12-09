import en from "../i18n/en.json";

/*
|--------------------------------------------------------------------------
| Langue du site public : français (adresses sans préfixe) ou anglais (/en)
|--------------------------------------------------------------------------
| Les textes sont écrits en français dans le code et servent de clés :
| t("Contactez-nous") renvoie la traduction de resources/js/i18n/en.json
| sur les pages /en, et le texte français partout ailleurs.
| La langue est lue dans l'adresse au chargement ; changer de langue
| recharge la page (voir app.jsx), donc les textes définis en dehors
| des composants sont eux aussi dans la bonne langue.
*/

const path = typeof window === "undefined" ? "/" : window.location.pathname;

export const locale = /^\/en(\/|$)/.test(path) ? "en" : "fr";
export const isEnglish = locale === "en";

/* Format des dates et nombres selon la langue */
export const dateLocale = isEnglish ? "en-GB" : "fr-FR";

const reported = new Set();

/**
 * Traduit un texte français. Les valeurs entre accolades sont remplacées :
 * t("Étape {n} sur {total}", { n: 2, total: 4 }).
 */
export function t(text, values) {
    let result = text;

    if (isEnglish) {
        if (Object.hasOwn(en, text)) {
            result = en[text];
        } else if (import.meta.env.DEV && !reported.has(text)) {
            reported.add(text);
            console.warn(`[i18n] Traduction manquante : ${text}`);
        }
    }

    if (values) {
        result = result.replace(/\{(\w+)\}/g, (match, key) => (key in values ? values[key] : match));
    }

    return result;
}

/* Chemins qui n'existent qu'en une seule version */
const UNPREFIXED = /^\/(admin|storage|images|build|fonts|favicon|apple-touch-icon)(\/|\.|$)/;

/**
 * Adresse d'une page du site dans la langue courante : lp("/contact")
 * donne "/en/contact" sur le site anglais.
 */
export function lp(href) {
    if (!isEnglish || typeof href !== "string" || !href.startsWith("/") || href.startsWith("//")) return href;
    if (/^\/en(\/|$|\?|#)/.test(href) || UNPREFIXED.test(href)) return href;

    return href === "/" ? "/en" : `/en${href}`;
}

/** Même page dans l'autre langue (pour le bouton FR / EN et les liens hreflang). */
export function alternateUrl(target, url = typeof window === "undefined" ? "/" : window.location.pathname + window.location.search) {
    const base = url.replace(/^\/en(?=\/|$|\?)/, "") || "/";
    const french = base.startsWith("/") ? base : `/${base}`;

    if (target === "fr") return french;

    return french === "/" ? "/en" : french.startsWith("/?") ? `/en${french.slice(1)}` : `/en${french}`;
}
