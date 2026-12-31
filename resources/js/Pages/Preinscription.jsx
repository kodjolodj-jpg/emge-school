import {
    ArrowLeft,
    Baby,
    BookOpen,
    CheckCircle2,
    ClipboardCheck,
    Copy,
    GraduationCap,
    MessageSquare,
    Paperclip,
    Search,
    Users,
} from "lucide-react";
import { Link, useForm, usePage } from "@inertiajs/react";
import { useState } from "react";

import {
    CYCLE_OPTIONS,
    ContactFields,
    DOCUMENT_HINTS,
    FileField,
    FormSection,
    Input,
    IntroCard,
    NextStepCard,
    PrivacyConsent,
    PublicFormPage,
    Select,
    SideCard,
    Stepper,
    SubmitButton,
    Textarea,
} from "../Components/PublicForm";
import { t, lp, dateLocale } from "../lib/i18n";

/* Classes proposées pour chaque cycle */
const CLASSES = {
    maternelle: ["Maternelle 1", "Maternelle 2"],
    primaire: ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"],
    college: ["6e", "5e", "4e", "3e"],
};

const STEPS = [t("L'élève"), t("Le responsable"), t("Les pièces"), t("Vérification")];

/* Champs obligatoires de chaque étape, et champs dont une erreur renvoie à l'étape */
const STEP_FIELDS = [
    ["student_first_name", "student_last_name", "cycle", "class_level", "birth_date"],
    ["parent_name", "phone", "email"],
    ["documents"],
    ["message", "privacy_consent"],
];
const REQUIRED = [["student_first_name", "student_last_name", "cycle", "class_level"], ["parent_name", "phone"], [], []];

const DEFAULT_DOCUMENT_TYPES = {
    birth_certificate: "Acte de naissance",
    report_card: "Derniers bulletins",
    photo: "Photo d'identité",
    other: "Autre document",
};

export default function Preinscription({ documentTypes = DEFAULT_DOCUMENT_TYPES }) {
    const { flash = {} } = usePage().props;
    const [step, setStep] = useState(0);
    const [missing, setMissing] = useState([]);

    const form = useForm({
        website: "",
        student_first_name: "",
        student_last_name: "",
        birth_date: "",
        cycle: "",
        class_level: "",
        parent_name: "",
        email: "",
        phone: "",
        message: "",
        privacy_consent: false,
        documents: Object.fromEntries(Object.keys(documentTypes).map((key) => [key, null])),
    });

    const { data } = form;

    /* Après l'envoi : écran de confirmation avec le numéro de dossier */
    if (flash.reference) {
        return <Confirmation reference={flash.reference} />;
    }

    const go = (index) => {
        setMissing([]);
        setStep(index);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const next = () => {
        const empty = REQUIRED[step].filter((field) => !String(data[field] ?? "").trim());
        if (empty.length) {
            setMissing(empty);
            return;
        }
        go(step + 1);
    };

    const submit = (event) => {
        event.preventDefault();

        if (step < STEPS.length - 1) {
            next();
            return;
        }

        form.post(lp("/preinscription"), {
            forceFormData: true,
            preserveScroll: true,
            onError: (errors) => {
                const keys = Object.keys(errors);
                const first = STEP_FIELDS.findIndex((fields) =>
                    keys.some((key) => fields.some((field) => key === field || key.startsWith(`${field}.`)))
                );
                if (first >= 0) {
                    go(first);
                }
            },
            onSuccess: () => form.reset(),
        });
    };

    /* Changer de cycle remet le choix de classe à zéro */
    const chooseCycle = (cycle) => form.setData((prev) => ({ ...prev, cycle, class_level: "" }));

    const classes = (CLASSES[data.cycle] ?? []).map((value) => ({ value, label: value }));
    const attached = Object.entries(data.documents).filter(([, file]) => file);

    return (
        <PublicFormPage
            title={t("Préinscription")}
            description={t(
                "Remplissez ce formulaire en quatre étapes afin de transmettre une demande de préinscription à l'établissement."
            )}
            form={form}
            onSubmit={submit}
            footer={
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                    {step > 0 ? (
                        <button
                            type="button"
                            onClick={() => go(step - 1)}
                            className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50"
                        >
                            <ArrowLeft size={18} />
                            {t("Précédent")}
                        </button>
                    ) : (
                        <span />
                    )}

                    {step < STEPS.length - 1 ? (
                        <button
                            type="submit"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 active:scale-[0.98]"
                        >
                            {t("Continuer")}
                        </button>
                    ) : (
                        <SubmitButton processing={form.processing} label={t("Envoyer la demande")} className="sm:px-10" />
                    )}
                </div>
            }
            aside={
                <>
                    <IntroCard title={t("Choisissez le parcours adapté à votre enfant")} />
                    <SideCard icon={Baby} title={t("Maternelle")} text={t("Pour les premières années du parcours scolaire.")} />
                    <SideCard icon={BookOpen} title={t("Primaire")} text={t("Pour poursuivre l'apprentissage des fondamentaux.")} />
                    <SideCard icon={GraduationCap} title={t("Collège")} text={t("Pour le cycle secondaire du collège.")} />
                    <NextStepCard
                        icon={CheckCircle2}
                        title={t("Après l'envoi")}
                        text={t(
                            "Vous recevez un numéro de dossier pour suivre votre demande en ligne. L'établissement prend ensuite contact avec vous pour poursuivre la procédure d'admission."
                        )}
                    />
                </>
            }
        >
            <Stepper steps={STEPS} current={step} onGo={go} />

            {missing.length > 0 && (
                <p role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
                    {t("Merci de remplir les champs marqués d'un astérisque avant de continuer.")}
                </p>
            )}

            {step === 0 && (
                <FormSection
                    title={t("Informations sur l'élève")}
                    description={t("Renseignez les informations concernant l'enfant.")}
                    icon={GraduationCap}
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Input form={form} name="student_first_name" label={t("Prénom *")} required placeholder={t("Ex. Lina")} />
                        <Input form={form} name="student_last_name" label={t("Nom *")} required placeholder={t("Ex. Mensah")} />
                        <Input form={form} name="birth_date" label={t("Date de naissance")} type="date" />
                        <Select
                            form={form}
                            name="cycle"
                            label={t("Cycle demandé *")}
                            placeholder={t("Sélectionner un cycle")}
                            options={CYCLE_OPTIONS}
                            onChange={chooseCycle}
                            required
                        />
                    </div>
                    <Select
                        form={form}
                        name="class_level"
                        label={t("Classe souhaitée *")}
                        placeholder={data.cycle ? t("Sélectionner une classe") : t("Sélectionnez d'abord un cycle")}
                        options={classes}
                        disabled={!data.cycle}
                        required
                    />
                </FormSection>
            )}

            {step === 1 && (
                <FormSection
                    title={t("Parent ou responsable")}
                    description={t(
                        "Ces coordonnées permettront à l'établissement de vous recontacter. Votre numéro de téléphone servira aussi à suivre votre dossier."
                    )}
                    icon={Users}
                >
                    <ContactFields
                        form={form}
                        nameField="parent_name"
                        nameLabel={t("Nom complet du responsable *")}
                        namePlaceholder={t("Nom et prénom du responsable")}
                        emailLabel={t("E-mail")}
                    />
                    <p className="text-sm leading-relaxed text-slate-500">
                        {t(
                            "Avec une adresse e-mail, vous recevez la confirmation et chaque étape de votre dossier."
                        )}
                    </p>
                </FormSection>
            )}

            {step === 2 && (
                <FormSection
                    title={t("Pièces du dossier")}
                    description={t(
                        "Facultatif à ce stade : vous pourrez aussi les envoyer plus tard depuis votre page de suivi, ou les déposer au secrétariat."
                    )}
                    icon={Paperclip}
                >
                    {Object.entries(documentTypes).map(([key, label]) => (
                        <FileField key={key} form={form} name={key} label={label} hint={DOCUMENT_HINTS[key]} />
                    ))}
                    <p className="text-sm text-slate-500">{t("Formats acceptés : PDF, JPG, PNG ou WEBP, 5 Mo maximum par fichier.")}</p>
                </FormSection>
            )}

            {step === 3 && (
                <>
                    <FormSection title={t("Vérifiez votre demande")} description={t("Cliquez sur une étape pour la corriger.")} icon={ClipboardCheck}>
                        <Summary
                            onEdit={() => go(0)}
                            title={t("L'élève")}
                            rows={[
                                ["Nom", `${data.student_first_name} ${data.student_last_name}`],
                                ["Date de naissance", data.birth_date ? new Date(data.birth_date).toLocaleDateString(dateLocale) : t("Non renseignée")],
                                ["Cycle", CYCLE_OPTIONS.find((c) => c.value === data.cycle)?.label],
                                ["Classe", data.class_level],
                            ]}
                        />
                        <Summary
                            onEdit={() => go(1)}
                            title={t("Le responsable")}
                            rows={[
                                ["Nom", data.parent_name],
                                ["Téléphone", data.phone],
                                ["E-mail", data.email || t("Non renseigné")],
                            ]}
                        />
                        <Summary
                            onEdit={() => go(2)}
                            title={t("Les pièces")}
                            rows={
                                attached.length
                                    ? attached.map(([key, file]) => [documentTypes[key], file.name])
                                    : [["Pièces jointes", "Aucune pour le moment"]]
                            }
                        />
                    </FormSection>

                    <FormSection
                        title={t("Informations complémentaires")}
                        description={t("Ajoutez ici toute précision utile concernant la demande.")}
                        icon={MessageSquare}
                    >
                        <Textarea
                            form={form}
                            name="message"
                            label={t("Message")}
                            placeholder={t("Vous pouvez ajouter toute information utile concernant la demande...")}
                        />
                    </FormSection>

                    <PrivacyConsent form={form} />
                </>
            )}
        </PublicFormPage>
    );
}

function Summary({ title, rows, onEdit }) {
    return (
        <div className="rounded-2xl bg-slate-50 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="font-bold text-blue-900">{title}</h3>
                <button type="button" onClick={onEdit} className="text-sm font-semibold text-blue-700 hover:text-blue-900">
                    {t("Modifier")}
                </button>
            </div>
            <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {rows.map(([label, value]) => (
                    <div key={label} className="min-w-0">
                        <dt className="text-slate-500">{label}</dt>
                        <dd className="truncate font-medium text-slate-900">{value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

/* Écran affiché après l'envoi : numéro de dossier et accès au suivi */
function Confirmation({ reference }) {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(reference);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <section className="bg-paper py-16 sm:py-24">
            <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
                <span className="mx-auto flex h-20 w-20 animate-rise items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/30">
                    <CheckCircle2 size={40} />
                </span>
                <h1 className="mt-8 text-4xl text-blue-900 sm:text-5xl">{t("Demande envoyée")}</h1>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                    {t(
                        "Votre demande de préinscription a bien été transmise. Notez votre numéro de dossier : il vous permet de suivre son avancement et d'ajouter des pièces."
                    )}
                </p>

                <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">{t("Votre numéro de dossier")}</p>
                    <p className="mt-2 font-display text-4xl font-semibold tracking-wide text-blue-800">{reference}</p>
                    <button
                        type="button"
                        onClick={copy}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                        <Copy size={15} />
                        {copied ? t("Copié") : t("Copier le numéro")}
                    </button>
                </div>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href={lp(`/suivi?ref=${encodeURIComponent(reference)}`)}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                    >
                        <Search size={18} />
                        {t("Suivre mon dossier")}
                    </Link>
                    <Link
                        href={lp("/")}
                        className="inline-flex items-center justify-center rounded-full px-7 py-4 font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition hover:bg-white"
                    >
                        {t("Retour à l'accueil")}
                    </Link>
                </div>
            </div>
        </section>
    );
}
