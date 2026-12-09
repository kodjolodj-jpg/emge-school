import {
    Baby,
    BookOpen,
    Users,
    Trophy,
    CheckCircle,
    Clock,
    Palette,
    Music,
    Globe,
    Laptop,
    FlaskConical,
    GraduationCap,
    ArrowRight,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { useTarifs } from "../lib/tarifs";
import PageHero from "../Components/PageHero";
import { t, lp } from "../lib/i18n";

export default function Cycles() {
    /* Horaires publiés dans Admin > Tarifs */
    const tarifs = useTarifs();

    const baseCycles = [
        {
            id: "maternelle",
            icon: Baby,
            title: t("Maternelle"),
            age: "3 - 6 ans",
            description:
                t(
                    "La maternelle constitue la première étape du parcours scolaire. Elle favorise l'éveil, la socialisation, l'autonomie et les premiers apprentissages."
                ),
            color: "bg-blue-50",
            iconColor: "text-blue-500",
            points: [
                t("Éveil et apprentissage progressif"),
                t("Développement du langage"),
                t("Activités artistiques et musicales"),
                t("Développement de l'autonomie"),
                t("Apprentissage du vivre-ensemble"),
            ],
            programs: [
                {
                    icon: Palette,
                    title: t("Éveil artistique"),
                    description:
                        t("Dessin, peinture, activités manuelles et créativité."),
                },
                {
                    icon: Music,
                    title: t("Musique et expression"),
                    description:
                        t("Chants, rythmes, mouvements et expression corporelle."),
                },
                {
                    icon: BookOpen,
                    title: t("Pré-apprentissages"),
                    description:
                        t("Premières notions de lecture, écriture et logique."),
                },
                {
                    icon: Users,
                    title: t("Socialisation"),
                    description:
                        t("Apprendre à communiquer, partager et vivre ensemble."),
                },
            ],
        },

        {
            id: "primaire",
            icon: BookOpen,
            title: t("Primaire"),
            age: "6 - 11 ans",
            description:
                t(
                    "Le cycle primaire permet de consolider les apprentissages fondamentaux et de développer progressivement l'autonomie, la curiosité et le raisonnement."
                ),
            color: "bg-blue-100",
            iconColor: "text-blue-600",
            points: [
                t("Maîtrise de la lecture et de l'écriture"),
                t("Consolidation des mathématiques"),
                t("Développement de l'anglais"),
                t("Initiation aux sciences et au numérique"),
                t("Développement de l'esprit critique"),
            ],
            programs: [
                {
                    icon: BookOpen,
                    title: t("Français"),
                    description:
                        t("Lecture, écriture, compréhension et expression orale."),
                },
                {
                    icon: Globe,
                    title: t("Langues"),
                    description:
                        t("Apprentissage progressif du français et de l'anglais."),
                },
                {
                    icon: Laptop,
                    title: t("Numérique"),
                    description:
                        t("Initiation à l'informatique et aux outils numériques."),
                },
                {
                    icon: FlaskConical,
                    title: t("Sciences"),
                    description:
                        t("Observation, expérimentation et découverte du monde."),
                },
            ],
        },

        {
            id: "college",
            icon: GraduationCap,
            title: t("Collège"),
            age: "11 - 15 ans",
            description:
                t(
                    "Le collège accompagne les élèves dans une étape essentielle de leur formation en développant leurs connaissances, leur autonomie et leur préparation à la poursuite de leurs études"
                ),
            color: "bg-blue-50",
            iconColor: "text-blue-700",
            points: [
                t("Approfondissement des connaissances"),
                t("Préparation aux examens"),
                t("Renforcement des langues"),
                t("Développement de l'autonomie"),
                t("Orientation progressive"),
            ],
            programs: [
                {
                    icon: FlaskConical,
                    title: t("Sciences"),
                    description:
                        t("Mathématiques, sciences physiques et sciences de la vie."),
                },
                {
                    icon: Globe,
                    title: t("Langues"),
                    description:
                        t("Renforcement du français et de l'anglais."),
                },
                {
                    icon: BookOpen,
                    title: t("Humanités"),
                    description:
                        t("Histoire, géographie, littérature et culture générale."),
                },
                {
                    icon: Trophy,
                    title: t("Accompagnement"),
                    description:
                        t("Suivi pédagogique et préparation aux échéances scolaires."),
                },
            ],
        },
    ];

    const cycles = baseCycles.map((cycle) => ({
        ...cycle,
        schedule: tarifs.cycles?.[cycle.id]?.schedule ?? [],
    }));

    return (
        <div className="bg-white">

            {/* HERO */}
            <PageHero
                title={t("Nos cycles d'enseignement")}
                description={t(
                    "Un parcours éducatif cohérent, de la maternelle au collège, conçu pour accompagner chaque élève à chaque étape de son développement."
                )}
            />

            {/* CYCLES */}
            <section className="py-20">
                <div className="mx-auto max-w-7xl space-y-24 px-4 sm:px-6 lg:px-8">

                    {cycles.map((cycle, index) => {
                        const CycleIcon = cycle.icon;

                        return (
                            <div
                                key={cycle.id}
                                id={cycle.id}
                                className="scroll-mt-28"
                            >
                                <div
                                    className={`grid grid-cols-1 gap-12 items-center lg:grid-cols-2 ${index % 2 === 1
                                            ? "lg:[&>*:first-child]:order-2"
                                            : ""
                                        }`}
                                >
                                    {/* TEXTE */}
                                    <div>
                                        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 font-semibold text-blue-700">
                                            <CycleIcon size={20} />
                                            {cycle.age}
                                        </div>

                                        <h2 className="mb-6 text-4xl text-blue-950">
                                            {t("Cycle")}{" "}{cycle.title}
                                        </h2>

                                        <p className="mb-8 text-lg leading-relaxed text-gray-700">
                                            {cycle.description}
                                        </p>

                                        <div className="mb-8 space-y-3">
                                            {cycle.points.map((point) => (
                                                <div
                                                    key={point}
                                                    className="flex items-start gap-3"
                                                >
                                                    <CheckCircle
                                                        className="mt-1 shrink-0 text-blue-600"
                                                        size={20}
                                                    />
                                                    <span className="text-gray-700">
                                                        {point}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* PLAGE HORAIRE */}
                                        <div className="mb-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-lg bg-blue-600 p-2">
                                                    <Clock
                                                        className="text-white"
                                                        size={22}
                                                    />
                                                </div>

                                                <div>
                                                    <p className="font-bold text-gray-900">
                                                        {t("Plage horaire")}
                                                    </p>
                                                    <div className="space-y-1">
                                                        {cycle.schedule.map((schedule, index) => (
                                                            <p key={index}>
                                                                {t(schedule)}
                                                            </p>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Link
                                            href={lp("/preinscription")}
                                            className="group inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-semibold text-white shadow-md shadow-blue-700/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 active:scale-95"
                                        >
                                            {t("Préinscrire mon enfant")}
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>

                                    {/* PROGRAMME */}
                                    <div className={`${cycle.color} rounded-2xl p-8`}>
                                        <h3 className="mb-6 text-2xl font-bold text-gray-900">
                                            {t("Programme et activités")}
                                        </h3>

                                        <div className="space-y-5">
                                            {cycle.programs.map((program) => {
                                                const ProgramIcon = program.icon;

                                                return (
                                                    <div
                                                        key={program.title}
                                                        className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm transition-all duration-300 hover:translate-x-1.5 hover:shadow-md"
                                                    >
                                                        <div className="rounded-lg bg-blue-100 p-2">
                                                            <ProgramIcon
                                                                className={cycle.iconColor}
                                                                size={24}
                                                            />
                                                        </div>

                                                        <div>
                                                            <h4 className="mb-1 font-bold text-gray-900">
                                                                {program.title}
                                                            </h4>

                                                            <p className="text-sm leading-relaxed text-gray-600">
                                                                {program.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-paper py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-blue-600 p-8 text-center text-white lg:p-12">
                        <h2 className="mb-4 text-3xl">
                            {t("Quel cycle correspond à votre enfant ?")}
                        </h2>

                        <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
                            {t(
                                "Notre équipe est disponible pour vous renseigner sur les programmes, les niveaux et les modalités d'inscription."
                            )}
                        </p>

                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <Link
                                href={lp("/visite")}
                                className="rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                {t("Planifier une visite")}
                            </Link>

                            <Link
                                href={lp("/preinscription")}
                                className="rounded-lg border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white/10"
                            >
                                {t("Se préinscrire")}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}