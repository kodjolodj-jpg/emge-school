import {
    BookOpen,
    FileText,
    WalletCards,
    Utensils,
    CheckCircle,
    ArrowRight,
    CalendarDays,
    Users,
    ShieldCheck,
    Sparkles,
    GraduationCap,
    Trophy,
    BadgeCheck,
    Languages,
    Shirt,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function AdmissionsPrimaire() {
    const fees = [
        {
            title: "Scolarité annuelle",
            amount: "100 000 FCFA",
            description:
                "Possibilité de paiement en trois tranches.",
            icon: WalletCards,
        },
        {
            title: "Cantine scolaire",
            amount: "750 FCFA / jour",
            description:
                "Service de restauration proposé aux élèves durant les jours de classe.",
            icon: Utensils,
        },
        {
            title: "Frais de badge",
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
                "Renseignez les informations concernant l'élève, son niveau souhaité et son parcours scolaire.",
        },
        {
            number: "02",
            title: "Étude du dossier",
            description:
                "L'administration vérifie les documents fournis et le parcours scolaire de l'élève.",
        },
        {
            number: "03",
            title: "Évaluation si nécessaire",
            description:
                "Selon le niveau demandé, une courte évaluation peut être proposée afin de mieux connaître les acquis de l'élève.",
        },
        {
            number: "04",
            title: "Admission définitive",
            description:
                "Après validation du dossier, l'inscription est finalisée selon les modalités communiquées par l'établissement.",
        },
    ];

    const documents = [
        "Une (1) copie légalisée de l'acte de naissance",
        "Une (01) copie du dernier bulletin trimestriel ou toute autre pièce justifiant le passage dans la classe demandée",
        "Un (1) certificat de scolarité",
        "Une (1) attestation de succès en fin de cycle Maternelle pour la classe de CP1",
        "Les bulletins de notes de l'année écoulée",
        "Une (1) chemise dossier à rabat",
        "Un carnet de correspondance (à payer à l'inscription)",
        "Un (1) carnet de santé",
        "Un (1) certificat médical en cas de dispense",
        "Deux (2) photos d'identité récentes",
    ];

    const included = [
        {
            icon: BookOpen,
            title: "Suivi pédagogique",
            text: "Un accompagnement régulier pour consolider les apprentissages fondamentaux.",
        },
        {
            icon: Languages,
            title: "Enseignement bilingue",
            text: "Une pratique progressive du français et de l'anglais adaptée au niveau des élèves.",
        },
        {
            icon: Trophy,
            title: "Activités sportives",
            text: "Des activités favorisant la santé, l'esprit d'équipe et le dépassement de soi.",
        },
        {
            icon: Users,
            title: "Développement personnel",
            text: "Autonomie, responsabilité, coopération et confiance en soi sont encouragées.",
        },
    ];

    const reasons = [
        "Suivi pédagogique régulier et personnalisé",
        "Enseignement bilingue français-anglais",
        "Développement de l'autonomie et de la responsabilité",
        "Activités sportives, culturelles et artistiques",
        "Environnement scolaire structuré et sécurisé",
        "Préparation progressive à l'entrée au collège",
    ];

    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-linear-to-br from-green-700 via-green-600 to-emerald-500 text-white">

                {/* Décoration arrière-plan */}
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-green-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* Texte */}
                        <div>

                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
                                <BookOpen size={20} />

                                <span className="font-semibold">
                                    Admissions — Cycle Primaire
                                </span>
                            </div>

                            <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                                Construire aujourd'hui

                                <span className="block text-green-100">
                                    les bases de demain
                                </span>
                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-green-50 sm:text-xl">
                                Découvrez toutes les informations nécessaires
                                pour préparer l'admission de votre enfant au
                                cycle primaire du Complexe Scolaire Bilingue
                                E.M.G.E.
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">

                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-green-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50"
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

                        {/* Cartes statistiques */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">
                                    6-11
                                </p>

                                <p className="text-green-100">
                                    Âge indicatif
                                </p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">
                                    6
                                </p>

                                <p className="text-green-100">
                                    Niveaux du primaire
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
                                    Suivi pédagogique
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>


            {/* ================= NIVEAUX ================= */}
            <section className="bg-green-50 py-12">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                        {["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"].map(
                            (level) => (
                                <div
                                    key={level}
                                    className="rounded-xl border border-green-100 bg-white p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                                >
                                    <GraduationCap
                                        className="mx-auto mb-2 text-green-600"
                                        size={25}
                                    />

                                    <p className="font-bold text-gray-900">
                                        {level}
                                    </p>
                                </div>
                            )
                        )}

                    </div>

                </div>
            </section>


            {/* ================= FRAIS ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                            Tarifs
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Frais et services
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            Une présentation claire des principaux frais liés
                            à la scolarisation au cycle primaire.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {fees.map((fee) => {
                            const Icon = fee.icon;

                            return (
                                <div
                                    key={fee.title}
                                    className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-400 hover:shadow-xl"
                                >

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 transition-transform group-hover:scale-110">
                                        <Icon
                                            className="text-green-600"
                                            size={26}
                                        />
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {fee.title}
                                    </h3>

                                    <p className="mb-3 text-2xl font-extrabold text-green-700">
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
            <section className="bg-gray-50 py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-14 text-center">

                        <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                            Procédure
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Les étapes de l'admission
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            Un processus simple et progressif pour préparer
                            sereinement l'arrivée de votre enfant.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">

                        {steps.map((step, index) => (
                            <div
                                key={step.number}
                                className="relative rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                            >

                                <div className="mb-5 text-4xl font-extrabold text-green-100">
                                    {step.number}
                                </div>

                                <h3 className="mb-3 text-xl font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-gray-600">
                                    {step.description}
                                </p>

                                {index < steps.length - 1 && (
                                    <div className="absolute -right-3 top-1/2 hidden h-1 w-6 bg-green-200 lg:block" />
                                )}

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* ================= DOCUMENTS + ACCOMPAGNEMENT ================= */}
            <section className="bg-white py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* DOCUMENTS */}
                        <div>

                            <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                                Dossier d'admission
                            </span>

                            <h2 className="mb-6 text-3xl font-bold text-gray-900">
                                Documents requis
                            </h2>

                            <div className="rounded-2xl bg-gray-50 p-8">

                                <ul className="space-y-4">

                                    {documents.map((document) => (
                                        <li
                                            key={document}
                                            className="flex items-start gap-3"
                                        >

                                            <CheckCircle
                                                className="mt-0.5 shrink-0 text-green-600"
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


                        {/* ACCOMPAGNEMENT */}
                        <div>

                            <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                                Vie scolaire
                            </span>

                            <h2 className="mb-6 text-3xl font-bold text-gray-900">
                                Un parcours scolaire complet
                            </h2>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                {included.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="rounded-2xl border border-gray-200 p-5 transition-all hover:-translate-y-1 hover:border-green-300 hover:shadow-lg"
                                        >

                                            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-green-100">
                                                <Icon
                                                    className="text-green-600"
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
            <section className="bg-green-50 py-20">

                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <span className="mb-3 inline-block rounded-full bg-white px-4 py-2 text-sm font-semibold text-green-700 shadow-sm">
                            Notre primaire
                        </span>

                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Pourquoi choisir notre cycle primaire ?
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            Une formation qui associe apprentissages
                            fondamentaux, autonomie, ouverture et
                            épanouissement.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        {reasons.map((reason) => (
                            <div
                                key={reason}
                                className="flex items-start gap-3 rounded-xl bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                            >

                                <CheckCircle
                                    className="mt-0.5 shrink-0 text-green-600"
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


            {/* ================= INFORMATION ================= */}
            <section className="bg-white py-16">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-2xl border-l-4 border-green-500 bg-green-50 p-6">

                        <h3 className="mb-2 font-bold text-gray-900">
                            Information importante
                        </h3>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed font-bold text-gray-900 md:text-lg">
                               Les candidats à l'examen du CEPD devront solder leur scolarité avant l'envoi de leur dossier. Ils devront également fournir les enveloppes timbrées
                               et toute autre pièce exigée dans la constitution des dossiers d'examen.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed font-bold text-gray-900 md:text-lg">
                                Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois
                                au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Tout paiement donne droit à un reçu exigible.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Une note de rappel sera envoyée aux parents en cas
                                de non-respect des échéances et passé ce délai,
                                l'élève sera purement et simplement renvoyé et ne
                                pourra reprendre les cours qu'après règlement
                                intégral des sommes dues.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Toute somme versée reste définitivement acquise au
                                Complexe. Les frais d'inscription ne sont pas
                                remboursables en cas d'annulation d'inscription ou
                                de départ anticipé.
                            </p>

                        </div>

                        <div className="flex items-start gap-4">

                            <span className="mt-2 h-3 w-3 shrink-0 rounded-full bg-green-600"></span>

                            <p className="text-base leading-relaxed text-slate-700 md:text-lg">
                                Seul le Secrétariat est habilité à encaisser les frais de scolarité.
                            </p>

                        </div>


                    </div>

                </div>
            </section>


            {/* ================= CTA FINAL ================= */}
            <section className="bg-gray-50 py-20">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-green-700 to-emerald-600 p-8 text-center text-white shadow-xl lg:p-14">

                        <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />

                        <div className="absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-green-300/20 blur-3xl" />

                        <div className="relative">

                            <GraduationCap
                                className="mx-auto mb-5"
                                size={45}
                            />

                            <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
                                Préparez la prochaine étape
                                du parcours de votre enfant
                            </h2>

                            <p className="mx-auto mb-8 max-w-2xl text-lg text-green-100">
                                Commencez votre demande de pré-inscription ou
                                venez découvrir notre environnement scolaire
                                lors d'une visite.
                            </p>

                            <div className="flex flex-col justify-center gap-4 sm:flex-row">

                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3 font-bold text-green-700 transition-all hover:-translate-y-1 hover:bg-green-50"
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