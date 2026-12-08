import {
    ArrowLeft,
    ArrowRight,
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
    PublicFormPage,
    Select,
    SideCard,
    Stepper,
    SubmitButton,
    Textarea,
} from "../Components/PublicForm";

/* Classes proposées pour chaque cycle */
const CLASSES = {
    maternelle: ["Maternelle 1", "Maternelle 2"],
    primaire: ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"],
    college: ["6e", "5e", "4e", "3e"],
};

const STEPS = ["L'élève", "Le responsable", "Les pièces", "Vérification"];

/* Champs obligatoires de chaque étape, et champs dont une erreur renvoie à l'étape */
const STEP_FIELDS = [
    ["student_first_name", "student_last_name", "cycle", "class_level", "birth_date"],
    ["parent_name", "phone", "email"],
    ["documents"],
    ["message"],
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

        form.post("/preinscription", {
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
            title="Préinscription"
            description="Remplissez ce formulaire en quatre étapes afin de transmettre une demande de préinscription à l'établissement."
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
                            Précédent
                        </button>
                    ) : (
                        <span />
                    )}

                    {step < STEPS.length - 1 ? (
                        <button
                            type="submit"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-8 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 active:scale-[0.98]"
                        >
                            Continuer
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </button>
                    ) : (
                        <SubmitButton processing={form.processing} label="Envoyer la demande" className="sm:px-10" />
                    )}
                </div>
            }
            aside={
                <>
                    <IntroCard title="Choisissez le parcours adapté à votre enfant" />
                    <SideCard icon={Baby} title="Maternelle" text="Pour les premières années du parcours scolaire." />
                    <SideCard icon={BookOpen} title="Primaire" text="Pour poursuivre l'apprentissage des fondamentaux." />
                    <SideCard icon={GraduationCap} title="Collège" text="Pour le cycle secondaire du collège." />
                    <NextStepCard
                        icon={CheckCircle2}
                        title="Après l'envoi"
                        text="Vous recevez un numéro de dossier pour suivre votre demande en ligne. L'établissement prend ensuite contact avec vous pour poursuivre la procédure d'admission."
                    />
                </>
            }
        >
            <Stepper steps={STEPS} current={step} onGo={go} />

            {missing.length > 0 && (
                <p role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-900">
                    Merci de remplir les champs marqués d'un astérisque avant de continuer.
                </p>
            )}

            {step === 0 && (
                <FormSection
                    title="Informations sur l'élève"
                    description="Renseignez les informations concernant l'enfant."
                    icon={GraduationCap}
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Input form={form} name="student_first_name" label="Prénom *" required placeholder="Ex. Lina" />
                        <Input form={form} name="student_last_name" label="Nom *" required placeholder="Ex. Mensah" />
                        <Input form={form} name="birth_date" label="Date de naissance" type="date" />
                        <Select
                            form={form}
                            name="cycle"
                            label="Cycle demandé *"
                            placeholder="Sélectionner un cycle"
                            options={CYCLE_OPTIONS}
                            onChange={chooseCycle}
                            required
                        />
                    </div>
                    <Select
                        form={form}
                        name="class_level"
                        label="Classe souhaitée *"
                        placeholder={data.cycle ? "Sélectionner une classe" : "Sélectionnez d'abord un cycle"}
                        options={classes}
                        disabled={!data.cycle}
                        required
                    />
                </FormSection>
            )}

            {step === 1 && (
                <FormSection
                    title="Parent ou responsable"
                    description="Ces coordonnées permettront à l'établissement de vous recontacter. Le téléphone sert aussi à suivre votre dossier."
                    icon={Users}
                >
                    <ContactFields
                        form={form}
                        nameField="parent_name"
                        nameLabel="Nom complet du responsable *"
                        namePlaceholder="Nom et prénom du responsable"
                        emailLabel="E-mail"
                    />
                    <p className="text-sm leading-relaxed text-slate-500">
                        Avec une adresse e-mail, vous recevez la confirmation et chaque étape de votre dossier.
                    </p>
                </FormSection>
            )}

            {step === 2 && (
                <FormSection
                    title="Pièces du dossier"
                    description="Facultatif à ce stade : vous pourrez aussi les envoyer plus tard depuis votre page de suivi, ou les déposer au secrétariat."
                    icon={Paperclip}
                >
                    {Object.entries(documentTypes).map(([key, label]) => (
                        <FileField key={key} form={form} name={key} label={label} hint={DOCUMENT_HINTS[key]} />
                    ))}
                    <p className="text-sm text-slate-500">Formats acceptés : PDF, JPG, PNG ou WEBP, 5 Mo maximum par fichier.</p>
                </FormSection>
            )}

            {step === 3 && (
                <>
                    <FormSection title="Vérifiez votre demande" description="Cliquez sur une étape pour la corriger." icon={ClipboardCheck}>
                        <Summary
                            onEdit={() => go(0)}
                            title="L'élève"
                            rows={[
                                ["Nom", `${data.student_first_name} ${data.student_last_name}`],
                                ["Date de naissance", data.birth_date ? new Date(data.birth_date).toLocaleDateString("fr-FR") : "Non renseignée"],
                                ["Cycle", CYCLE_OPTIONS.find((c) => c.value === data.cycle)?.label],
                                ["Classe", data.class_level],
                            ]}
                        />
                        <Summary
                            onEdit={() => go(1)}
                            title="Le responsable"
                            rows={[
                                ["Nom", data.parent_name],
                                ["Téléphone", data.phone],
                                ["E-mail", data.email || "Non renseigné"],
                            ]}
                        />
                        <Summary
                            onEdit={() => go(2)}
                            title="Les pièces"
                            rows={
                                attached.length
                                    ? attached.map(([key, file]) => [documentTypes[key], file.name])
                                    : [["Pièces jointes", "Aucune pour le moment"]]
                            }
                        />
                    </FormSection>

                    <FormSection
                        title="Informations complémentaires"
                        description="Ajoutez ici toute précision utile concernant la demande."
                        icon={MessageSquare}
                    >
                        <Textarea
                            form={form}
                            name="message"
                            label="Message"
                            placeholder="Vous pouvez ajouter toute information utile concernant la demande..."
                        />
                    </FormSection>
                </>
            )}
        </PublicFormPage>
    );
}

function Summary({ title, rows, onEdit }) {
    return (
        <div className="rounded-2xl bg-slate-50 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="font-bold text-blue-950">{title}</h3>
                <button type="button" onClick={onEdit} className="text-sm font-semibold text-blue-700 hover:text-blue-900">
                    Modifier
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
                <h1 className="mt-8 text-4xl text-blue-950 sm:text-5xl">Demande envoyée</h1>
                <p className="mt-5 text-lg leading-relaxed text-slate-600">
                    Votre demande de préinscription a bien été transmise. Notez votre numéro de dossier : il vous permet
                    de suivre son avancement et d'ajouter des pièces.
                </p>

                <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                    <p className="text-sm font-medium text-slate-500">Votre numéro de dossier</p>
                    <p className="mt-2 font-display text-4xl font-semibold tracking-wide text-blue-800">{reference}</p>
                    <button
                        type="button"
                        onClick={copy}
                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                    >
                        <Copy size={15} />
                        {copied ? "Copié" : "Copier le numéro"}
                    </button>
                </div>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href={`/suivi?ref=${encodeURIComponent(reference)}`}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                    >
                        <Search size={18} />
                        Suivre mon dossier
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center rounded-full px-7 py-4 font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition hover:bg-white"
                    >
                        Retour à l'accueil
                    </Link>
                </div>
            </div>
        </section>
    );
}
