import { Head, usePage } from "@inertiajs/react";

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
    Preinscription: ["Préinscription", "Préinscrivez votre enfant en ligne."],
    Contact: ["Contact", "Contactez le secrétariat de l'école : adresse, téléphone et formulaire."],
};

/**
 * Titre, description et aperçu de partage (Open Graph) de chaque page
 * publique. À placer dans MainLayout.
 */
export default function PageMeta() {
    const { component, props } = usePage();
    const settings = props.settings ?? {};
    const school = settings.school_short_name || settings.school_name || "École";

    let [title, description] = PAGES[component] ?? [null, null];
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
        : settings.logo
            ? `/storage/${String(settings.logo).replace(/^\/?(storage\/)?/, "")}`
            : null;
    const absolute = (url) =>
        typeof window !== "undefined" && url && url.startsWith("/")
            ? window.location.origin + url
            : url;

    return (
        <Head title={fullTitle}>
            {description && <meta name="description" content={description} />}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="fr_FR" />
            <meta property="og:site_name" content={school} />
            <meta property="og:title" content={fullTitle} />
            {description && <meta property="og:description" content={description} />}
            {imageUrl && <meta property="og:image" content={absolute(imageUrl)} />}
        </Head>
    );
}
