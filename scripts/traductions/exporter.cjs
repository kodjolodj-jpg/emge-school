/*
|--------------------------------------------------------------------------
| Export des textes anglais du site vers un document Word modifiable
|--------------------------------------------------------------------------
| node scripts/traductions/exporter.cjs
|
| Produit, dans docs/traductions :
|  - textes-anglais-du-site.docx : un tableau par partie du site, avec un
|    identifiant, le texte français (référence) et le texte anglais (à modifier) ;
|  - textes.json : la correspondance identifiant -> texte, utilisée par
|    importer.py pour réappliquer les modifications du document au code.
|
| Sources : resources/js/i18n/en.json (site), lang/en.json (e-mails et
| messages du serveur) et resources/js/data/confidentialite.js (politique).
| Nécessite le paquet npm « docx » (npm install --no-save docx).
*/

const fs = require("fs");
const path = require("path");

let docx;
try {
    docx = require("docx");
} catch {
    console.error("Le paquet « docx » est introuvable : lancez d'abord  npm install --no-save docx");
    process.exit(1);
}

const ROOT = path.resolve(__dirname, "../..");
const OUT = path.join(ROOT, "docs/traductions");
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

/* ------------------------------------------------------------------ */
/* Parties du site : fichier source -> titre de section                 */
/* ------------------------------------------------------------------ */

const SITE_SECTIONS = [
    ["Barre de navigation", ["Components/Navbar.jsx", "Layouts/MainLayout.jsx", "Components/LanguageSwitch.jsx"]],
    ["Pied de page", ["Components/Footer.jsx"]],
    ["Accueil", ["Pages/Home.jsx", "Components/Hero.jsx", "Components/AboutSection.jsx", "Components/FounderMessage.jsx", "Components/EventSlider.jsx"]],
    ["Nos cycles", ["Pages/Cycles.jsx"]],
    ["Admissions et frais de scolarité", ["Pages/Admissions.jsx", "Pages/AdmissionMaternelle.jsx", "Pages/AdmissionPrimaire.jsx", "Pages/AdmissionCollege.jsx", "Components/AdmissionSections.jsx", "data/admissions.js", "Components/FeesGrid.jsx", "lib/tarifs.js"]],
    ["Actualités", ["Pages/Actualites.jsx", "Pages/ActualiteShow.jsx"]],
    ["Événements", ["Pages/Evenements.jsx", "Pages/EvenementShow.jsx", "Components/EventCard.jsx"]],
    ["Médias (photos et vidéos)", ["Pages/Medias.jsx", "Components/VideoGallery.jsx"]],
    ["Visite virtuelle", ["Pages/VisiteVirtuelle.jsx", "Components/Panorama360.jsx"]],
    ["Prise de rendez-vous (visite de l'école)", ["Pages/Visite.jsx", "Components/SlotPicker.jsx"]],
    ["Préinscription", ["Pages/Preinscription.jsx"]],
    ["Suivi de dossier", ["Pages/Suivi.jsx"]],
    ["Contact", ["Pages/Contact.jsx", "Components/ContactSection.jsx", "Components/ContactAction.jsx"]],
    ["Formulaires (éléments communs)", ["Components/PublicForm.jsx"]],
    ["Page Politique de confidentialité (titres)", ["Pages/Confidentialite.jsx"]],
    ["Titres des onglets et descriptions pour les moteurs de recherche", ["Components/PageMeta.jsx"]],
    ["Petits éléments communs (pagination, messages, retour en haut)", ["Components/PageHero.jsx", "Components/Pagination.jsx", "Components/ScrollToTop.jsx", "Components/FlashMessages.jsx", "lib/i18n.js"]],
];

const SERVER_SECTIONS = [
    ["E-mail : confirmation de préinscription", ["app/Mail/PreinscriptionConfirmationMail.php", "resources/views/emails/preinscription-confirmation.blade.php"]],
    ["E-mail : pièces manquantes", ["app/Mail/PreinscriptionIncompleteMail.php", "resources/views/emails/preinscription-incomplete.blade.php"]],
    ["E-mail : décision sur la préinscription", ["app/Mail/PreinscriptionDecisionMail.php", "resources/views/emails/preinscription-decision.blade.php"]],
    ["E-mail : demande de visite reçue", ["app/Mail/VisiteConfirmationMail.php", "resources/views/emails/visite-confirmation.blade.php"]],
    ["E-mail : visite confirmée", ["app/Mail/VisiteConfirmeeMail.php", "resources/views/emails/visite-confirmee.blade.php"]],
    ["E-mail : réponse à un message", ["app/Mail/ContactMessageReplyMail.php", "resources/views/emails/contact-message-reply.blade.php"]],
    ["E-mails (éléments communs)", ["resources/views/emails/layout.blade.php", "resources/views/emails/partials/suivi.blade.php"]],
    ["Messages affichés après l'envoi d'un formulaire", ["app/Http/Controllers/PreinscriptionController.php", "app/Http/Controllers/VisiteController.php", "app/Http/Controllers/ContactMessageController.php", "app/Http/Controllers/SuiviController.php", "app/Http/Middleware/Honeypot.php", "app/Support/PreinscriptionFiles.php"]],
    ["Libellés (types de documents, statuts, créneaux)", ["app/Models/Preinscription.php", "app/Models/PreinscriptionDocument.php", "app/Models/VisitSlot.php", "app/Providers/AppServiceProvider.php"]],
];

/*
 * Textes du site qui ne sont pas écrits dans les pages : ils viennent de
 * valeurs choisies dans l'administration (catégories) ou des tarifs par
 * défaut, et sont traduits à l'affichage.
 */
const DYNAMIC_SOURCES = [
    ["Catégories et libellés choisis dans l'administration", ["resources/js/Pages/Admin", "resources/js/Components/admin", "app/Http/Controllers/Admin", "app/Models", "database/seeders"]],
    ["Frais, tranches de paiement et horaires (valeurs par défaut)", ["config/tarifs.php"]],
];

function filesUnder(target) {
    const full = path.join(ROOT, target);
    if (!fs.existsSync(full)) return [];
    if (fs.statSync(full).isFile()) return [full];
    return fs.readdirSync(full, { withFileTypes: true }).flatMap((e) => filesUnder(path.join(target, e.name)));
}

/* Ordre d'apparition d'un texte dans un fichier (pour garder l'ordre de la page) */
function positionIn(content, text) {
    const literals = [JSON.stringify(text), `'${text.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`, `\`${text}\``];
    const found = literals.map((literal) => content.indexOf(literal)).filter((index) => index >= 0);
    return found.length ? Math.min(...found) : -1;
}

/**
 * Range chaque texte dans la partie du site où il apparaît. Un texte
 * présent dans plusieurs parties va dans « Textes communs ».
 */
function classify(dictionary, sections, base, prefix) {
    const files = sections.flatMap(([title, list], order) =>
        list.map((file) => ({ title, order, file, content: fs.existsSync(path.join(ROOT, base, file)) ? read(path.join(base, file)) : "" }))
    );

    const groups = new Map(sections.map(([title]) => [title, []]));
    const common = [];
    const other = [];

    Object.entries(dictionary).forEach(([fr, en], index) => {
        const hits = files
            .map((f) => ({ ...f, pos: positionIn(f.content, fr) }))
            .filter((f) => f.pos >= 0);
        const titles = [...new Set(hits.map((h) => h.title))];
        const entry = { source: prefix, key: fr, fr, en, index };

        if (titles.length === 1) {
            const first = hits[0];
            groups.get(titles[0]).push({ ...entry, sort: [first.order, files.indexOf(files.find((f) => f.file === first.file)), first.pos] });
        } else if (titles.length > 1) {
            common.push({ ...entry, where: titles, sort: [index] });
        } else {
            other.push({ ...entry, sort: [index] });
        }
    });

    const bySort = (a, b) => {
        for (let i = 0; i < Math.max(a.sort.length, b.sort.length); i++) {
            const d = (a.sort[i] ?? 0) - (b.sort[i] ?? 0);
            if (d) return d;
        }
        return 0;
    };

    return { groups, common: common.sort(bySort), other: other.sort(bySort), sortGroups: () => groups.forEach((list) => list.sort(bySort)) };
}

/*
 * Répartit les textes non trouvés dans les pages. Ceux qui ne figurent
 * nulle part dans le code restent exportés : ce peuvent être d'anciennes
 * catégories encore enregistrées dans la base, traduites à l'affichage.
 */
function splitDynamic(rows) {
    const sources = DYNAMIC_SOURCES.map(([title, targets]) => ({ title, contents: targets.flatMap(filesUnder).map((f) => fs.readFileSync(f, "utf8")), rows: [] }));
    const unused = [];
    rows.forEach((row) => {
        const source = sources.find((src) => src.contents.some((content) => positionIn(content, row.fr) >= 0));
        (source ? source.rows : unused).push(row);
    });
    return { sections: sources.map(({ title, rows: list }) => ({ title, rows: list })), unused };
}

/* ------------------------------------------------------------------ */
/* Politique de confidentialité                                         */
/* ------------------------------------------------------------------ */

/*
 * Lit un tableau de sections écrit en JavaScript (clés sans guillemets,
 * textes entre guillemets doubles, virgules finales) sans exécuter de code :
 * il est converti en JSON puis analysé.
 */
function readSections(content, name) {
    const start = content.indexOf(`const ${name} = [`);
    const end = content.indexOf("\n];", start);
    if (start < 0 || end < 0) {
        throw new Error(`Tableau ${name} introuvable dans confidentialite.js`);
    }
    const literal = content
        .slice(content.indexOf("[", start), end + 2)
        .replace(/^([ \t]*)(\w+):/gm, '$1"$2":')
        .replace(/,(\s*[\]}])/g, "$1");
    return JSON.parse(literal);
}

function privacyEntries() {
    const content = read("resources/js/data/confidentialite.js");
    const ENGLISH = readSections(content, "ENGLISH");
    const FRENCH = readSections(content, "FRENCH");
    const entries = [];

    ENGLISH.forEach((section, s) => {
        const frSection = FRENCH[s] ?? {};
        const push = (en, fr) => entries.push({ source: "confidentialite", key: en, fr: fr ?? "", en });
        push(section.title, frSection.title);
        ["intro", "items", "paragraphs"].forEach((part) =>
            (section[part] ?? []).forEach((text, i) => push(text, frSection[part]?.[i]))
        );
    });

    const englishBlock = content.slice(content.indexOf("const ENGLISH = ["), content.indexOf("const FRENCH = ["));
    entries.forEach(({ en }) => {
        const count = englishBlock.split(JSON.stringify(en)).length - 1;
        if (count !== 1) {
            throw new Error(`Texte de la politique présent ${count} fois, il doit être unique : ${en}`);
        }
    });

    return entries;
}

/* ------------------------------------------------------------------ */
/* Assemblage                                                           */
/* ------------------------------------------------------------------ */

const site = classify(JSON.parse(read("resources/js/i18n/en.json")), SITE_SECTIONS, "resources/js", "site");
site.sortGroups();
const dynamic = splitDynamic(site.other);
const server = classify(JSON.parse(read("lang/en.json")), SERVER_SECTIONS, "", "serveur");
server.sortGroups();

const parts = [
    {
        title: "Partie 1. Textes des pages du site",
        sections: [
            ...[...site.groups].map(([title, rows]) => ({ title, rows })),
            { title: "Textes communs à plusieurs pages", rows: site.common, showWhere: true },
            ...dynamic.sections,
            { title: "Autres libellés (anciennes catégories ou textes rarement affichés)", rows: dynamic.unused },
        ],
    },
    {
        title: "Partie 2. Politique de confidentialité",
        sections: [{ title: "Texte complet de la politique", rows: privacyEntries() }],
    },
    {
        title: "Partie 3. E-mails envoyés aux familles et messages du serveur",
        sections: [
            ...[...server.groups].map(([title, rows]) => ({ title, rows })),
            { title: "Textes communs à plusieurs e-mails ou messages", rows: server.common, showWhere: true },
            { title: "Autres messages", rows: server.other },
        ],
    },
];

const PREFIX = { site: "S", confidentialite: "C", serveur: "M" };
const counters = { S: 0, C: 0, M: 0 };
const mapping = {};

parts.forEach((part) =>
    part.sections.forEach((section) =>
        section.rows.forEach((row) => {
            const letter = PREFIX[row.source];
            row.id = `${letter}-${String(++counters[letter]).padStart(4, "0")}`;
            mapping[row.id] = { source: row.source, key: row.key, en: row.en };
        })
    )
);

/* ------------------------------------------------------------------ */
/* Document Word                                                        */
/* ------------------------------------------------------------------ */

const { AlignmentType, BorderStyle, Document, Footer, HeadingLevel, Packer, PageNumber, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } = docx;

const FONT = "Times New Roman";
const WIDTHS = [1050, 4300, 4288];
const TABLE_WIDTH = WIDTHS.reduce((a, b) => a + b, 0);
const border = { style: BorderStyle.SINGLE, size: 4, color: "000000" };
const borders = { top: border, bottom: border, left: border, right: border };

const text = (value, options = {}) => new TextRun({ text: value, font: FONT, size: 22, color: "000000", ...options });
const para = (value, options = {}) =>
    new Paragraph({ alignment: AlignmentType.JUSTIFIED, spacing: { after: 120, line: 276 }, children: [text(value)], ...options });

const cell = (paragraphs, width) =>
    new TableCell({ width: { size: width, type: WidthType.DXA }, borders, margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: paragraphs });

/* Une cellule par ligne de texte (les retours à la ligne deviennent des paragraphes) */
const lines = (value, options = {}) =>
    String(value || "")
        .split("\n")
        .map((line) => new Paragraph({ spacing: { after: 0 }, children: [text(line, options)] }));

function sectionTable(section) {
    const header = new TableRow({
        tableHeader: true,
        children: ["Réf.", "Texte français (référence, ne pas modifier)", "Texte anglais (à modifier)"].map((label, i) =>
            cell([new Paragraph({ children: [text(label, { bold: true })] })], WIDTHS[i])
        ),
    });

    const rows = section.rows.map((row) => {
        const french = lines(row.fr, { italics: false });
        if (section.showWhere && row.where) {
            french.push(new Paragraph({ spacing: { before: 60, after: 0 }, children: [text(`Pages : ${row.where.join(", ")}`, { italics: true, size: 18 })] }));
        }
        return new TableRow({
            cantSplit: true,
            children: [cell([new Paragraph({ children: [text(row.id, { size: 18 })] })], WIDTHS[0]), cell(french, WIDTHS[1]), cell(lines(row.en), WIDTHS[2])],
        });
    });

    return new Table({ width: { size: TABLE_WIDTH, type: WidthType.DXA }, columnWidths: WIDTHS, rows: [header, ...rows] });
}

const total = Object.keys(mapping).length;
const today = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

const intro = [
    new Paragraph({ heading: HeadingLevel.TITLE, children: [text("Textes anglais du site", { size: 40, bold: true })] }),
    para(`Complexe Scolaire Bilingue E.M.G.E. Document généré le ${today}, ${total} textes.`),
    new Paragraph({ heading: HeadingLevel.HEADING_1, children: [text("Comment utiliser ce document", { size: 30, bold: true })] }),
    para("Ce document réunit tous les textes de la version anglaise du site : titres, boutons, textes des pages, messages des formulaires, e-mails envoyés aux familles et politique de confidentialité. Chaque tableau correspond à une partie du site, dans l'ordre où les textes apparaissent à l'écran."),
    para("Pour modifier un texte, changez uniquement la troisième colonne, « Texte anglais ». La deuxième colonne donne le texte français correspondant, pour vous aider à vous repérer ; elle n'est pas reprise sur le site."),
    para("Merci de respecter les règles suivantes, pour que les modifications puissent être appliquées automatiquement :"),
    para("Ne changez jamais la colonne « Réf. » (la référence de chaque texte) et ne supprimez, n'ajoutez ni ne déplacez aucune ligne ou tableau."),
    para("Conservez tels quels les éléments entre accolades, comme {v0}, {count}, {school} ou {contact}, ainsi que les mots précédés de deux-points, comme :name. Ils sont remplacés sur le site par une valeur (un nom, un nombre, une date). Vous pouvez les déplacer dans la phrase, mais pas les traduire ni les supprimer."),
    para("Les retours à la ligne sont conservés seulement là où le texte d'origine en contient déjà. Ailleurs, écrivez le texte sur une seule ligne."),
    para("Le suivi des modifications de Word peut être utilisé : seules les modifications acceptées ou en attente sont reprises, le texte barré est ignoré."),
    para("Une fois les modifications terminées, enregistrez le document au format Word (.docx) et renvoyez-le. Seules les lignes modifiées seront appliquées au site."),
    para("Les contenus saisis dans l'espace d'administration (actualités, événements, tarifs, paramètres) ne figurent pas dans ce document : leur version anglaise se modifie directement dans l'administration."),
];

const body = parts.flatMap((part) => [
    new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: true, children: [text(part.title, { size: 30, bold: true })] }),
    ...part.sections
        .filter((section) => section.rows.length)
        .flatMap((section) => [
            new Paragraph({ heading: HeadingLevel.HEADING_2, children: [text(`${section.title} (${section.rows.length})`, { size: 26, bold: true })] }),
            sectionTable(section),
            new Paragraph({ spacing: { after: 120 }, children: [] }),
        ]),
]);

const doc = new Document({
    creator: "Complexe Scolaire Bilingue E.M.G.E.",
    title: "Textes anglais du site",
    styles: {
        default: { document: { run: { font: FONT, size: 22, color: "000000" } } },
        paragraphStyles: [
            { id: "Title", name: "Title", basedOn: "Normal", run: { font: FONT, size: 40, bold: true, color: "000000" }, paragraph: { spacing: { before: 0, after: 200 }, keepNext: true } },
            { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 30, bold: true, color: "000000" }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
            { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { font: FONT, size: 26, bold: true, color: "000000" }, paragraph: { spacing: { before: 240, after: 120 }, keepNext: true, outlineLevel: 1 } },
        ],
    },
    sections: [
        {
            properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
            footers: {
                default: new Footer({
                    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [text("Page ", { size: 18 }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: "000000" })] })],
                }),
            },
            children: [...intro, ...body],
        },
    ],
});

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "textes.json"), JSON.stringify(mapping, null, 2) + "\n");
Packer.toBuffer(doc).then((buffer) => {
    fs.writeFileSync(path.join(OUT, "textes-anglais-du-site.docx"), buffer);
    const summary = parts.map((p) => `${p.title} : ${p.sections.reduce((n, s) => n + s.rows.length, 0)}`).join("\n");
    console.log(`${total} textes exportés dans ${OUT}\n${summary}`);

});
