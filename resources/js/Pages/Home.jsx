import {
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
import ContactSection from "../Components/ContactSection";
import EventSlider from "../Components/EventSlider";
import Reveal from "../Components/Reveal";
import { CYCLE_KEYS, formatAmount, scolarite, useTarifs } from "../lib/tarifs";
import { t, lp } from "../lib/i18n";

export default function Home({
    actualites = [],
    evenements = [],
    evenementsAVenir = false,
}) {
    /*
    |--------------------------------------------------------------------------
    | Pourquoi choisir notre école
    |--------------------------------------------------------------------------
    */

    const reasons = [
        {
            icon: GraduationCap,
            title: t("Excellence académique"),
            description:
                t(
                    "Une formation solide et un accompagnement pédagogique permettant à chaque élève de développer pleinement son potentiel."
                ),
            accent: "bg-blue-700",
            accentVar: "var(--color-blue-600)",
            iconClass: "bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
        },
        {
            icon: Users,
            title: t("Accompagnement personnalisé"),
            description:
                t(
                    "Une attention particulière portée à chaque élève afin de favoriser son épanouissement, sa progression et sa réussite."
                ),
            accent: "bg-sun-400",
            accentVar: "var(--color-sun-400)",
            iconClass: "bg-sun-100 text-sun-600 group-hover:bg-sun-400 group-hover:text-blue-950",
        },
        {
            icon: Award,
            title: t("Une éducation complète"),
            description:
                t(
                    "Une approche qui associe apprentissages scolaires, développement personnel, discipline, activités et ouverture sur le monde."
                ),
            accent: "bg-green-500",
            accentVar: "var(--color-green-500)",
            iconClass: "bg-green-50 text-green-600 group-hover:bg-green-500 group-hover:text-white",
        },
    ];

    const approach = [
        {
            icon: Award,
            title: t("Enseignants qualifiés"),
            description: t(
                "Une équipe pédagogique attentive et engagée dans la progression des élèves."
            ),
        },
        {
            icon: BookOpen,
            title: t("Apprentissages structurés"),
            description: t(
                "Des programmes pensés pour construire des bases solides à chaque étape du parcours."
            ),
        },
        {
            icon: Users,
            title: t("Suivi personnalisé"),
            description: t(
                "Une attention portée aux besoins, aux progrès et au développement de chaque élève."
            ),
        },
    ];

    /*
    |--------------------------------------------------------------------------
    | FAQ
    |--------------------------------------------------------------------------
    */

    /* Montants et horaires publiés dans Admin > Tarifs */
    const tarifs = useTarifs();

    const faqItems = [
        {
            question: t("Que veut dire E.M.G.E ?"),

            answer: (
                <div className="space-y-3">
                    <p>
                        {t("E.M.G.E., une identité familiale, une vision éducative, un avenir à construire.")}
                    </p>
                </div>
            ),
        },

        {
            question: t("Avez-vous un bus scolaire ?"),

            answer: (
                <div className="space-y-3">
                    <p>
                        {t("Non, nous ne disposons pas encore d'un bus scolaire.")}
                    </p>
                </div>
            ),
        },

        {
            question:
                t("Les frais de scolarité au CSB E.M.G.E. s'élèvent à combien ?"),

            answer: <FaqScolarite cycles={tarifs.cycles} />,
        },

        {
            question:
                t("Quelles sont les échéances de paiement ?"),

            answer: <FaqEcheances cycles={tarifs.cycles} />,
        },

        {
            question:
                t("Vous travaillez avec quel programme étant donné que vous êtes bilingue ?"),

            answer: (
                <div className="space-y-3">

                    <p className="leading-relaxed">
                        {t(
                            "Nous travaillons avec le programme togolais et nous avons ajouté l'anglais."
                        )}
                    </p>

                </div>
            ),
        },

        {
            question:
                t("Quelle tenue scolaire portent les élèves du CSB E.M.G.E. ?"),

            answer: (
                <div className="space-y-6">

                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-blue-900">
                            {t("Maternelle")}
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les garçons :")}
                            </span>{" "}
                            {t(
                                "Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et un Lacoste beige imprimé (du jeudi au  vendredi) sur une culotte/un pantalon violet ample."
                            )}
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les filles :")}
                            </span>{" "}
                            {t(
                                "Une chemise carreau et violet manches courtes avec le logo du complexe (de lundi au mercredi) et un Lacoste beige imprimé (du jeudi au  vendredi) sur une jupe violet ample trois-quarts (jusqu'au-delà du genou)."
                            )}
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-blue-900">
                            {t("Primaire")}
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les garçons :")}
                            </span>{" "}
                            {t(
                                "Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une culotte/un pantalon bleu nuit ample."
                            )}{" "}</p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les filles :")}
                            </span>{" "}
                            {t(
                                "Une chemise bleu ciel manches courtes avec le logo du complexe (de lundi au mercredi) et un Lacoste beige imprimé (du jeudi au  vendredi et/ou samedi) sur une jupe bleu nuit ample trois-quarts (jusqu'au-delà du genou)."
                            )}
                        </p>
                    </div>


                    <div>
                        <p className="mb-2 text-base font-bold uppercase text-blue-900">
                            {t("Collège")}
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les garçons :")}
                            </span>{" "}
                            {t(
                                "Une chemise blanche manches courtes avec une cravate vert olive foncé imprimée du logo du complexe sur un pantalon vert olive foncé (du lundi au mercredi). Un Lacoste beige de l’école sur le pantalon vert olive foncé (du jeudi au vendredi et/ou samedi)."
                            )}
                        </p>

                        <p className="leading-relaxed">
                            <span className="font-semibold text-slate-800">
                                {t("Pour les filles :")}
                            </span>{" "}
                            {t(
                                "Une chemise blanche manches courtes avec une cravate vert olive foncé imprimée du logo du complexe sur une jupe vert olive foncé (du lundi au mercredi). Un Lacoste beige de l’école sur la jupe vert olive foncé ample trois-quarts jusqu'au genou (du jeudi au vendredi et/ou samedi)."
                            )}
                        </p>
                    </div>

                </div>
            ),
        },

        {
            question:
                t("Quels sont vos horaires ?"),

            answer: <FaqHoraires cycles={tarifs.cycles} />,
        },

        {
            question:
                t("Quelles sont les pièces à fournir pour l’inscription ?"),

            answer: (
                <div className="space-y-3">

                    <p className="leading-relaxed">
                        <span className="font-semibold text-slate-800">
                            {t("Maternelle :")}
                        </span>{" "}
                        {t("Cliquez ici :")}{" "}<Link href={lp("/admissions/maternelle")} className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            {t("Admission en Maternelle")}
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-slate-800">
                            {t("Primaire :")}
                        </span>{" "}
                        {t("Cliquez ici :")}{" "}<Link href={lp("/admissions/primaire")} className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            {t("Admission au Primaire")}
                        </Link>
                    </p>

                    <p className="leading-relaxed">
                        <span className="font-semibold text-slate-800">
                            {t("Collège :")}
                        </span>{" "}
                        {t("Cliquez ici :")}{" "}<Link href={lp("/admissions/college")} className="font-semibold text-blue-700 underline decoration-sun-400 decoration-2 underline-offset-4 transition hover:text-blue-900">
                            {t("Admission au Collège")}
                        </Link>
                    </p>

                </div>
            ),
        },
    ];

    const [openFaq, setOpenFaq] = useState(0);

    return (
        <div className="bg-white">
            <Hero actualites={actualites} evenements={evenementsAVenir ? evenements.slice(0, 3) : []} />

            <FounderMessage />

            {/* =========================================================
                POURQUOI CHOISIR NOTRE ÉCOLE
            ========================================================== */}

            <section className="bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <Reveal className="grid gap-6 lg:grid-cols-2 lg:items-end">
                        <h2 className="text-4xl leading-tight text-blue-900 sm:text-5xl">
                            {t("Pourquoi choisir notre école ?")}
                        </h2>
                        <p className="max-w-xl text-lg leading-relaxed text-slate-600 lg:justify-self-end">
                            {t(
                                "Choisir le Complexe Scolaire Bilingue E.M.G.E., c'est donner à votre enfant accès à un environnement éducatif conçu pour favoriser l'apprentissage, l'épanouissement et la réussite scolaire."
                            )}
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
                                        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 ${reason.iconClass}`}>
                                            <Icon size={26} />
                                        </span>
                                        <span className="font-display text-5xl font-semibold text-slate-100 transition-colors group-hover:text-blue-100">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h3 className="mt-8 text-xl font-bold text-blue-900">{reason.title}</h3>
                                    <p className="mt-3 leading-relaxed text-slate-600">{reason.description}</p>
                                </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =========================================================
                ÉVÉNEMENTS
            ========================================================== */}

            {evenements.length > 0 && (
                <section className="overflow-hidden bg-paper py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div>
                                <h2 className="text-4xl leading-tight text-blue-900 sm:text-5xl">
                                    {evenementsAVenir ? t("Nos prochains événements") : t("Nos derniers événements")}
                                </h2>
                                <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                                    {t("Fêtes, sorties, cérémonies et rencontres : la vie de l'école au fil de l'année.")}
                                </p>
                            </div>
                            <Link
                                href={lp("/evenements")}
                                className="inline-flex items-center self-start rounded-full px-6 py-3 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-white lg:self-auto"
                            >
                                {t("Tous les événements")}
                            </Link>
                        </Reveal>

                        <EventSlider events={evenements} />
                    </div>
                </section>
            )}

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
                            {t("Une pédagogie tournée vers")}{" "}
                            <span className="italic text-sun-300">{t("l'avenir")}</span>
                        </h2>

                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">
                            {t(
                                "Notre approche pédagogique vise à transmettre des connaissances solides tout en développant l'autonomie, la curiosité, le sens des responsabilités et la confiance en soi."
                            )}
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
                        <StatCard value="3" label={t("Cycles d'enseignement")} className="bg-white text-blue-900" />
                        <StatCard value="FR · EN" label={t("Enseignement bilingue")} className="bg-sun-400 text-blue-950" />
                        <StatCard value="100%" label={t("Engagement pédagogique")} className="col-span-2 bg-green-500 text-white" />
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
                        <h2 className="text-4xl leading-tight text-blue-900 sm:text-5xl">
                            {t("Vous avez une question ?")}
                        </h2>
                        <p className="mt-5 text-lg leading-relaxed text-slate-600">
                            {t(
                                "Retrouvez les réponses aux questions fréquemment posées par les familles."
                            )}
                        </p>
                        <a
                            href="#contact"
                            className="mt-8 inline-flex items-center font-semibold text-blue-700 underline decoration-blue-200 decoration-2 underline-offset-4 transition hover:text-blue-900 hover:decoration-blue-500"
                        >
                            {t("Poser une autre question")}
                        </a>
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
                                                    isOpen ? "text-blue-700" : "text-blue-900"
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

            <ContactSection id="contact" />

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
                            {t("Préparons ensemble l'avenir de votre enfant")}
                        </h2>
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
                            {t(
                                "Découvrez notre établissement, échangez avec notre équipe et commencez dès maintenant les démarches d'admission."
                            )}
                        </p>

                        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href={lp("/preinscription")}
                                className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun-400 px-7 py-4 font-semibold text-blue-950 transition-all hover:-translate-y-0.5 hover:bg-sun-300"
                            >
                                {t("Se préinscrire")}
                            </Link>
                            <Link
                                href={lp("/visite")}
                                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 font-semibold text-white ring-1 ring-inset ring-white/40 transition-colors hover:bg-white/10"
                            >
                                <Calendar size={18} />
                                {t("Planifier une visite")}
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

/*
|--------------------------------------------------------------------------
| Réponses de la FAQ générées à partir des tarifs publiés
|--------------------------------------------------------------------------
*/

function cycleList(cycles = {}) {
    return CYCLE_KEYS.filter((key) => cycles[key]).map((key) => ({ key, ...cycles[key] }));
}

function FaqScolarite({ cycles }) {
    return (
        <ul className="grid gap-3 sm:grid-cols-3">
            {cycleList(cycles).map((cycle) => (
                <li key={cycle.key} className="rounded-2xl bg-white p-4 ring-1 ring-inset ring-slate-200">
                    <p className="text-sm font-semibold text-slate-500">{t(cycle.label)}</p>
                    <p className="mt-1 font-display text-xl font-semibold text-blue-800">
                        {formatAmount(scolarite(cycle.fees)?.amount)}
                    </p>
                </li>
            ))}
        </ul>
    );
}

function FaqEcheances({ cycles }) {
    const list = cycleList(cycles);
    const rows = Math.max(0, ...list.map((c) => c.installments.length));

    return (
        <div className="space-y-4">
            {Array.from({ length: rows }).map((_, i) => {
                const ref = list.find((c) => c.installments[i])?.installments[i];

                return (
                    <div key={i}>
                        <p className="font-semibold text-blue-900">
                            {ref?.label && t(ref.label)}
                            {ref?.due && <span className="font-normal text-slate-500"> : {t(ref.due)}</span>}
                        </p>
                        <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-1">
                            {list.map((cycle) =>
                                cycle.installments[i] ? (
                                    <li key={cycle.key}>
                                        {t(cycle.label)} :{" "}
                                        <strong className="text-blue-800">{formatAmount(cycle.installments[i].amount)}</strong>
                                    </li>
                                ) : null
                            )}
                        </ul>
                    </div>
                );
            })}
        </div>
    );
}

function FaqHoraires({ cycles }) {
    return (
        <div className="grid gap-4 sm:grid-cols-3">
            {cycleList(cycles).map((cycle) => (
                <div key={cycle.key}>
                    <p className="font-semibold text-blue-900">{t(cycle.label)}</p>
                    <ul className="mt-1 space-y-0.5">
                        {cycle.schedule.map((line) => (
                            <li key={line}>{t(line)}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}
