import {
    BookOpen,
    FileText,
    WalletCards,
    Utensils,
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
import { AdmissionCta, DocumentsSection, ImportantNote, ReasonsSection, StepsSection } from "../Components/AdmissionSections";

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
            <section className="relative overflow-hidden bg-linear-to-br from-green-900 via-green-800 to-green-700 text-white">

                {/* Décoration arrière-plan */}
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-green-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* Texte */}
                        <div>


                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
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
            <section className="bg-green-50 py-10 sm:py-12">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                        {["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"].map(
                            (level) => (
                                <div
                                    key={level}
                                    className="card-lift overflow-hidden [--accent:var(--color-green-500)] rounded-xl border border-green-100 bg-white p-5 text-center"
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
            <section className="bg-white py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">


                        <h2 className="mb-4 text-4xl text-blue-950">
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
                                    className="card-lift overflow-hidden [--accent:var(--color-green-500)] group rounded-2xl border border-gray-200 bg-white p-6"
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


            <StepsSection
                theme="green"
                title="Les étapes de l'admission"
                intro="Un processus simple et progressif pour préparer sereinement l'arrivée de votre enfant."
                steps={steps}
            />

            <DocumentsSection
                theme="green"
                documents={documents}
                extrasTitle="Un parcours scolaire complet"
                extras={included}
            />

            <ReasonsSection
                theme="green"
                title="Pourquoi choisir notre cycle primaire ?"
                intro="Une formation qui associe apprentissages fondamentaux, autonomie, ouverture et épanouissement."
                reasons={reasons}
            />

            <ImportantNote
                theme="green"
                items={[
                    { text: "Les candidats à l'examen du CEPD devront solder leur scolarité avant l'envoi de leur dossier. Ils devront également fournir les enveloppes timbrées et toute autre pièce exigée dans la constitution des dossiers d'examen.", strong: true },
                    { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
                    { text: "Tout paiement donne droit à un reçu exigible." },
                    { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
                    { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
                    { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
                ]}
            />

            <AdmissionCta
                theme="green"
                icon={GraduationCap}
                title="Préparez la prochaine étape du parcours de votre enfant"
                text="Commencez votre demande de pré-inscription ou venez découvrir notre environnement scolaire lors d'une visite."
            />

        </div>
    );
}