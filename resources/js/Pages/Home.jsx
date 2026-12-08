import {
    ArrowRight,
    Award,
    BookOpen,
    Calendar,
    GraduationCap,
    Plus,
    Users,
} from "lucide-react";

import { useState } from "react";
import { Link } from "@inertiajs/react";

import Hero from "../Components/Hero";
import FounderMessage from "../Components/FounderMessage";
import AboutSection from "../Components/AboutSection";
import NousTrouver from "../Components/NousTrouver";
import Reveal from "../Components/Reveal";

export default function Home({
    actualites = [],
}) {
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
            accent: "bg-blue-700",
            accentVar: "var(--color-blue-600)",
        },
        {
            icon: Users,
            title: "Accompagnement personnalisé",
            description:
                "Une attention particulière portée à chaque élève afin de favoriser son épanouissement, sa progression et sa réussite.",
            accent: "bg-sun-400",
            accentVar: "var(--color-sun-400)",
        },
        {
            icon: Award,
            title: "Une éducation complète",
            description:
                "Une approche qui associe apprentissages scolaires, développement personnel, discipline, activités et ouverture sur le monde.",
            accent: "bg-green-500",
            accentVar: "var(--color-green-500)",
        },
    ];

    const approach = [
        {
            icon: Award,
            title: "Enseignants qualifiés",
            description: "Une équipe pédagogique attentive et engagée dans la progression des élèves.",
        },
        {
            icon: BookOpen,
            title: "Apprentissages structurés",
            description: "Des programmes pensés pour construire des bases solides à chaque étape du parcours.",
        },
        {
            icon: Users,
            title: "Suivi personnalisé",
            description: "Une attention portée aux besoins, aux progrès et au développement de chaque élève.",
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
                        <p className="font-bold text-blue-950">
                            Maternelle
                        </p>

                        <p className="mt-1">
                            105 000 F CFA
                        </p>
                    </div>


                    <div>
                        <p className="font-bold text-blue-950">
                            Primaire
                        </p>

                        <p className="mt-1">
                            100 000 F CFA
                        </p>
                    </div>


                    <div>
                        <p className="font-bold text-blue-950">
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
                        <p className="font-bold text-blue-950">
                            Première tranche
                        </p>

                        <p className="mt-1 leading-relaxed">
                            À l'inscription :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-slate-800">
                                    Maternelle :
                                </span>{" "}
                                55 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
                                    Primaire :
                                </span>{" "}
                                50 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
                                    Collège :
                                </span>{" "}
                                70 000 F CFA
                            </p>
                        </div>
                    </div>


                    <div>
                        <p className="font-bold text-blue-950">
                            Deuxième tranche
                        </p>

                        <p className="mt-1">
                            Fin novembre :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-slate-800">
                                    Maternelle :
                                </span>{" "}
                                35 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
                                    Primaire :
                                </span>{" "}
                                35 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
                                    Collège :
                                </span>{" "}
                                40 000 F CFA
                            </p>
                        </div>
                    </div>


                    <div>
                        <p className="font-bold text-blue-950">
                            Troisième tranche
                        </p>

                        <p className="mt-1">
                            Fin mars :
                        </p>

                        <div className="mt-2 space-y-1 pl-4">
                            <p>
                                <span className="font-semibold text-slate-800">
                                    Maternelle :
                                </span>{" "}
                                15 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
                                    Primaire :
                                </span>{" "}
                                15 000 F CFA
                            </p>

                            <p>
                                <span className="font-semibold text-slate-800">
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
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
                            Maternelle
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi) sur une culotte/un pantalon violet ample. 
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                Pour les filles :
                            </span>{" "}
                            Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi) sur une jupe violet ample trois-quarts (jusqu'au-delà du genou).
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
                            Primaire
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une culotte/un pantalon bleu nuit ample.                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                Pour les filles :
                            </span>{" "}
                            Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et
                            un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une jupe bleu nuit ample trois-quarts (jusqu'au-delà du genou).
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
                            Collège
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                Pour les garçons :
                            </span>{" "}
                            Une chemise blanche manches courtes avec une cravate vert olive foncé imprimée du logo du complexe
                            sur un pantalon vert olive foncé (du lundi au mercredi). Un Lacoste beige de l’école sur le pantalon
                            vert olive foncé (du jeudi au vendredi et/ou samedi).
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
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
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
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
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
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
                        <p className="mb-2 text-base font-bold uppercase text-blue-950">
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
                        <span className="font-semibold text-slate-800">
                            Maternelle :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/maternelle" className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            Admission en Maternelle
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-slate-800">
                            Primaire :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/primaire" className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            Admission au Primaire
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-slate-800">
                            Collège :
                        </span>{" "}
                        Cliquez ici : <Link href="/admissions/college" className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            Admission au Collège
                        </Link>
                    </p>

                </div>
            ),
        },
    ];

    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="bg-white">
            <Hero actualites={actualites} />

            <FounderMessage />

            {/* =========================================================
                POURQUOI CHOISIR NOTRE ÉCOLE
            ========================================================== */}

            <section className="bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
                        <h2 className="text-4xl leading-tight text-blue-950 sm:text-5xl">
                            Pourquoi choisir notre école ?
                        </h2>
                        <p className="max-w-xl text-lg leading-relaxed text-slate-600 lg:justify-self-end">
                            Choisir le Complexe Scolaire Bilingue E.M.G.E., c'est offrir à son enfant
                            un environnement éducatif conçu pour favoriser l'apprentissage,
                            l'épanouissement et la réussite.
                        </p>
                    </Reveal>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        {reasons.map((reason, index) => {
                            const Icon = reason.icon;

                            return (
                                <Reveal key={reason.title} delay={index * 140} className="h-full">
                                <article
                                    style={{ "--accent": reason.accentVar }}
                                    className="card-lift group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-8"
                                >
                                    <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${reason.accent}`} />

                                    <div className="flex items-center justify-between">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-700 transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-blue-700 group-hover:text-white">
                                            <Icon size={26} />
                                        </span>
                                        <span className="font-display text-5xl font-semibold text-slate-100 transition-colors group-hover:text-blue-100">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h3 className="mt-8 text-xl font-bold text-blue-950">{reason.title}</h3>
                                    <p className="mt-3 leading-relaxed text-slate-600">{reason.description}</p>
                                </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =========================================================
                APPROCHE PÉDAGOGIQUE
            ========================================================== */}

            <section className="relative overflow-hidden bg-blue-950 py-24 text-white sm:py-32">
                <Wave position="top" color="fill-white" />
                <Wave position="bottom" color="fill-white" />
                <div aria-hidden="true" className="dot-grid absolute inset-0" />
                <div
                    aria-hidden="true"
                    className="absolute -right-32 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full border-[40px] border-green-500/15"
                />

                <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
                    <Reveal>
                        <h2 className="text-4xl leading-tight sm:text-5xl">
                            Une pédagogie tournée vers{" "}
                            <span className="italic text-sun-300">l'avenir</span>
                        </h2>

                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
                            Notre approche pédagogique vise à transmettre des connaissances solides tout en
                            développant l'autonomie, la curiosité, le sens des responsabilités et la confiance
                            en soi.
                        </p>

                        <ul className="mt-10 space-y-6">
                            {approach.map(({ icon: Icon, title, description }) => (
                                <li key={title} className="flex items-start gap-4">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sun-300 ring-1 ring-inset ring-white/15">
                                        <Icon size={20} />
                                    </span>
                                    <div>
                                        <h3 className="font-semibold text-white">{title}</h3>
                                        <p className="mt-1 text-sm leading-relaxed text-blue-200">{description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    <Reveal delay={150} from="right" className="grid grid-cols-2 gap-4">
                        <StatCard value="3" label="Cycles d'enseignement" className="bg-white text-blue-950" />
                        <StatCard value="FR · EN" label="Enseignement bilingue" className="bg-sun-400 text-blue-950" />
                        <StatCard value="100%" label="Engagement pédagogique" className="col-span-2 bg-green-500 text-white" />
                    </Reveal>
                </div>
            </section>

            {/* =========================================================
                À PROPOS
            ========================================================== */}

            <AboutSection />

            {/* =========================================================
                FAQ
            ========================================================== */}

            <section className="bg-paper py-16 sm:py-24">
                <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
                    <Reveal className="lg:sticky lg:top-32 lg:self-start">
                        <h2 className="text-4xl leading-tight text-blue-950 sm:text-5xl">
                            Vous avez une question ?
                        </h2>
                        <p className="mt-5 text-lg leading-relaxed text-slate-600">
                            Retrouvez les réponses aux questions fréquemment posées par les familles.
                        </p>
                        <Link
                            href="/contact"
                            className="group mt-8 inline-flex items-center gap-2 font-semibold text-blue-700"
                        >
                            Poser une autre question
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                    </Reveal>

                    <div className="divide-y divide-slate-200 border-y border-slate-200">
                        {faqItems.map((item, index) => {
                            const isOpen = openFaq === index;
                            const panelId = `faq-${index}`;

                            return (
                                <div key={item.question}>
                                    <h3>
                                        <button
                                            type="button"
                                            onClick={() => setOpenFaq(isOpen ? null : index)}
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            className="flex w-full items-center justify-between gap-6 py-6 text-left"
                                        >
                                            <span
                                                className={`text-lg font-semibold transition-colors ${
                                                    isOpen ? "text-blue-700" : "text-blue-950"
                                                }`}
                                            >
                                                {item.question}
                                            </span>
                                            <span
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                                                    isOpen ? "rotate-45 bg-blue-700 text-white" : "bg-white text-blue-700 ring-1 ring-inset ring-slate-200"
                                                }`}
                                            >
                                                <Plus size={18} />
                                            </span>
                                        </button>
                                    </h3>

                                    <div
                                        id={panelId}
                                        role="region"
                                        className={`grid transition-all duration-300 ${
                                            isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="pb-7 pr-12 leading-relaxed text-slate-600">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <NousTrouver />

            {/* =========================================================
                CTA FINAL
            ========================================================== */}

            <section className="bg-white pb-16 sm:pb-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal from="zoom" className="relative overflow-hidden rounded-[2rem] bg-blue-700 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
                    <div aria-hidden="true" className="dot-grid absolute inset-0" />
                    <div aria-hidden="true" className="brand-stripe absolute inset-x-0 bottom-0 h-2" />
                    <div
                        aria-hidden="true"
                        className="absolute -left-20 -top-20 h-64 w-64 rounded-full border-[32px] border-white/10"
                    />

                    <div className="relative mx-auto max-w-3xl">
                        <h2 className="text-4xl leading-tight sm:text-5xl">
                            Préparons ensemble l'avenir de votre enfant
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
                            Découvrez notre établissement, échangez avec notre équipe et commencez dès
                            maintenant les démarches d'admission.
                        </p>

                        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/preinscription"
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun-400 px-7 py-4 font-semibold text-blue-950 transition-all hover:-translate-y-0.5 hover:bg-sun-300"
                            >
                                Se préinscrire
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/visite"
                                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold text-white ring-1 ring-inset ring-white/40 transition-colors hover:bg-white/10"
                            >
                                <Calendar size={18} />
                                Planifier une visite
                            </Link>
                        </div>
                    </div>
                </Reveal>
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

function StatCard({ value, label, className = "" }) {
    return (
        <div className={`rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1.5 hover:rotate-[-1deg] sm:p-8 ${className}`}>
            <p className="whitespace-nowrap font-display text-3xl font-semibold sm:text-5xl">{value}</p>
            <p className="mt-3 text-sm font-medium leading-snug opacity-80">{label}</p>
        </div>
    );
}

/* Bord arrondi entre une section claire et une section sombre */
function Wave({ position, color }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className={`absolute inset-x-0 z-10 h-10 w-full sm:h-16 ${color} ${
                position === "top" ? "top-0" : "bottom-0 rotate-180"
            }`}
        >
            <path d="M0 0h1440v20C1200 64 960 64 720 42S240 0 0 34V0z" />
        </svg>
    );
}
