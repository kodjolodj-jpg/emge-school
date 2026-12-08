import {
    Baby,
    FileText,
    WalletCards,
    Utensils,
    Clock,
    ArrowRight,
    CalendarDays,
    Users,
    ShieldCheck,
    Sparkles,
    BookOpen,
    Heart,
    BadgeCheck,
    Shirt,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { AdmissionCta, DocumentsSection, ImportantNote, ReasonsSection, StepsSection } from "../Components/AdmissionSections";

export default function AdmissionsMaternelle() {
    const fees = [
        {
            title: "Scolarité annuelle",
            amount: "105 000 FCFA",
            description: "Possibilité de paiement en trois tranches.",
            icon: WalletCards,
        },
        {
            title: "Cantine",
            amount: "650 FCFA / jour",
            description: "Service de restauration scolaire.",
            icon: Utensils,
        },
        {
            title: "Garderie",
            amount: "25 000 FCFA / mois",
            description: "Assurée de 14H00 à 18H00.",
            icon: Baby,
        },
        {
            title: "Frais de badge",
            amount: "1 000 FCFA",
            description: "Payable au moment de l'inscription.",
            icon: BadgeCheck,
        },
        {
            title: "Frais de Lacoste",
            amount: "3 500 FCFA",
            description: "Complément de la tenue scolaire.",
            icon: Shirt,
        },
        {
            title: "APE",
            amount: "2 000 FCFA",
            description: "Cotisation Association des Parents d'Elèves(APE).",
            icon: FileText,
        },
    ];

    const steps = [
        {
            number: "01",
            title: "Pré-inscription",
            description:
                "Remplissez le formulaire en ligne avec les premières informations concernant l'enfant.",
        },
        {
            number: "02",
            title: "Étude du dossier",
            description:
                "L'administration examine les informations transmises et les pièces nécessaires à l'inscription.",
        },
        {
            number: "03",
            title: "Entretien ou visite",
            description:
                "Une rencontre peut être proposée afin de présenter l'école et répondre à vos questions.",
        },
        {
            number: "04",
            title: "Confirmation",
            description:
                "L'inscription devient définitive après validation du dossier et règlement des frais requis.",
        },
    ];

    const documents = [
        "Une (1) copie légalisée de l'acte de naissance ou un Jugement Supplétif légalisé (Dossier scolaire) pour tout le cycle",
        "Un (01) certificat de scolarité",
        "Les bulletins de notes de l'année écoulée (sauf pour enfant entrant en Maternelle 1)",
        "Un carnet de correspondance (à payer à l'inscription)",
        "Une (1) chemise dossier à rabat",
        "Un (1) carnet de santé",
        "Deux (2) photos d'identité récentes",
    ];

    const included = [
        {
            icon: BookOpen,
            title: "Accompagnement pédagogique",
            text: "Un suivi adapté à l'âge et au rythme de chaque enfant.",
        },
        {
            icon: Sparkles,
            title: "Activités d'éveil",
            text: "Jeux éducatifs, activités créatives et expression artistique.",
        },
        {
            icon: Users,
            title: "Vie en communauté",
            text: "Apprentissage du vivre-ensemble, de l'autonomie et du respect.",
        },
        {
            icon: Heart,
            title: "Cadre bienveillant",
            text: "Un environnement rassurant et pensé pour le bien-être des enfants.",
        },
    ];

    const reasons = [
        "Classes adaptées à la petite enfance",
        "Encadrement attentif et personnalisé",
        "Apprentissage progressif du français et de l'anglais",
        "Activités éducatives et ludiques",
        "Développement de l'autonomie",
        "Communication régulière avec les parents",
    ];

    return (
        <div className="bg-white">

            {/* HERO */}
            <section className="relative overflow-hidden bg-linear-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        <div>

                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                                Offrez à votre enfant
                                <span className="block text-blue-100">
                                    un excellent départ
                                </span>
                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-blue-50 sm:text-xl">
                                Découvrez toutes les informations utiles pour
                                préparer l'entrée de votre enfant en maternelle :
                                frais, documents, services et étapes d'admission.
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href="/preinscription"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-50"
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

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-2xl font-bold">S1 : Au moins 3 ans</p>
                                <p className="mb-2 text-2xl font-bold">S2 : 4 ans</p>
                                <p className="text-blue-100">Âge d'accueil</p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">2</p>
                                <p className="text-blue-100">
                                    Sections de la maternelle
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <ShieldCheck className="mb-3" size={34} />
                                <p className="font-bold">Cadre sécurisé</p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <BadgeCheck className="mb-3" size={34} />
                                <p className="font-bold">
                                    Suivi personnalisé
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>


            {/* FRAIS */}
            <section className="bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <h2 className="mb-4 text-4xl text-blue-950">
                            Frais et services
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {fees.map((fee) => {
                            const Icon = fee.icon;

                            return (
                                <div
                                    key={fee.title}
                                    className="card-lift overflow-hidden [--accent:var(--color-blue-600)] group rounded-2xl border border-gray-200 bg-white p-6"
                                >
                                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 transition-transform group-hover:scale-110">
                                        <Icon
                                            className="text-blue-600"
                                            size={26}
                                        />
                                    </div>

                                    <h3 className="mb-3 text-lg font-bold text-gray-900">
                                        {fee.title}
                                    </h3>

                                    <p className="mb-3 text-2xl font-extrabold text-blue-700">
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
                theme="blue"
                title="Comment se déroule l'admission ?"
                intro="Un parcours simple pour vous accompagner du premier contact jusqu'à l'inscription définitive."
                steps={steps}
            />

            <DocumentsSection
                theme="blue"
                documents={documents}
                extrasTitle="Ce que comprend l'accompagnement"
                extras={included}
            />

            <ReasonsSection
                theme="blue"
                title="Pourquoi choisir notre maternelle ?"
                intro="Un environnement pensé pour accompagner l'enfant dans ses premières années de scolarité."
                reasons={reasons}
            />

            <ImportantNote
                theme="blue"
                items={[
                    { text: "Tout paiement donne droit à un reçu exigible." },
                    { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
                    { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
                    { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
                    { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
                ]}
            />

            <AdmissionCta
                theme="blue"
                icon={Baby}
                title="Prêt à commencer l'inscription ?"
                text="Effectuez une pré-inscription ou venez découvrir notre établissement lors d'une visite."
            />

        </div>
    );
}