import { usePage } from "@inertiajs/react";

import PageHero from "../Components/PageHero";
import { UPDATED_AT, privacySections } from "../data/confidentialite";
import { dateLocale, t } from "../lib/i18n";

/* Politique de confidentialité : le texte se modifie dans data/confidentialite.js. */
export default function Confidentialite() {
    const { settings = {} } = usePage().props;

    const sections = privacySections({
        name: settings.school_name || t("Complexe Scolaire Bilingue E.M.G.E."),
        address: [settings.address, settings.city, settings.country].filter(Boolean).join(", "),
        email: settings.email,
    });

    const updated = new Date(`${UPDATED_AT}T12:00:00`).toLocaleDateString(dateLocale, {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <div className="bg-white">
            <PageHero
                title={t("Politique de confidentialité")}
                description={t(
                    "Comment l'école recueille, utilise et protège vos données personnelles et les documents de votre enfant."
                )}
            />

            <section className="py-14 sm:py-20">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <p className="text-sm text-slate-500">{t("Dernière mise à jour : {v0}", { v0: updated })}</p>

                    <div className="mt-8 space-y-10">
                        {sections.map((section, index) => (
                            <article key={section.title}>
                                <h2 className="text-2xl text-blue-900">
                                    {index + 1}. {section.title}
                                </h2>
                                {section.intro?.map((text) => (
                                    <p key={text} className="mt-4 leading-7 text-slate-700">
                                        {text}
                                    </p>
                                ))}
                                {section.items && (
                                    <ul className="mt-4 list-disc space-y-2 pl-6 leading-7 text-slate-700 marker:text-blue-600">
                                        {section.items.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                )}
                                {section.paragraphs?.map((text) => (
                                    <p key={text} className="mt-4 leading-7 text-slate-700">
                                        {text}
                                    </p>
                                ))}
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
