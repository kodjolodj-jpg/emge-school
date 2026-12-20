import { Head, usePage } from "@inertiajs/react";
import { alternateUrl, isEnglish, t } from "../lib/i18n";
import { shareLogoUrl } from "../lib/logo";

const PAGES = {
    Home: ["Accueil", "Découvrez l'école : cycles, admissions, actualités et vie de l'établissement."],
    Cycles: ["Nos cycles", "Maternelle, primaire et collège : le parcours scolaire proposé par l'école."],
    AdmissionMaternelle: ["Admission en maternelle", "Conditions d'admission, frais et documents pour la maternelle."],
    AdmissionPrimaire: ["Admission en primaire", "Conditions d'admission, frais et documents pour le primaire."],
    AdmissionCollege: ["Admission au collège", "Conditions d'admission, frais et documents pour le collège."],
    Actualites: ["Actualités", "Les dernières nouvelles de l'établissement."],
    Evenements: ["Événements", "Les prochains rendez-vous de l'école et les souvenirs des événements passés."],
    Medias: ["Médias", "Photos et souvenirs de la vie de l'établissement."],
    Visite: ["Planifier une visite", "Réservez une visite de l'établissement."],
    VisiteVirtuelle: ["Visite virtuelle", "Découvrez les espaces de l'école en photos, étape par étape."],
    Preinscription: ["Préinscription", "Préinscrivez votre enfant en ligne."],
    Confidentialite: ["Politique de confidentialité", "Comment l'école recueille, utilise et protège vos données personnelles et les documents de votre enfant."],
    Suivi: ["Suivre mon dossier", "Consultez l'avancement de votre préinscription et envoyez les pièces demandées."],
    Contact: ["Contact", "Contactez le secrétariat de l'école : adresse, téléphone et formulaire."],
};

/**
 * Titre, description et aperçu de partage (Open Graph) de chaque page
 * publique. À placer dans MainLayout.
 */
export default function PageMeta() {
    const { component, props } = usePage();
    const settings = props.settings ?? {};
    const school = settings.school_short_name || settings.school_name || t("École");

    let [title, description] = (PAGES[component] ?? [null, null]).map((text) => text && t(text));
    let image = null;

    if (component === "ActualiteShow" && props.actualite) {
        title = props.actualite.title;
        description = props.actualite.excerpt;
        image = props.actualite.image;
    } else if (component === "EvenementShow" && props.evenement) {
        title = props.evenement.title;
        description = props.evenement.excerpt;
        image = props.evenement.image;
    }

    if (!title) {
        return null;
    }

    const fullTitle = component === "Home" ? school : `${title} - ${school}`;
    const imageUrl = image
        ? image.startsWith("http") ? image : `/storage/${image.replace(/^\/?(storage\/)?/, "")}`
        : shareLogoUrl(settings);
    const absolute = (url) =>
        typeof window !== "undefined" && url && url.startsWith("/")
            ? window.location.origin + url
            : url;

    const pageUrl = typeof window !== "undefined" ? window.location.href.split("#")[0] : null;
    const origin = typeof window !== "undefined" ? window.location.origin : null;

    /* Données structurées (Google) pour la page d'accueil */
    const jsonLd =
        component === "Home"
            ? {
                  "@context": "https://schema.org",
                  "@type": "School",
                  name: settings.school_name || t("Complexe Scolaire Bilingue E.M.G.E."),
                  alternateName: settings.school_short_name || t("CSB E.M.G.E."),
                  slogan: t("Le choix de la différence"),
                  foundingDate: "2017",
                  url: typeof window !== "undefined" ? window.location.origin : undefined,
                  logo: absolute(imageUrl ?? "/images/logo-emge.png"),
                  telephone: settings.phone || undefined,
                  email: settings.email || undefined,
                  address: settings.address
                      ? {
                            "@type": "PostalAddress",
                            streetAddress: settings.address,
                            addressLocality: settings.city || t("Lomé"),
                            addressCountry: settings.country || "TG",
                        }
                      : undefined,
                  sameAs: [settings.facebook, settings.instagram, settings.youtube].filter(Boolean),
              }
            : null;

    return (
        <Head title={fullTitle}>
            {description && <meta name="description" content={description} />}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content={isEnglish ? "en_GB" : "fr_FR"} />
            <meta property="og:locale:alternate" content={isEnglish ? "fr_FR" : "en_GB"} />
            {origin && <link rel="alternate" hrefLang="fr" href={origin + alternateUrl("fr")} head-key="alt-fr" />}
            {origin && <link rel="alternate" hrefLang="en" href={origin + alternateUrl("en")} head-key="alt-en" />}
            {origin && <link rel="alternate" hrefLang="x-default" href={origin + alternateUrl("fr")} head-key="alt-default" />}
            <meta property="og:site_name" content={school} />
            <meta property="og:title" content={fullTitle} />
            {description && <meta property="og:description" content={description} />}
            {imageUrl && <meta property="og:image" content={absolute(imageUrl)} />}
            {pageUrl && <meta property="og:url" content={pageUrl} />}
            <meta name="twitter:card" content={image ? "summary_large_image" : "summary"} />
            <meta name="twitter:title" content={fullTitle} />
            {description && <meta name="twitter:description" content={description} />}
            {jsonLd && (
                <script type="application/ld+json" head-key="jsonld">
                    {JSON.stringify(jsonLd)}
                </script>
            )}
        </Head>
    );
}
