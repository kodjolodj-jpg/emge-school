import {
    GraduationCap,
    FileText,
    WalletCards,
    Utensils,
    CheckCircle,
    ArrowRight,
    CalendarDays,
    ShieldCheck,
    Sparkles,
    BookOpen,
    Trophy,
    BadgeCheck,
    Languages,
    Target,
    Lightbulb,
    Shirt,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function AdmissionsCollege() {
    const fees = [
        {
            title: "Scolarité annuelle",
            amount: "130 000 FCFA",
            description:
                "Possibilité de paiement en trois tranches.",
            icon: WalletCards,
        },
        {
            title: "Cantine scolaire",
            amount: "800 FCFA / jour",
            description:
                "Service de restauration disponible pendant les jours de classe.",
            icon: Utensils,
        },
        {
            title: "Frais de Badge",
            amount: "1 000 FCFA",
            description:
                "Payables lors de la validation définitive de l'inscription.",
            icon: BadgeCheck,
        },
        {
            title: "Frais de Lacoste",
            amount: "3 500 FCFA",
            description:
                "Complément de la tenue scolaire.",
            icon: Shirt,
        },
        {
            title: "APE",
            amount: "2 000 FCFA",
            description:
                "Cotisation Association des Parents d'Elèves(APE).",
            icon: FileText,
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Pré-inscription",
            description:
                "Renseignez les informations concernant l'élève, son niveau et son parcours scolaire.",
        },
        {
            number: "02",
            title: "Étude du dossier",
            description:
                "L'administration examine le parcours académique et les documents fournis.",
        },
        {
            number: "03",
            title: "Évaluation",
            description:
                "Une évaluation peut être organisée afin de déterminer le niveau et les acquis de l'élève.",
        },
        {
            number: "04",
            title: "Admission définitive",
            description:
                "Après validation, l'inscription est finalisée selon les modalités de l'établissement.",
        },
    ];

    const documents = [
        "Une (1) copie légalisée de l'acte de naissance",
        "Une (1) copie légalisée du relevé du CEPD",
        "Une (01) copie légalisée des bulletins de notes de l'année précédente (5e à 4e)",
        "Un (1) certificat de scolarité",
        "Une (1) chemise dossier à rabat",
        "Un carnet de correspondance (à payer à l'inscription)",
        "Un (1) carnet de santé",
        "Un (1) certificat médical en cas de dispense",
        "Deux (2) photos d'identité récentes",
    ];

    const education = [
        {
            icon: BookOpen,
            title: "Excellence académique",
            text: "Un enseignement structuré permettant de consolider les connaissances et les méthodes de travail.",
        },
        {
            icon: Languages,
            title: "Ouverture linguistique",
            text: "Le français et l'anglais occupent une place importante dans le parcours des élèves.",
        },
        {
            icon: Target,
            title: "Orientation",
            text: "Un accompagnement progressif pour aider chaque élève à réfléchir à son parcours futur.",
        },
        {
            icon: Lightbulb,
            title: "Esprit critique",
            text: "Les élèves sont encouragés à analyser, argumenter, expérimenter et développer leur curiosité.",
        },
    ];

    const reasons = [
        "Encadrement pédagogique rigoureux",
        "Suivi régulier des résultats scolaires",
        "Enseignement bilingue français-anglais",
        "Développement de l'autonomie",
        "Activités sportives, scientifiques et culturelles",
        "Préparation à la poursuite des études",
    ];

    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-linear-to-br from-violet-800 via-violet-700 to-indigo-600 text-white">

                {/* Décorations */}
                <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-violet-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* TEXTE HERO */}
                        <div>

                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">

                                <GraduationCap size={20} />

                                <span className="font-semibold">
                                    Admissions — Cycle Collège
                                </span>

                            </div>

                            <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

                                Grandir, apprendre

                                <span className="block text-violet-200">
                                    et préparer son avenir
                                </span>

                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-violet-100 sm:text-xl">

                                Découvrez les conditions d'admission, les frais,
                                les documents requis et toutes les informations
                                nécessaires pour intégrer le cycle collège du
                                Complexe Scolaire Bilingue E.M.G.E.

                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">

                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-violet-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-violet-50"
                                >
                                    Se préinscrire
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    href="/visite"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-6 py-3 font-bold text-white transition-all hover:bg-white/10"
                                >
                                    <CalendarDays size={18} />
                                    Planifier une visite
                                </Link>

                            </div>

                        </div>


                        {/* CARTES HERO */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <p className="mb-2 text-4xl font-bold">
                                    11-15
                                </p>

                                <p className="text-violet-100">
                                    Âge indicatif
                                </p>

                            </div>


                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <p className="mb-2 text-4xl font-bold">
                                    4
                                </p>

                                <p className="text-violet-100">
                                    Niveaux du collège
                                </p>

                            </div>


                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <ShieldCheck
                                    className="mb-3"
                                    size={34}
                                />

                                <p className="font-bold">
                                    Cadre structuré
                                </p>

                            </div>


                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <BadgeCheck
                                    className="mb-3"
                                    size={34}
                                />

                                <p className="font-bold">
                                    Suivi personnalisé
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= NIVEAUX ================= */}
            <section className="bg-violet-50 py-12">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

                        {["6ème", "5ème", "4ème", "3ème"].map((level) => (

                            <div
                                key={level}
                                className="group rounded-2xl border border-violet-100 bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
                            >

                                <GraduationCap
                                    className="mx-auto mb-3 text-violet-600 transition-transform group-hover:scale-110"
                                    size={30}
                                />

                                <p className="text-xl font-bold text-gray-900">
                                    {level}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= INTRODUCTION ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        <div>

                            <span className="mb-4 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                                Entrer au collège
                            </span>

                            <h2 className="mb-6 text-4xl font-bold text-gray-900">
                                Une étape importante dans le parcours scolaire
                            </h2>

                            <p className="mb-5 text-lg leading-relaxed text-gray-600">

                                Le collège accompagne progressivement l'élève
                                vers davantage d'autonomie, de responsabilité
                                et de rigueur dans son travail.

                            </p>

                            <p className="leading-relaxed text-gray-600">

                                Notre objectif est de permettre à chaque élève
                                de consolider ses acquis, développer de nouvelles
                                compétences et construire progressivement son
                                projet académique.

                            </p>

                        </div>


                        <div className="rounded-3xl bg-linear-to-br from-violet-50 to-indigo-100 p-8 lg:p-10">

                            <Trophy
                                className="mb-5 text-violet-600"
                                size={45}
                            />

                            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                Vers la réussite
                            </h3>

                            <p className="mb-6 leading-relaxed text-gray-700">

                                L'accompagnement pédagogique ne se limite pas
                                aux résultats scolaires. Nous encourageons
                                également l'autonomie, la curiosité, la
                                responsabilité et l'esprit d'initiative.

                            </p>

                            <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">

                                <CheckCircle
                                    className="shrink-0 text-violet-600"
                                    size={22}
                                />

                                <span className="font-medium text-gray-700">
                                    Accompagnement académique et personnel
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FRAIS ================= */}
            <section className="bg-gray-50 py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                            Tarifs
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Frais et services
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">

                            Retrouvez les principaux frais associés à
                            l'inscription et à la scolarité au collège.

                        </p>

                    </div>


                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {fees.map((fee) => {
                            const Icon = fee.icon;

                            return (

                                <div
                                    key={fee.title}
                                    className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-violet-400 hover:shadow-xl"
                                >

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-violet-100 transition-transform group-hover:scale-110">

                                        <Icon
                                            className="text-violet-600"
                                            size={26}
                                        />

                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {fee.title}
                                    </h3>

                                    <p className="mb-3 text-2xl font-extrabold text-violet-700">
                                        {fee.amount}
                                    </p>

                                    <p className="text-sm leading-relaxed text-gray-600">
                                        {fee.description}
                                    </p>

                                </div>

                            );
                        })}

                    </div>

                </div>

            </section>


            {/* ================= PROCESSUS ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-14 text-center">

                        <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                            Procédure
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Comment se déroule l'admission ?
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">

                            Quatre étapes pour accompagner les familles
                            jusqu'à l'inscription définitive.

                        </p>

                    </div>


                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

                        {steps.map((step, index) => (

                            <div
                                key={step.number}
                                className="relative rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all hover:-translate-y-1 hover:border-violet-200 hover:bg-white hover:shadow-lg"
                            >

                                <div className="mb-5 text-4xl font-extrabold text-violet-200">
                                    {step.number}
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-gray-600">
                                    {step.description}
                                </p>

                                {index < steps.length - 1 && (

                                    <div className="absolute -right-3 top-1/2 hidden h-1 w-6 bg-violet-200 lg:block" />

                                )}

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= DOCUMENTS + APPROCHE ================= */}
            <section className="bg-violet-50 py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* DOCUMENTS */}
                        <div>

                            <span className="mb-3 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
                                Dossier
                            </span>

                            <h2 className="mb-6 text-3xl font-bold text-gray-900">
                                Documents requis
                            </h2>

                            <div className="rounded-2xl bg-white p-8 shadow-sm">

                                <ul className="space-y-4">

                                    {documents.map((document) => (

                                        <li
                                            key={document}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle
                                                className="mt-0.5 shrink-0 text-violet-600"
                                                size={21}
                                            />

                                            <span className="text-gray-700">
                                                {document}
                                            </span>

                                        </li>

                                    ))}

                                </ul>

                            </div>

                        </div>


                        {/* APPROCHE */}
                        <div>

                            <span className="mb-3 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm">
                                Notre approche
                            </span>

                            <h2 className="mb-6 text-3xl font-bold text-gray-900">
                                Plus qu'un enseignement
                            </h2>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {education.map((item) => {
                                    const Icon = item.icon;

                                    return (

                                        <div
                                            key={item.title}
                                            className="rounded-2xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                                        >

                                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-violet-100">

                                                <Icon
                                                    className="text-violet-600"
                                                    size={22}
                                                />

                                            </div>

                                            <h3 className="mb-2 font-bold text-gray-900">
                                                {item.title}
                                            </h3>

                                            <p className="text-sm leading-relaxed text-gray-600">
                                                {item.text}
                                            </p>

                                        </div>

                                    );
                                })}

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= POURQUOI ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                            Notre collège
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Pourquoi choisir notre collège ?
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">

                            Un environnement conçu pour accompagner les élèves
                            dans une période essentielle de leur parcours.

                        </p>

                    </div>


                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        {reasons.map((reason) => (

                            <div
                                key={reason}
                                className="group flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-5 transition-all hover:-translate-y-1 hover:border-violet-300 hover:bg-violet-50 hover:shadow-md"
                            >

                                <CheckCircle
                                    className="mt-0.5 shrink-0 text-violet-600"
                                    size={20}
                                />

                                <span className="font-medium text-gray-700">
                                    {reason}
                                </span>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* ================= NOTE ================= */}
            <section className="bg-gray-50 py-14">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-2xl border-l-4 border-violet-600 bg-violet-50 p-6">

                        <h3 className="mb-2 font-bold text-gray-900">
                            Information importante
                        </h3>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-violet-600"></span>

                            <p className="text-base leading-relaxed font-bold text-gray-900 md:text-lg">
                                Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois
                                au 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-violet-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Tout paiement donne droit à un reçu exigible.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-violet-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Une note de rappel sera envoyée aux parents en cas
                                de non-respect des échéances et passé ce délai,
                                l'élève sera purement et simplement renvoyé et ne
                                pourra reprendre les cours qu'après règlement
                                intégral des sommes dues.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-violet-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Toute somme versée reste définitivement acquise au
                                Complexe. Les frais d'inscription ne sont pas
                                remboursables en cas d'annulation d'inscription ou
                                de départ anticipé.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-violet-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Seul le Secrétariat est habilité à encaisser les frais de scolarité.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= CTA FINAL ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-violet-800 via-violet-700 to-indigo-600 p-8 text-center text-white shadow-xl lg:p-14">

                        {/* Décorations */}
                        <div className="absolute -left-10 top-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

                        <div className="absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-violet-300/20 blur-3xl" />

                        <div className="relative">

                            <GraduationCap
                                className="mx-auto mb-5"
                                size={48}
                            />

                            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
                                Préparons ensemble la prochaine étape
                            </h2>

                            <p className="mx-auto mb-8 max-w-2xl text-lg text-violet-100">

                                Commencez la pré-inscription de votre enfant
                                ou venez découvrir notre collège et rencontrer
                                notre équipe pédagogique.

                            </p>

                            <div className="flex flex-col justify-center gap-4 sm:flex-row">

                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-bold text-violet-700 transition-all hover:-translate-y-1 hover:bg-violet-50"
                                >
                                    Se préinscrire
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    href="/visite"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-7 py-3 font-bold text-white transition-all hover:bg-white/10"
                                >
                                    <CalendarDays size={18} />
                                    Planifier une visite
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}