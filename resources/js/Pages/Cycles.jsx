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

export default function Cycles() {
    const cycles = [
        {
            id: "maternelle",
            icon: Baby,
            title: "Maternelle",
            age: "3 - 6 ans",
            description:
                "La maternelle constitue la première étape du parcours scolaire. Elle favorise l'éveil, la socialisation, l'autonomie et les premiers apprentissages.",
            color: "bg-blue-50",
            iconColor: "text-blue-500",
            schedule: [
                "Ouverture des portes : 6h30",
                "Lundi au jeudi : 8h00 - 14h00",
                "Vendredi : 8h00 - 11h30"
            ],
            points: [
                "Éveil et apprentissage progressif",
                "Développement du langage",
                "Activités artistiques et musicales",
                "Développement de l'autonomie",
                "Apprentissage du vivre-ensemble",
            ],
            programs: [
                {
                    icon: Palette,
                    title: "Éveil artistique",
                    description:
                        "Dessin, peinture, activités manuelles et créativité.",
                },
                {
                    icon: Music,
                    title: "Musique et expression",
                    description:
                        "Chants, rythmes, mouvements et expression corporelle.",
                },
                {
                    icon: BookOpen,
                    title: "Pré-apprentissages",
                    description:
                        "Premières notions de lecture, écriture et logique.",
                },
                {
                    icon: Users,
                    title: "Socialisation",
                    description:
                        "Apprendre à communiquer, partager et vivre ensemble.",
                },
            ],
        },

        {
            id: "primaire",
            icon: BookOpen,
            title: "Primaire",
            age: "6 - 11 ans",
            description:
                "Le cycle primaire permet de consolider les apprentissages fondamentaux et de développer progressivement l'autonomie, la curiosité et le raisonnement.",
            color: "bg-blue-100",
            iconColor: "text-blue-600",
            schedule: [
                "Ouverture des portes : 6h30",
                "Lundi au jeudi : 7h30 - 14h00",
                "Vendredi : 7h30 - 13h00"
            ],
            points: [
                "Maîtrise de la lecture et de l'écriture",
                "Consolidation des mathématiques",
                "Développement de l'anglais",
                "Initiation aux sciences et au numérique",
                "Développement de l'esprit critique",
            ],
            programs: [
                {
                    icon: BookOpen,
                    title: "Français",
                    description:
                        "Lecture, écriture, compréhension et expression orale.",
                },
                {
                    icon: Globe,
                    title: "Langues",
                    description:
                        "Apprentissage progressif du français et de l'anglais.",
                },
                {
                    icon: Laptop,
                    title: "Numérique",
                    description:
                        "Initiation à l'informatique et aux outils numériques.",
                },
                {
                    icon: FlaskConical,
                    title: "Sciences",
                    description:
                        "Observation, expérimentation et découverte du monde.",
                },
            ],
        },

        {
            id: "college",
            icon: GraduationCap,
            title: "Collège",
            age: "11 - 15 ans",
            description:
                "Le collège accompagne les élèves dans une étape essentielle de leur formation en développant leurs connaissances, leur autonomie et leur préparation à la poursuite de leurs études",
            color: "bg-blue-50",
            iconColor: "text-blue-700",
            schedule: [
                "Ouverture des portes : 6h30",
                "Lundi au jeudi : 7h00 - 14h30",
                "Vendredi : 7h00 - 14h30"
            ],
            points: [
                "Approfondissement des connaissances",
                "Préparation aux examens",
                "Renforcement des langues",
                "Développement de l'autonomie",
                "Orientation progressive",
            ],
            programs: [
                {
                    icon: FlaskConical,
                    title: "Sciences",
                    description:
                        "Mathématiques, sciences physiques et sciences de la vie.",
                },
                {
                    icon: Globe,
                    title: "Langues",
                    description:
                        "Renforcement du français et de l'anglais.",
                },
                {
                    icon: BookOpen,
                    title: "Humanités",
                    description:
                        "Histoire, géographie, littérature et culture générale.",
                },
                {
                    icon: Trophy,
                    title: "Accompagnement",
                    description:
                        "Suivi pédagogique et préparation aux échéances scolaires.",
                },
            ],
        },
    ];

    return (
        <div className="bg-white">

            {/* HERO */}
            <section className="bg-blue-600 py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="mb-3 font-semibold uppercase tracking-wide text-blue-100">
                            Notre parcours scolaire
                        </p>

                        <h1 className="mb-6 text-5xl font-bold">
                            Nos cycles d'enseignement
                        </h1>

                        <p className="text-xl leading-relaxed text-blue-100">
                            Un parcours éducatif cohérent, de la maternelle au
                            collège, conçu pour accompagner chaque élève à
                            chaque étape de son développement.
                        </p>
                    </div>
                </div>
            </section>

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

                                        <h2 className="mb-6 text-4xl font-bold text-gray-900">
                                            Cycle {cycle.title}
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
                                                        Plage horaire
                                                    </p>
                                                    <div className="space-y-1">
                                                        {cycle.schedule.map((schedule, index) => (
                                                            <p key={index}>
                                                                {schedule}
                                                            </p>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Link
                                            href="/preinscription"
                                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                                        >
                                            Préinscrire mon enfant
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>

                                    {/* PROGRAMME */}
                                    <div className={`${cycle.color} rounded-2xl p-8`}>
                                        <h3 className="mb-6 text-2xl font-bold text-gray-900">
                                            Programme et activités
                                        </h3>

                                        <div className="space-y-5">
                                            {cycle.programs.map((program) => {
                                                const ProgramIcon = program.icon;

                                                return (
                                                    <div
                                                        key={program.title}
                                                        className="flex items-start gap-4 rounded-xl bg-white p-4 shadow-sm"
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
            <section className="bg-gray-50 py-20">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-blue-600 p-8 text-center text-white lg:p-12">
                        <h2 className="mb-4 text-3xl font-bold">
                            Quel cycle correspond à votre enfant ?
                        </h2>

                        <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
                            Notre équipe est disponible pour vous renseigner sur
                            les programmes, les niveaux et les modalités
                            d'inscription.
                        </p>

                        <div className="flex flex-col justify-center gap-4 sm:flex-row">
                            <Link
                                href="/visite"
                                className="rounded-lg bg-white px-7 py-3 font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                Planifier une visite
                            </Link>

                            <Link
                                href="/preinscription"
                                className="rounded-lg border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white/10"
                            >
                                Se préinscrire
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}