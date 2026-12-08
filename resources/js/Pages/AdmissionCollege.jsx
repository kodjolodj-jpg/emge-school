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
import { AdmissionCta, DocumentsSection, ImportantNote, ReasonsSection, StepsSection } from "../Components/AdmissionSections";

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
            <section className="relative overflow-hidden bg-linear-to-br from-indigo-900 via-indigo-800 to-blue-800 text-white">

                {/* Décorations */}
                <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* TEXTE HERO */}
                        <div>


                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">

                                Grandir, apprendre

                                <span className="block text-indigo-200">
                                    et préparer son avenir
                                </span>

                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-indigo-100 sm:text-xl">

                                Découvrez les conditions d'admission, les frais,
                                les documents requis et toutes les informations
                                nécessaires pour intégrer le cycle collège du
                                Complexe Scolaire Bilingue E.M.G.E.

                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">

                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-indigo-50"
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

                                <p className="text-indigo-100">
                                    Âge indicatif
                                </p>

                            </div>


                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <p className="mb-2 text-4xl font-bold">
                                    4
                                </p>

                                <p className="text-indigo-100">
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
            <section className="bg-indigo-50 py-10 sm:py-12">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

                        {["6ème", "5ème", "4ème", "3ème"].map((level) => (

                            <div
                                key={level}
                                className="card-lift overflow-hidden [--accent:var(--color-indigo-500)] group rounded-2xl border border-indigo-100 bg-white p-6 text-center"
                            >

                                <GraduationCap
                                    className="mx-auto mb-3 text-indigo-600 transition-transform group-hover:scale-110"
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
            <section className="bg-white py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        <div>


                            <h2 className="mb-6 text-4xl text-blue-950">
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


                        <div className="rounded-3xl bg-linear-to-br from-indigo-50 to-indigo-100 p-8 lg:p-10">

                            <Trophy
                                className="mb-5 text-indigo-600"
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
                                    className="shrink-0 text-indigo-600"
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
            <section className="bg-paper py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">


                        <h2 className="mb-4 text-4xl text-blue-950">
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
                                    className="card-lift overflow-hidden [--accent:var(--color-indigo-500)] group rounded-2xl border border-gray-200 bg-white p-6"
                                >

                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-100 transition-transform group-hover:scale-110">

                                        <Icon
                                            className="text-indigo-600"
                                            size={26}
                                        />

                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {fee.title}
                                    </h3>

                                    <p className="mb-3 text-2xl font-extrabold text-indigo-700">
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


            <StepsSection
                theme="indigo"
                title="Comment se déroule l'admission ?"
                intro="Quatre étapes pour accompagner les familles jusqu'à l'inscription définitive."
                steps={steps}
            />

            <DocumentsSection
                theme="indigo"
                documents={documents}
                extrasTitle="Plus qu'un enseignement"
                extras={education}
            />

            <ReasonsSection
                theme="indigo"
                title="Pourquoi choisir notre collège ?"
                intro="Un environnement conçu pour accompagner les élèves dans une période essentielle de leur parcours."
                reasons={reasons}
            />

            <ImportantNote
                theme="indigo"
                items={[
                    { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
                    { text: "Tout paiement donne droit à un reçu exigible." },
                    { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
                    { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
                    { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
                ]}
            />

            <AdmissionCta
                theme="indigo"
                icon={GraduationCap}
                title="Préparons ensemble la prochaine étape"
                text="Commencez la pré-inscription de votre enfant ou venez découvrir notre collège et rencontrer notre équipe pédagogique."
            />

        </div>
    );
}