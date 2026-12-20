import { isEnglish } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Politique de confidentialité
|--------------------------------------------------------------------------
| Texte de la page /confidentialite, en français et en anglais.
| Pour modifier la politique, il suffit de changer le texte ici, puis la
| date de mise à jour. Le nom, l'adresse et l'e-mail de l'école viennent
| d'Admin > Paramètres.
|
| À faire valider par la direction (et, si possible, un juriste) avant la
| mise en ligne, en particulier les durées de conservation.
*/

export const UPDATED_AT = "2026-12-20";

/**
 * Sections de la politique : `intro` (avant la liste), `items` (liste),
 * `paragraphs` (après la liste, ou seuls). `school` contient le nom, l'adresse et
 * l'e-mail de l'école, tels que saisis dans les paramètres.
 */
export function privacySections({ name, address, email }) {
    const contact = email || (isEnglish ? "the school's e-mail address" : "l'adresse e-mail de l'école");

    if (isEnglish) {
        return [
            {
                title: "Who is responsible for your data",
                paragraphs: [
                    `${name}${address ? `, ${address}` : ""}, is responsible for the personal data collected on this website. For any question about your data, write to ${contact}.`,
                    "This policy follows the Togolese law on the protection of personal data (Law No. 2019-014 of 29 October 2019).",
                ],
            },
            {
                title: "What data we collect",
                items: [
                    "Pre-registration: the child's first and last name, date of birth, cycle and class requested; the parent or guardian's name, phone number and e-mail address; your message.",
                    "Documents attached to a pre-registration: birth certificate, latest report cards, ID photo and any other document you choose to send.",
                    "Visit requests: your name, phone number, e-mail address, the child's name, the cycle concerned, the desired date and your message.",
                    "Contact form: your name, e-mail address, phone number, subject and message.",
                ],
                paragraphs: [
                    "We only ask for what is needed to study your request. Fields marked as optional can be left empty.",
                ],
            },
            {
                title: "Why we use it",
                items: [
                    "To study the pre-registration request and inform you of the decision.",
                    "To organise and confirm your visit, and send you a reminder.",
                    "To answer your messages.",
                    "To let you track your file with its number and your phone number.",
                ],
                paragraphs: [
                    "Your data is never sold, rented or used for advertising.",
                ],
            },
            {
                title: "Sensitive documents",
                intro: [
                    "The documents you send (birth certificate, report cards, photo) concern a minor and receive particular care:",
                ],
                items: [
                    "they are stored outside the public part of the website and can never be opened from a link found on the internet;",
                    "only the school management and secretariat, with a personal password-protected account, can view them;",
                    "they are only used to study the request, and are never published or passed on to third parties;",
                    "they are deleted with the file, at the end of the retention period below.",
                ],
            },
            {
                title: "Who can see your data",
                paragraphs: [
                    "Only the authorised staff of the school (management and secretariat). Our hosting provider stores the data on our behalf, without the right to use it. E-mails are sent through an e-mail delivery service, which only receives the address and the content of the message.",
                    "Data is only passed on to an authority when the law requires it.",
                ],
            },
            {
                title: "How long we keep it",
                items: [
                    "Pre-registration not followed by enrolment: 12 months after the decision, documents included.",
                    "Pre-registration followed by enrolment: the information is added to the pupil's school file, kept for the duration of schooling.",
                    "Visit requests and contact messages: 12 months after the last exchange.",
                ],
            },
            {
                title: "Security",
                paragraphs: [
                    "The website uses an encrypted connection (HTTPS). Staff accounts are protected by a password and repeated login attempts are blocked. Files are checked (type and size) when they are sent.",
                ],
            },
            {
                title: "Cookies",
                paragraphs: [
                    "The website only uses the cookies needed for it to work: the session, form protection and the choice of language. It uses no advertising or audience-measurement cookies.",
                    "Some content comes from other services and only loads when you use it: videos (YouTube, Vimeo, Facebook) when you start them, Google Maps when you open the address, Gmail or Outlook when you choose them to write to us. These services then apply their own policies.",
                ],
            },
            {
                title: "Your rights",
                paragraphs: [
                    `You can ask to see, correct or delete your data and your child's, or object to its use, by writing to ${contact}. We reply within one month. If you are not satisfied with our answer, you can contact the Togolese data protection authority (IPDCP).`,
                ],
            },
            {
                title: "Changes to this policy",
                paragraphs: [
                    "This policy may change, for example when a new service is added. The date of the last update is shown at the top of the page.",
                ],
            },
        ];
    }

    return [
        {
            title: "Qui est responsable de vos données",
            paragraphs: [
                `${name}${address ? `, ${address}` : ""}, est responsable des données personnelles recueillies sur ce site. Pour toute question sur vos données, écrivez à ${contact}.`,
                "Cette politique s'appuie sur la loi togolaise relative à la protection des données à caractère personnel (loi n° 2019-014 du 29 octobre 2019).",
            ],
        },
        {
            title: "Les données que nous recueillons",
            items: [
                "Préinscription : nom et prénom de l'enfant, date de naissance, cycle et classe demandés ; nom, téléphone et e-mail du parent ou du responsable ; votre message.",
                "Pièces jointes à une préinscription : acte de naissance, derniers bulletins, photo d'identité et tout autre document que vous choisissez d'envoyer.",
                "Demande de visite : votre nom, téléphone et e-mail, le nom de l'enfant, le cycle concerné, la date souhaitée et votre message.",
                "Formulaire de contact : votre nom, e-mail, téléphone, l'objet et le message.",
            ],
            paragraphs: [
                "Nous ne demandons que ce qui est utile pour traiter votre demande. Les champs indiqués comme facultatifs peuvent rester vides.",
            ],
        },
        {
            title: "Pourquoi nous les utilisons",
            items: [
                "Étudier la demande de préinscription et vous informer de la décision.",
                "Organiser et confirmer votre visite, et vous envoyer un rappel.",
                "Répondre à vos messages.",
                "Vous permettre de suivre votre dossier avec son numéro et votre téléphone.",
            ],
            paragraphs: [
                "Vos données ne sont jamais vendues, louées ni utilisées à des fins publicitaires.",
            ],
        },
        {
            title: "Les documents sensibles",
            intro: [
                "Les documents que vous envoyez (acte de naissance, bulletins, photo) concernent un mineur et font l'objet d'une attention particulière :",
            ],
            items: [
                "ils sont conservés en dehors de la partie publique du site et ne peuvent jamais être ouverts à partir d'un lien trouvé sur internet ;",
                "seules la direction et le secrétariat de l'école, avec un compte personnel protégé par un mot de passe, peuvent les consulter ;",
                "ils servent uniquement à l'étude de la demande et ne sont jamais publiés ni transmis à des tiers ;",
                "ils sont supprimés avec le dossier, à la fin de la durée de conservation indiquée plus bas.",
            ],
        },
        {
            title: "Qui peut voir vos données",
            paragraphs: [
                "Uniquement le personnel habilité de l'école (direction et secrétariat). Notre hébergeur conserve les données pour notre compte, sans droit de les utiliser. Les e-mails passent par un service d'envoi, qui ne reçoit que l'adresse et le contenu du message.",
                "Les données ne sont transmises à une autorité que lorsque la loi l'exige.",
            ],
        },
        {
            title: "Combien de temps nous les gardons",
            items: [
                "Préinscription non suivie d'une inscription : 12 mois après la décision, pièces jointes comprises.",
                "Préinscription suivie d'une inscription : les informations rejoignent le dossier scolaire de l'élève, conservé pendant sa scolarité.",
                "Demandes de visite et messages de contact : 12 mois après le dernier échange.",
            ],
        },
        {
            title: "Sécurité",
            paragraphs: [
                "Le site utilise une connexion chiffrée (HTTPS). Les comptes du personnel sont protégés par un mot de passe et les tentatives de connexion répétées sont bloquées. Les fichiers sont contrôlés (type et taille) à l'envoi.",
            ],
        },
        {
            title: "Cookies",
            paragraphs: [
                "Le site n'utilise que les cookies nécessaires à son fonctionnement : la session, la protection des formulaires et le choix de la langue. Il n'utilise aucun cookie publicitaire ni de mesure d'audience.",
                "Certains contenus viennent d'autres services et ne se chargent que si vous les utilisez : les vidéos (YouTube, Vimeo, Facebook) quand vous les lancez, Google Maps quand vous ouvrez l'adresse, Gmail ou Outlook quand vous les choisissez pour nous écrire. Ces services appliquent alors leur propre politique.",
            ],
        },
        {
            title: "Vos droits",
            paragraphs: [
                `Vous pouvez demander à consulter, corriger ou supprimer vos données et celles de votre enfant, ou vous opposer à leur utilisation, en écrivant à ${contact}. Nous répondons dans un délai d'un mois. Si notre réponse ne vous satisfait pas, vous pouvez saisir l'Instance de protection des données à caractère personnel du Togo (IPDCP).`,
            ],
        },
        {
            title: "Modifications de cette politique",
            paragraphs: [
                "Cette politique peut évoluer, par exemple lors de l'ajout d'un nouveau service. La date de dernière mise à jour figure en haut de la page.",
            ],
        },
    ];
}
