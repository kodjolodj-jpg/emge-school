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
 * `paragraphs` (après la liste, ou seuls). Le nom, l'adresse et l'e-mail de
 * l'école (Admin > Paramètres) remplacent {school} et {contact}.
 */
export function privacySections({ name, address, email }) {
    const values = {
        // Avec une adresse : « Nom, adresse, est responsable… » ; sans : « Nom est responsable… ».
        school: address ? `${name}, ${address},` : name,
        contact: email || (isEnglish ? "the school's e-mail address" : "l'adresse e-mail de l'école"),
    };
    const fill = (text) => text.replace(/\{(school|contact)\}/g, (match, key) => values[key]);

    return (isEnglish ? ENGLISH : FRENCH).map((section) => ({
        title: section.title,
        intro: section.intro?.map(fill),
        items: section.items?.map(fill),
        paragraphs: section.paragraphs?.map(fill),
    }));
}

/*
 * Textes anglais. Ils sont aussi exportés dans le document Word des
 * traductions : {school} et {contact} sont remplacés par le nom et
 * l'adresse de l'école, et par son e-mail.
 */
const ENGLISH = [
    {
        title: "Who Is Responsible for Your Data",
        paragraphs: [
            "{school} is responsible for the personal data collected through this website. If you have any questions about your personal data, please contact us at {contact}.",
            "This Privacy Policy is based on Togolese Law No. 2019-014 of October 29, 2019, relating to the protection of personal data.",
        ],
    },
    {
        title: "What Information Do We Collect?",
        items: [
            "Pre-registration: Child's first and last name, date of birth, requested school level and class; parent or guardian's name, phone number and e-mail address; your message.",
            "Documents attached to a pre-registration: birth certificate, most recent school reports, passport-size photograph and any other document you choose to submit.",
            "School Visit requests: your name, phone number, e-mail address, child's name, relevant school level, preferred visit date and your message.",
            "Contact form: your name, e-mail address, phone number, subject and message.",
        ],
        paragraphs: [
            "We only collect information necessary to process your request. Fields marked as optional may be left blank.",
        ],
    },
    {
        title: "Why Do We Use Your Information?",
        items: [
            "Review your child's pre-registration application and inform you of our decision.",
            "Arrange and confirm your school visit, and send you reminders.",
            "Respond to your messages.",
            "Allow you to track your application using your reference number and phone number.",
        ],
        paragraphs: [
            "Your data is never sold, rented or used for advertising purposes.",
        ],
    },
    {
        title: "Sensitive documents",
        intro: [
            "The documents you submit, such as birth certificates, school reports, and photographs, concern a minor and therefore receive special protection:",
        ],
        items: [
            "They are stored outside the publicly accessible section of the website;",
            "Only the school management and administrative staff can access them through individual password-protected accounts",
            "They are used exclusively to review your application. They are never published or shared with unauthorized third parties",
            "They are deleted along with the application file at the end of the applicable retention period described below.",
        ],
    },
    {
        title: "Who Can Access Your Data",
        paragraphs: [
            "Authorized school personnel, including school management and administrative staff. Our website hosting provider, which stores the information on our behalf and is not authorized to use it for other purposes. Our email delivery service, which only receives the email address and message content required to deliver communications.",
            "Your information may also be disclosed to public authorities when required by law.",
        ],
    },
    {
        title: "How Long Do We Keep Your Information",
        items: [
            "Pre-registration that do not result in enrolment: 12 months after the admission decision, including all attached documents.",
            "Pre-registration that result in enrolment: the relevant information becomes part of the pupil's school record and is retained throughout the child's education at the school.",
            "School visit requests and contact messages: 12 months after the last communication.",
        ],
    },
    {
        title: "Security",
        paragraphs: [
            "The website uses an encrypted connection (HTTPS). Staff accounts are protected by a password and repeated login attempts are blocked. File validation (file type and size) during document uploads.",
        ],
    },
    {
        title: "Cookies",
        paragraphs: [
            "This website only uses cookies that are necessary for its proper operation: session management, form security and language preferences. We do not use advertising cookies or audience measurement cookies.",
            "Some content and features are provided by external services and are only loaded when you choose to use them: videos (YouTube, Vimeo, Facebook) when you play them, Google Maps when you open the school’s location, Gmail or Outlook when you choose one of these services to contact us. These services are subject to their own privacy policies.",
        ],
    },
    {
        title: "Your Copyrights",
        paragraphs: [
            "You may request to access, correct or delete your personal data and your child's personal data, or object to the processing of your personal information, by writing to {contact}. We will respond within one month. If you are not satisfied with our response, you may refer the matter to Togo's Personal Data Protection Authority (Instance de Protection des Données à Caractère Personnel, IPDCP).",
        ],
    },
    {
        title: "Changes to this Private Policy",
        paragraphs: [
            "This Privacy Policy may be updated from time to time, for example, when new services or website features are introduced. The date of the latest update will be displayed at the top of the page.",
        ],
    },
];

/* Textes français. */
const FRENCH = [
    {
        title: "Qui est responsable de vos données",
        paragraphs: [
            "{school} est responsable des données personnelles recueillies sur ce site. Pour toute question sur vos données, écrivez à {contact}.",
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
            "Préinscription suivie d'une inscription : les informations concernées rejoignent le dossier scolaire de l'élève et sont conservées pendant toute sa scolarité à l'école.",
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
            "Vous pouvez demander à consulter, corriger ou supprimer vos données et celles de votre enfant, ou vous opposer à leur utilisation, en écrivant à {contact}. Nous répondons dans un délai d'un mois. Si notre réponse ne vous satisfait pas, vous pouvez saisir l'Instance de protection des données à caractère personnel du Togo (IPDCP).",
        ],
    },
    {
        title: "Modifications de cette politique",
        paragraphs: [
            "Cette politique peut évoluer, par exemple lors de l'ajout d'un nouveau service. La date de dernière mise à jour figure en haut de la page.",
        ],
    },
];
