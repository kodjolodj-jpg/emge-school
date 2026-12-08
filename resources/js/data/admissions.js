import { Baby, BookOpen, GraduationCap, Heart, Languages, Lightbulb, Sparkles, Target, Trophy, Users } from "lucide-react";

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
            title: "Comment se déroule l'admission ?",
            intro: "Un parcours simple pour vous accompagner du premier contact jusqu'à l'inscription définitive.",
            items: [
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
            ],
        },
        documents: [
            "Une (1) copie légalisée de l'acte de naissance ou un Jugement Supplétif légalisé (Dossier scolaire) pour tout le cycle",
            "Un (01) certificat de scolarité",
            "Les bulletins de notes de l'année écoulée (sauf pour enfant entrant en Maternelle 1)",
            "Un carnet de correspondance (à payer à l'inscription)",
            "Une (1) chemise dossier à rabat",
            "Un (1) carnet de santé",
            "Deux (2) photos d'identité récentes",
        ],
        extras: {
            title: "Ce que comprend l'accompagnement",
            items: [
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
            ],
        },
        reasons: {
            title: "Pourquoi choisir notre maternelle ?",
            intro: "Un environnement pensé pour accompagner l'enfant dans ses premières années de scolarité.",
            items: [
                "Classes adaptées à la petite enfance",
                "Encadrement attentif et personnalisé",
                "Apprentissage progressif du français et de l'anglais",
                "Activités éducatives et ludiques",
                "Développement de l'autonomie",
                "Communication régulière avec les parents",
            ],
        },
        notes: [
            { text: "Tout paiement donne droit à un reçu exigible." },
            { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
            { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
            { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
            { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
        ],
        cta: {
            icon: Baby,
            title: "Prêt à commencer l'inscription ?",
            text: "Effectuez une pré-inscription ou venez découvrir notre établissement lors d'une visite.",
        },
    },
    primaire: {
        theme: "green",
        steps: {
            title: "Les étapes de l'admission",
            intro: "Un processus simple et progressif pour préparer sereinement l'arrivée de votre enfant.",
            items: [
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
            ],
        },
        documents: [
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
        ],
        extras: {
            title: "Un parcours scolaire complet",
            items: [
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
            ],
        },
        reasons: {
            title: "Pourquoi choisir notre cycle primaire ?",
            intro: "Une formation qui associe apprentissages fondamentaux, autonomie, ouverture et épanouissement.",
            items: [
                "Suivi pédagogique régulier et personnalisé",
                "Enseignement bilingue français-anglais",
                "Développement de l'autonomie et de la responsabilité",
                "Activités sportives, culturelles et artistiques",
                "Environnement scolaire structuré et sécurisé",
                "Préparation progressive à l'entrée au collège",
            ],
        },
        notes: [
            { text: "Les candidats à l'examen du CEPD devront solder leur scolarité avant l'envoi de leur dossier. Ils devront également fournir les enveloppes timbrées et toute autre pièce exigée dans la constitution des dossiers d'examen.", strong: true },
            { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au plus tard le 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
            { text: "Tout paiement donne droit à un reçu exigible." },
            { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
            { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
            { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
        ],
        cta: {
            icon: GraduationCap,
            title: "Préparez la prochaine étape du parcours de votre enfant",
            text: "Commencez votre demande de pré-inscription ou venez découvrir notre environnement scolaire lors d'une visite.",
        },
    },
    college: {
        theme: "indigo",
        steps: {
            title: "Comment se déroule l'admission ?",
            intro: "Quatre étapes pour accompagner les familles jusqu'à l'inscription définitive.",
            items: [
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
            ],
        },
        documents: [
            "Une (1) copie légalisée de l'acte de naissance",
            "Une (1) copie légalisée du relevé du CEPD",
            "Une (01) copie légalisée des bulletins de notes de l'année précédente (5e à 4e)",
            "Un (1) certificat de scolarité",
            "Une (1) chemise dossier à rabat",
            "Un carnet de correspondance (à payer à l'inscription)",
            "Un (1) carnet de santé",
            "Un (1) certificat médical en cas de dispense",
            "Deux (2) photos d'identité récentes",
        ],
        extras: {
            title: "Plus qu'un enseignement",
            items: [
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
            ],
        },
        reasons: {
            title: "Pourquoi choisir notre collège ?",
            intro: "Un environnement conçu pour accompagner les élèves dans une période essentielle de leur parcours.",
            items: [
                "Encadrement pédagogique rigoureux",
                "Suivi régulier des résultats scolaires",
                "Enseignement bilingue français-anglais",
                "Développement de l'autonomie",
                "Activités sportives, scientifiques et culturelles",
                "Préparation à la poursuite des études",
            ],
        },
        notes: [
            { text: "Les trente (30) premiers parents qui s'acquitteront de l'intégralité des frais en une seule fois au 30 octobre 2026, recevront gratuitement un uniforme ou une tenue de sport pour leur enfant.", strong: true },
            { text: "Tout paiement donne droit à un reçu exigible." },
            { text: "Une note de rappel sera envoyée aux parents en cas de non-respect des échéances et passé ce délai, l'élève sera purement et simplement renvoyé et ne pourra reprendre les cours qu'après règlement intégral des sommes dues." },
            { text: "Toute somme versée reste définitivement acquise au Complexe. Les frais d'inscription ne sont pas remboursables en cas d'annulation d'inscription ou de départ anticipé." },
            { text: "Seul le Secrétariat est habilité à encaisser les frais de scolarité." },
        ],
        cta: {
            icon: GraduationCap,
            title: "Préparons ensemble la prochaine étape",
            text: "Commencez la pré-inscription de votre enfant ou venez découvrir notre collège et rencontrer notre équipe pédagogique.",
        },
    },
};
