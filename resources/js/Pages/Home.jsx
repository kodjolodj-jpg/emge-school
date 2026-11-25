import {
    Award,
    BookOpen,
    Users,
    GraduationCap,
    ChevronDown,
} from "lucide-react";

import { useState } from "react";
import { Link } from "@inertiajs/react";

import Hero from "../Components/Hero";
import FounderMessage from "../Components/FounderMessage";
import AboutSection from "../Components/AboutSection";

import { useScrollAnimation } from "../Hooks/useScrollAnimation";

export default function Home({
    actualites = [],
}) {
    const section1 = useScrollAnimation();
    const section2 = useScrollAnimation();
    const section3 = useScrollAnimation();
    const logoSection = useScrollAnimation();

    /*
    |--------------------------------------------------------------------------
    | Pourquoi choisir notre école
    |--------------------------------------------------------------------------
    */

    const reasons = [
        {
            icon: GraduationCap,
            title: "Excellence académique",
            description:
                "Une formation solide et un accompagnement pédagogique permettant à chaque élève de développer pleinement son potentiel.",
        },
        {
            icon: Users,
            title: "Accompagnement personnalisé",
            description:
                "Une attention particulière portée à chaque élève afin de favoriser son épanouissement, sa progression et sa réussite.",
        },
        {
            icon: Award,
            title: "Une éducation complète",
            description:
                "Une approche qui associe apprentissages scolaires, développement personnel, discipline, activités et ouverture sur le monde.",
        },
    ];


    /*
    |--------------------------------------------------------------------------
    | FAQ
    |--------------------------------------------------------------------------
    */

    const faqItems = [
        {
            question: "Que veut dire E.M.G.E ?",

            answer: (
                <div className="space-y-3">
                    <p>
                        E.M.G.E se veut tout simplement authentique.
                    </p>
                </div>
            ),
        },

        {
            question: "Avez-vous un bus scolaire ?",

            answer: (
                <div className="space-y-3">
                    <p>
                        Non, nous ne disposons pas encore d'un bus scolaire.
                    </p>
                </div>
            ),
        },

        {
            question:
                "Les frais de scolarité au CSB E.M.G.E. s'élèvent à combien ?",

            answer: (
                <div className="space-y-4">

                    <div>
                        <p className="font-bold text-gray-900">
                            Maternelle
                        </p>

                        <p className="mt-1">
                            105 000 F CFA
                        </p>
                    </div>


                    <div>
                        <p className="font-bold text-gray-900">
                            Primaire
                        </p>

                        <p className="mt-1">
                            100 000 F CFA
                        </p>
                    </div>


                    <div>
                        <p className="font-bold text-gray-900">
                            Collège
                        </p>

                        <p className="mt-1">
                            130 000 F CFA
                        </p>
                    </div>

                </div>
            ),
        },

        {
            question:
                "Quelles sont les échéances de paiement ?",

            answer: (
                <div className="space-y-5">

                    <div>
                        <p className="font-bold text-gray-900">
                            Première tranche
                        </p>

                        <p className="mt-1 leading-relaxed">
                            À l'inscription :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-gray-800">
                                    Maternelle :
                                </span>{" "}
                                55 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Primaire :
                                </span>{" "}
                                50 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Collège :
                                </span>{" "}
                                70 000 F CFA
                            </p>
                        </div>
                    </div>


                    <div>
                        <p className="font-bold text-gray-900">
                            Deuxième tranche
                        </p>

                        <p className="mt-1">
                            Fin novembre :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-gray-800">
                                    Maternelle :
                                </span>{" "}
                                35 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Primaire :
                                </span>{" "}
                                35 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Collège :
                                </span>{" "}
                                40 000 F CFA
                            </p>
                        </div>
                    </div>


                    <div>
                        <p className="font-bold text-gray-900">
                            Troisième tranche
                        </p>

                        <p className="mt-1">
                            Fin mars :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-gray-800">
                                    Maternelle :
                                </span>{" "}
                                15 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Primaire :
                                </span>{" "}
                                15 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-gray-800">
                                    Collège :
                                </span>{" "}
                                20 000 F CFA
                            </p>
                        </div>
                    </div>

                </div>
            ),
        },

        {
            question:
                "Vous travaillez avec quel programme étant donné que vous êtes bilingue ?",

            answer: (
                <div className="space-y-3">

                    <p className="leading-relaxed">
                        Nous travaillons avec le programme togolais
                        et nous avons ajouté l'anglais.
                    </p>

                </div>
            ),
        },

        {
            question:
                "Quelle tenue scolaire portent les élèves du CSB E.M.G.E. ?",

            answer: (
                <div className="space-y-6">

                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Maternelle
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi) sur une culotte/un pantalon violet ample. 
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les filles :
                            </span>{" "}
                            Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi) sur une jupe violet ample trois-quarts (jusqu'au-delà du genou).
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Primaire
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une culotte/un pantalon bleu nuit ample.                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les filles :
                            </span>{" "}
                            Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une jupe bleu nuit ample trois-quarts (jusqu'au-delà du genou).
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Collège
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise blanche manches courtes avec une cravate vert olive foncé imprimée du logo du complexe
                            sur un pantalon vert olive foncé (du lundi au mercredi). Un Lacoste beige de l’école sur le pantalon
                            vert olive foncé (du jeudi au vendredi et/ou samedi).
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-gray-800">
                                Pour les filles :
                            </span>{" "}
                            Une chemise blanche manches courtes avec une cravate vert olive foncé imprimée du logo du complexe sur
                            une jupe vert olive foncé (du lundi au mercredi). Un Lacoste beige de l’école sur la jupe vert olive
                            foncé ample trois-quarts jusqu'au genou (du jeudi au vendredi et/ou samedi).
                        </p>
                    </div>

                </div>
            ),
        },

        {
            question:
                "Quels sont vos horaires ?",

            answer: (
                <div className="space-y-3">

                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Maternelle
                        </p>

                        <p className="leading-relaxed">
                            Lundi à jeudi : 8h à 14h
                        </p>
                        <p className="leading-relaxed">
                            Vendredi : 8h à 11h30
                        </p>
                    </div>

                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Primaire
                        </p>

                        <p className="leading-relaxed">
                            Lundi à jeudi : 7h30 à 14h
                        </p>
                        <p className="leading-relaxed">
                            Vendredi : 7h30 à 13h00
                        </p>
                    </div>

                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-gray-900">
                            Collège
                        </p>

                        <p className="leading-relaxed">
                            Lundi à vendredi : 7h00 à 14h30
                        </p>
                        <p className="leading-relaxed">
                            Les mardis et vendredis après-midi : sport
                        </p>
                    </div>
                </div>
            ),
        },

        {
            question:
                "Quelles sont les pièces à fournir pour l’inscription ?",

            answer: (
                <div className="space-y-3">

                    <p className="leading-relaxed">
                        <span className="font-semibold text-gray-800">
                            Maternelle :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/maternelle" className="font-semibold text-blue-600 underline transition hover:text-blue-800">
                            Admission en Maternelle
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-gray-800">
                            Primaire :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/primaire" className="font-semibold text-blue-600 underline transition hover:text-blue-800">
                            Admission au Primaire
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-gray-800">
                            Collège :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/college" className="font-semibold text-blue-600 underline transition hover:text-blue-800">
                            Admission au Collège
                        </Link>
                    </p>

                </div>
            ),
        },
    ];

    const [openFaq, setOpenFaq] =
        useState(null);


    return (
        <div className="bg-white">

            {/* =========================================================
                HERO DYNAMIQUE
            ========================================================== */}

            <Hero
                actualites={actualites}
            />

            {/* =========================================================
                LOGO
                ========================================================== */}

            <section className="bg-white py-4 sm:py-6">
                <div
                    ref={logoSection.ref}
                    className={`
            mx-auto flex max-w-7xl justify-center px-4 sm:px-6 lg:px-8
            transition-all duration-1000 ease-out
            ${logoSection.isVisible
                            ? "translate-y-0 scale-100 opacity-100"
                            : "translate-y-10 scale-90 opacity-0"
                        }
        `}
                >
                    <img
                        src="/images/Design.png"
                        alt="Logo du Complexe Scolaire Bilingue E.M.G.E."
                        className="
                h-auto
                w-64
                object-contain
                drop-shadow-xl
                sm:w-80
                lg:w-96
                transition-transform
                duration-700
                hover:scale-105
            "
                    />
                </div>
            </section>


            {/* =========================================================
                MOT DE LA FONDATRICE
            ========================================================== */}

            <FounderMessage />


            {/* =========================================================
                POURQUOI CHOISIR NOTRE ÉCOLE
            ========================================================== */}

            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div
                        ref={section1.ref}
                        className={`mb-14 text-center transition-all duration-1000 ${section1.isVisible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-10 opacity-0"
                            }`}
                    >

                        <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                            Notre engagement
                        </span>

                        <h2 className="mb-5 text-4xl font-bold text-gray-900 sm:text-5xl">
                            Pourquoi choisir
                            notre école ?
                        </h2>

                        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600">

                            Choisir le
                            Complexe Scolaire
                            Bilingue E.M.G.E. ,
                            c'est offrir à son
                            enfant un
                            environnement
                            éducatif conçu
                            pour favoriser
                            l'apprentissage,
                            l'épanouissement
                            et la réussite.

                        </p>

                    </div>


                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                        {reasons.map(
                            (
                                reason,
                                index
                            ) => {
                                const Icon =
                                    reason.icon;

                                return (
                                    <div
                                        key={
                                            reason.title
                                        }
                                        className={`group rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-700 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl ${section1.isVisible
                                            ? "translate-y-0 opacity-100"
                                            : "translate-y-10 opacity-0"
                                            }`}
                                        style={{
                                            transitionDelay: `${index * 120}ms`,
                                        }}
                                    >

                                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 transition-transform group-hover:scale-110">

                                            <Icon
                                                className="text-white"
                                                size={
                                                    30
                                                }
                                            />

                                        </div>

                                        <h3 className="mb-4 text-2xl font-bold text-gray-900">

                                            {
                                                reason.title
                                            }

                                        </h3>

                                        <p className="leading-relaxed text-gray-600">

                                            {
                                                reason.description
                                            }

                                        </p>

                                    </div>
                                );
                            }
                        )}

                    </div>

                </div>

            </section>


            {/* =========================================================
                APPROCHE PÉDAGOGIQUE
            ========================================================== */}

            <section className="bg-gray-50 py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div
                        ref={section2.ref}
                        className={`grid grid-cols-1 items-center gap-14 transition-all duration-1000 lg:grid-cols-2 ${section2.isVisible
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-10 opacity-0"
                            }`}
                    >

                        {/* TEXTE */}
                        <div>

                            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                                Notre approche
                            </span>

                            <h2 className="mb-6 text-4xl font-bold text-gray-900">
                                Une pédagogie
                                tournée vers
                                l'avenir
                            </h2>

                            <p className="mb-8 text-lg leading-relaxed text-gray-600">

                                Notre approche
                                pédagogique vise
                                à transmettre des
                                connaissances
                                solides tout en
                                développant
                                l'autonomie, la
                                curiosité, le
                                sens des
                                responsabilités
                                et la confiance
                                en soi.

                            </p>


                            <div className="space-y-5">

                                <Feature
                                    icon={
                                        Award
                                    }
                                    title="Enseignants qualifiés"
                                    description="Une équipe pédagogique attentive et engagée dans la progression des élèves."
                                />

                                <Feature
                                    icon={
                                        BookOpen
                                    }
                                    title="Apprentissages structurés"
                                    description="Des programmes pensés pour construire des bases solides à chaque étape du parcours."
                                />

                                <Feature
                                    icon={
                                        Users
                                    }
                                    title="Suivi personnalisé"
                                    description="Une attention portée aux besoins, aux progrès et au développement de chaque élève."
                                />

                            </div>

                        </div>


                        {/* STATISTIQUES */}
                        <div className="grid gap-5">

                            <StatCard
                                value="3"
                                label="Cycles d'enseignement"
                            />

                            <StatCard
                                value="FR / EN"
                                label="Enseignement bilingue"

                            />

                            <StatCard
                                value="100%"
                                label="Engagement pédagogique"
                            />

                        </div>

                    </div>

                </div>

            </section>


            {/* =========================================================
                À PROPOS
            ========================================================== */}

            <div
                ref={section3.ref}
                className={`transition-all duration-1000 ${section3.isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                    }`}
            >
                <AboutSection />
            </div>


            {/* =========================================================
                FAQ
            ========================================================== */}

            <section className="bg-gray-50 py-20">

                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                            Questions fréquentes
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Vous avez une
                            question ?
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            Retrouvez les
                            réponses aux
                            questions
                            fréquemment posées
                            par les familles.
                        </p>

                    </div>


                    <div className="space-y-4">

                        {faqItems.map(
                            (
                                item,
                                index
                            ) => {
                                const isOpen =
                                    openFaq ===
                                    index;

                                return (
                                    <div
                                        key={
                                            index
                                        }
                                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                                    >

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenFaq(
                                                    isOpen
                                                        ? null
                                                        : index
                                                )
                                            }
                                            className="flex w-full items-center justify-between gap-4 p-5 text-left"
                                        >

                                            <span className="font-semibold text-gray-900">

                                                {
                                                    item.question
                                                }

                                            </span>

                                            <ChevronDown
                                                size={
                                                    20
                                                }
                                                className={`shrink-0 text-blue-600 transition-transform duration-300 ${isOpen
                                                    ? "rotate-180"
                                                    : ""
                                                    }`}
                                            />

                                        </button>


                                        <div
                                            className={`grid transition-all duration-300 ${isOpen
                                                ? "grid-rows-[1fr]"
                                                : "grid-rows-[0fr]"
                                                }`}
                                        >
                                            <div className="overflow-hidden">

                                                <div className="border-t border-gray-100 bg-gray-50/50 px-5 pb-6 pt-5 text-sm leading-relaxed text-gray-600 sm:px-6 sm:text-base">

                                                    {item.answer}

                                                </div>
                                            </div>

                                        </div>

                                    </div>
                                );
                            }
                        )}

                    </div>

                </div>

            </section>


            {/* =========================================================
                CTA FINAL
            ========================================================== */}

            <section className="relative overflow-hidden bg-linear-to-r from-blue-800 via-blue-700 to-indigo-700 py-20 text-white">

                <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-indigo-300/20 blur-3xl" />


                <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">

                    <GraduationCap
                        className="mx-auto mb-6"
                        size={50}
                    />

                    <h2 className="mb-5 text-3xl font-bold sm:text-4xl">

                        Préparons ensemble
                        l'avenir de votre
                        enfant

                    </h2>

                    <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-blue-100">

                        Découvrez notre
                        établissement,
                        échangez avec notre
                        équipe et commencez
                        dès maintenant les
                        démarches
                        d'admission.

                    </p>


                    <div className="flex flex-col justify-center gap-4 sm:flex-row">

                        <Link
                            href="/visite"
                            className="rounded-xl bg-white px-7 py-3 font-bold text-blue-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-50"
                        >
                            Planifier une
                            visite
                        </Link>

                        <Link
                            href="/preinscription"
                            className="rounded-xl border-2 border-white px-7 py-3 font-bold text-white transition-all hover:bg-white/10"
                        >
                            Se préinscrire
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| Petits composants
|--------------------------------------------------------------------------
*/

function Feature({
    icon: Icon,
    title,
    description,
}) {
    return (
        <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">

                <Icon
                    className="text-blue-600"
                    size={23}
                />

            </div>

            <div>

                <h3 className="mb-1 font-bold text-gray-900">
                    {title}
                </h3>

                <p className="text-sm leading-relaxed text-gray-600">
                    {description}
                </p>

            </div>

        </div>
    );
}


function StatCard({
    value,
    label,
    offset = false,
}) {
    return (
        <div
            className={`rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-2 hover:shadow-lg ${offset
                ? "mt-8"
                : ""
                }`}
        >

            <p className="mb-2 text-3xl font-extrabold text-blue-700 sm:text-4xl">
                {value}
            </p>

            <p className="text-sm font-medium leading-relaxed text-gray-600">
                {label}
            </p>

        </div>
    );
}