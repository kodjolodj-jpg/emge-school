import { useState } from "react";
import { ChevronDown, Heart, Lightbulb, Target, Users } from "lucide-react";

import Reveal from "./Reveal";
import { t } from "../lib/i18n";

export default function AboutSection() {
    const [storyOpen, setStoryOpen] = useState(false);
    const values = [
        {
            icon: Target,
            title: t("Excellence Académique"),
            description:
                t("Nous visons l'excellence dans tous les domaines de l'enseignement"),
            color: 'bg-blue-800',
        },
        {
            icon: Heart,
            title: t("Bienveillance"),
            description:
                t("Un environnement d'apprentissage chaleureux et respectueux"),
            color: 'bg-blue-400',
        },
        {
            icon: Lightbulb,
            title: t("Innovation"),
            description:
                t("Des méthodes pédagogiques modernes et innovantes"),
            color: 'bg-blue-500',
        },
        {
            icon: Users,
            title: t("Communauté"),
            description:
                t("Une communauté éducative unie et engagée"),
            color: 'bg-blue-500',
        },
    ];

    const stats = [
        { value: '2017', label: t("Année de fondation") },
        { value: '500+', label: t("Élèves") },
        { value: '100%', label: t("Taux de réussite") },
    ];

    const accents = ['bg-blue-700', 'bg-sun-400 text-blue-950', 'bg-green-500', 'bg-blue-950'];
    const accentVars = ['var(--color-blue-600)', 'var(--color-sun-400)', 'var(--color-green-500)', 'var(--color-blue-950)'];

    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Notre histoire */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">

                    <Reveal>
                        <h2 className="text-4xl leading-tight text-blue-900 sm:text-5xl">
                            {t("Notre histoire")}
                        </h2>

                        <p className="mt-4 text-lg text-slate-500">
                            {t(
                                "Découvrez notre histoire, nos valeurs et l'équipe qui fait la différence."
                            )}
                        </p>

                        <div className="mt-10 space-y-5 leading-relaxed text-slate-600 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-blue-700">
<p>
    {t("Fondé à Lomé en 2017, le")}{" "}<strong className="font-semibold text-blue-900">{t("Complexe Scolaire Bilingue (CSB) E.M.G.E.")}</strong>{" "}{t(
        "sis au quartier Vakpossito, émane de la vision d'une Traductrice professionnelle assermentée, passionnée par les langues et l'éducation. Forte de son expérience et consciente des défis auxquels sont confrontés les parents dans leur quête d'un établissement scolaire de qualité, elle a créé cette école qui allie excellence académique et épanouissement personnel en offrant un cadre d'apprentissage stimulant, sécurisé et adapté aux besoins de chaque enfant."
    )}
</p>

                            <div
                                id="histoire-suite"
                                className={`grid transition-all duration-500 ease-out ${
                                    storyOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                                }`}
                            >
                                <div className="space-y-5 overflow-hidden">

                        <p>
                            <strong className="font-semibold text-blue-900">{t("CSB E.M.G.E.")}</strong>{" "}{t(
                                "est une institution privée, indépendante, à but non lucratif dédiée à l’éducation préscolaire, primaire et secondaire. Doté d’une bibliothèque moderne richement équipée,"
                            )}{" "}
                            <strong className="font-semibold text-blue-900">{t("CSB E.M.G.E.")}</strong>{" "}{t(
                                "met également un accent particulier sur la maîtrise du français et de l'anglais, afin de former de véritables citoyens bilingues, capables d'évoluer avec aisance dans un monde de plus en plus ouvert et interconnecté."
                            )}
                        </p>

                        <p>
                            {t(
                                "Grâce à l'approche pédagogique active, l'enfant devient le principal acteur de son apprentissage. Les leçons en classe sont enrichies par des activités extracurriculaires, des supports vidéo et des jeux éducatifs suscitant le développement personnel holistique chez l'enfant."
                            )}
                        </p>

                        <p>
                            {t(
                                "CSB E.M.G.E. travaille avec tous les acteurs intéressés pour la réalisation de sa mission éducative. Tous les enfants bénéficient des mêmes droits et des mêmes privilèges sans discrimination aucune."
                            )}
                        </p>
                        </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setStoryOpen((v) => !v)}
                            aria-expanded={storyOpen}
                            aria-controls="histoire-suite"
                            className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50"
                        >
                            {storyOpen ? t("Réduire l'histoire") : t("Lire toute l'histoire")}
                            <ChevronDown size={18} className={`transition-transform duration-300 ${storyOpen ? "rotate-180" : ""}`} />
                        </button>
                    </Reveal>

                    {/* Chiffres clés */}
                    <Reveal delay={120} className="grid content-start gap-4 sm:grid-cols-3 lg:grid-cols-1">
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`flex items-baseline justify-between gap-4 rounded-3xl p-7 ${
                                    i === 0 ? 'bg-blue-700 text-white' : i === 1 ? 'bg-paper text-blue-900' : 'bg-green-50 text-green-800'
                                }`}
                            >
                                <p className="font-display text-5xl font-semibold">{stat.value}</p>
                                <p className="text-right text-sm font-medium opacity-80">{stat.label}</p>
                            </div>
                        ))}
                    </Reveal>
                </div>

                {/* Nos valeurs */}
                <div className="mt-24">
                    <Reveal>
                        <h2 className="text-center text-4xl text-blue-900 sm:text-5xl">{t("Nos valeurs")}</h2>
                    </Reveal>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, i) => {
                            const Icon = value.icon;

                            return (
                                <Reveal key={value.title} delay={i * 110} from="zoom" className="h-full">
                                <article
                                    style={{ "--accent": accentVars[i % accentVars.length] }}
                                    className="card-lift group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7"
                                >
                                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${accents[i % accents.length]}`}>
                                        <Icon size={22} />
                                    </span>

                                    <h3 className="mt-6 text-lg font-bold text-blue-900">
                                        {value.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                        {value.description}
                                    </p>
                                </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}