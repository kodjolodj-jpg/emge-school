import { Baby, BookOpen, GraduationCap, Heart, Languages, Lightbulb, Sparkles, Target, Trophy, Users } from "lucide-react";
import { t } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Contenu des pages d'admission, par cycle
|--------------------------------------------------------------------------
| Étapes, documents, atouts, conditions de paiement et appel final.
| Pour modifier un texte, il suffit de le changer ici : la mise en page
| (components/AdmissionSections.jsx) est commune aux trois cycles.
| Les montants et horaires, eux, se gèrent dans Admin > Tarifs.
*/

export const ADMISSIONS = {
    maternelle: {
        theme: "blue",
        steps: {
            title: t("Comment se déroule l'admission ?"),
            intro: t(
                "Un parcours simple pour vous accompagner du premier contact jusqu'à l'inscription définitive."
            ),
            items: [
                {
                    number: "01",
                    title: t("Pré-inscription"),
                    description:
                        t(
                            "Remplissez le formulaire en ligne avec les premières informations concernant l'enfant."
                        ),
                },
                {
                    number: "02",
                    title: t("Étude du dossier"),
                    description:
                        t(
                            "L'administration examine les informations transmises et les pièces nécessaires à l'inscription."
                        ),
                },
                {
                    number: "03",
                    title: t("Entretien ou visite"),
                    description:
                        t(
                            "Une rencontre peut être organisée pour vous présenter notre école et répondre à toutes vos questions."
                        ),
                },
                {
                    number: "04",
                    title: t("Confirmation"),
                    description:
                        t(
                            "L'inscription devient définitive après validation du dossier et règlement des frais requis."
                        ),
                },
            ],
        },
        documents: [
            t(
                "Une (1) copie légalisée de l'acte de naissance ou un Jugement Supplétif légalisé (Dossier scolaire) pour tout le cycle"
            ),
            t("Un (01) certificat de scolarité"),
            t(
                "Les bulletins de notes de l'année écoulée (sauf pour enfant entrant en Maternelle 1)"
            ),
            t("Un carnet de correspondance (à payer à l'inscription)"),
            t("Une (1) chemise dossier à rabat"),
            t("Un (1) carnet de santé"),
            t("Deux (2) photos d'identité récentes"),
        ],
        extras: {
            title: t("Ce que comprend l'accompagnement"),
            items: [
                {
                    icon: BookOpen,
                    title: t("Accompagnement pédagogique"),
                    text: t("Un suivi adapté à l'âge et au rythme de chaque enfant."),
                },
                {
                    icon: Sparkles,
                    title: t("Activités d'éveil"),
                    text: t("Jeux éducatifs, activités créatives et expression artistique."),
                },
                {
                    icon: Users,
                    title: t("Vie en communauté"),
                    text: t("Apprentissage du vivre-ensemble, de l'autonomie et du respect."),
                },
                {
                    icon: Heart,
                    title: t("Cadre bienveillant"),
                    text: t("Un environnement sûr et accueillant, pensé avec soin pour le bien-être des enfants."),
                },
            ],
        },
        reasons: {
            title: t("Pourquoi choisir notre maternelle ?"),
            intro: t(
                "Un environnement pensé pour accompagner l'enfant dans ses premières années de scolarité."
            ),
            items: [
                t("Classes adaptées à la petite enfance"),
                t("Encadrement attentif et personnalisé"),
                t("Initiation progressive au français et à l'anglais"),
                t("Activités éducatives et ludiques"),
                t("Développement de l'autonomie"),
                t("Communication régulière avec les parents"),
            ],
        },
        notes: [
            { text: t("Tout paiement donne droit à un reçu exigible.") },
            { text: t(
                "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues."
            ) },
            { text: t(
                "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé."
            ) },
            { text: t(
                "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant."
            ), strong: true },
            { text: t("Seul le Secrétariat est habilité à encaisser les frais de scolarité.") },
        ],
        cta: {
            icon: Baby,
            title: t("Prêt à commencer l'inscription ?"),
            text: t(
                "Effectuez une pré-inscription ou venez découvrir notre établissement lors d'une visite."
            ),
        },
    },
    primaire: {
        theme: "green",
        steps: {
            title: t("Les étapes de l'admission"),
            intro: t(
                "Un processus simple et progressif pour préparer sereinement l'arrivée de votre enfant."
            ),
            items: [
                {
                    number: "01",
                    title: t("Pré-inscription"),
                    description:
                        t(
                            "Renseignez les informations concernant l'élève, son niveau souhaité et son parcours scolaire."
                        ),
                },
                {
                    number: "02",
                    title: t("Étude du dossier"),
                    description:
                        t(
                            "L'administration vérifie les documents fournis et le parcours scolaire de l'élève."
                        ),
                },
                {
                    number: "03",
                    title: t("Évaluation si nécessaire"),
                    description:
                        t(
                            "Selon le niveau demandé, une courte évaluation peut être proposée afin de mieux connaître les acquis de l'élève."
                        ),
                },
                {
                    number: "04",
                    title: t("Admission définitive"),
                    description:
                        t(
                            "Après validation du dossier, l'inscription est finalisée selon les modalités communiquées par l'établissement."
                        ),
                },
            ],
        },
        documents: [
            t("Une (1) copie légalisée de l'acte de naissance"),
            t(
                "Une (01) copie du dernier bulletin trimestriel ou toute autre pièce justifiant le passage dans la classe demandée"
            ),
            t("Un (1) certificat de scolarité"),
            t(
                "Une (1) attestation de succès en fin de cycle Maternelle pour la classe de CP1"
            ),
            t("Les bulletins de notes de l'année écoulée"),
            t("Une (1) chemise dossier à rabat"),
            t("Un carnet de correspondance (à payer à l'inscription)"),
            t("Un (1) carnet de santé"),
            t("Un (1) certificat médical en cas de dispense"),
            t("Deux (2) photos d'identité récentes"),
        ],
        extras: {
            title: t("Un parcours scolaire complet"),
            items: [
                {
                    icon: BookOpen,
                    title: t("Suivi pédagogique"),
                    text: t(
                        "Un accompagnement régulier pour consolider les apprentissages fondamentaux."
                    ),
                },
                {
                    icon: Languages,
                    title: t("Enseignement bilingue"),
                    text: t(
                        "Une pratique progressive du français et de l'anglais adaptée au niveau des élèves."
                    ),
                },
                {
                    icon: Trophy,
                    title: t("Activités sportives"),
                    text: t(
                        "Des activités favorisant la santé, l'esprit d'équipe et le dépassement de soi."
                    ),
                },
                {
                    icon: Users,
                    title: t("Développement personnel"),
                    text: t(
                        "Autonomie, responsabilité, coopération et confiance en soi sont encouragées."
                    ),
                },
            ],
        },
        reasons: {
            title: t("Pourquoi choisir notre cycle primaire ?"),
            intro: t(
                "Une formation qui associe apprentissages fondamentaux, autonomie, ouverture et épanouissement."
            ),
            items: [
                t("Suivi pédagogique régulier et personnalisé"),
                t("Enseignement bilingue français-anglais"),
                t("Développement de l'autonomie et de la responsabilité"),
                t("Activités sportives, culturelles et artistiques"),
                t("Un environnement d'apprentissage structuré et sûr"),
                t("Préparation progressive à l'entrée au collège"),
            ],
        },
        notes: [
            { text: t(
                "Les candidats à l'examen du CEPD devront solder leur scolarité avant l'envoi de leur dossier. Ils devront également fournir les enveloppes timbrées et toute autre pièce exigée dans la constitution des dossiers d'examen."
            ), strong: true },
            { text: t(
                "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant."
            ), strong: true },
            { text: t("Tout paiement donne droit à un reçu exigible.") },
            { text: t(
                "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues."
            ) },
            { text: t(
                "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé."
            ) },
            { text: t("Seul le Secrétariat est habilité à encaisser les frais de scolarité.") },
        ],
        cta: {
            icon: GraduationCap,
            title: t("Préparez la prochaine étape du parcours de votre enfant"),
            text: t(
                "Commencez votre demande de pré-inscription ou venez découvrir notre environnement scolaire lors d'une visite."
            ),
        },
    },
    college: {
        theme: "indigo",
        steps: {
            title: t("Comment se déroule l'admission ?"),
            intro: t(
                "Quatre étapes pour accompagner les familles jusqu'à l'inscription définitive."
            ),
            items: [
                {
                    number: "01",
                    title: t("Pré-inscription"),
                    description:
                        t(
                            "Renseignez les informations concernant l'élève, son niveau et son parcours scolaire."
                        ),
                },
                {
                    number: "02",
                    title: t("Étude du dossier"),
                    description:
                        t(
                            "L'administration examine le parcours académique et les documents fournis."
                        ),
                },
                {
                    number: "03",
                    title: t("Évaluation"),
                    description:
                        t(
                            "Une évaluation peut être organisée afin de déterminer le niveau et les acquis de l'élève."
                        ),
                },
                {
                    number: "04",
                    title: t("Admission définitive"),
                    description:
                        t(
                            "Après validation, l'inscription est finalisée selon les modalités de l'établissement."
                        ),
                },
            ],
        },
        documents: [
            t("Une (1) copie légalisée de l'acte de naissance"),
            t("Une (1) copie légalisée du relevé du CEPD"),
            t(
                "Une (01) copie légalisée des bulletins de notes de l'année précédente (5e à 4e)"
            ),
            t("Un (1) certificat de scolarité"),
            t("Une (1) chemise dossier à rabat"),
            t("Un carnet de correspondance (à payer à l'inscription)"),
            t("Un (1) carnet de santé"),
            t("Un (1) certificat médical en cas de dispense"),
            t("Deux (2) photos d'identité récentes"),
        ],
        extras: {
            title: t("Plus qu'un enseignement"),
            items: [
                {
                    icon: BookOpen,
                    title: t("Excellence académique"),
                    text: t(
                        "Un enseignement structuré permettant de consolider les connaissances et les méthodes de travail."
                    ),
                },
                {
                    icon: Languages,
                    title: t("Ouverture linguistique"),
                    text: t(
                        "Le français et l'anglais occupent une place importante dans le parcours des élèves."
                    ),
                },
                {
                    icon: Target,
                    title: t("Orientation"),
                    text: t(
                        "Un accompagnement progressif pour aider chaque élève à réfléchir à son parcours futur."
                    ),
                },
                {
                    icon: Lightbulb,
                    title: t("Esprit critique"),
                    text: t(
                        "Les élèves sont encouragés à analyser, argumenter, expérimenter et développer leur curiosité."
                    ),
                },
            ],
        },
        reasons: {
            title: t("Pourquoi choisir notre collège ?"),
            intro: t(
                "Un environnement conçu pour accompagner les élèves dans une période essentielle de leur parcours."
            ),
            items: [
                t("Encadrement pédagogique rigoureux"),
                t("Suivi régulier des résultats scolaires"),
                t("Enseignement bilingue français-anglais"),
                t("Développement de l'autonomie"),
                t("Activités sportives, scientifiques et culturelles"),
                t("Préparation à la poursuite des études"),
            ],
        },
        notes: [
            { text: t(
                "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant."
            ), strong: true },
            { text: t("Tout paiement donne droit à un reçu exigible.") },
            { text: t(
                "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues."
            ) },
            { text: t(
                "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé."
            ) },
            { text: t("Seul le Secrétariat est habilité à encaisser les frais de scolarité.") },
        ],
        cta: {
            icon: GraduationCap,
            title: t("Préparons ensemble la prochaine étape"),
            text: t(
                "Commencez la pré-inscription de votre enfant ou venez découvrir notre collège et rencontrer notre équipe pédagogique."
            ),
        },
    },
};
