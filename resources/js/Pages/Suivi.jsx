import {
    AlertTriangle,
    Check,
    FileCheck2,
    FileText,
    Hash,
    LogOut,
    MessageCircle,
    Phone,
    Search,
    Upload,
} from "lucide-react";
import { Link, router, useForm, usePage } from "@inertiajs/react";

import PageHero from "../Components/PageHero";
import FormGuard from "../Components/FormGuard";
import { DOCUMENT_HINTS, FileField, Input } from "../Components/PublicForm";
import { t, lp, dateLocale } from "../lib/i18n";

const CYCLES = { maternelle: "Maternelle", primaire: "Primaire", college: "Collège" };

/* Étapes affichées à la famille. « Pièces manquantes » est une étape intermédiaire. */
const PROGRESS = ["pending", "contacted", "decision"];

const formatDate = (value) =>
    value ? new Date(value).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" }) : "";

export default function Suivi({ dossier = null, reference = "", documentTypes = {} }) {
    return (
        <div className="bg-white">
            <PageHero
                title={t("Suivre mon dossier")}
                description={t(
                    "Consultez l'avancement de votre demande de préinscription et envoyez les pièces demandées par l'établissement."
                )}
            />

            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {dossier ? (
                        <Dossier dossier={dossier} documentTypes={documentTypes} />
                    ) : (
                        <Lookup reference={reference} />
                    )}
                </div>
            </section>
        </div>
    );
}

/* Formulaire d'accès : numéro de dossier et téléphone */
function Lookup({ reference }) {
    const form = useForm({ website: "", reference: reference ?? "", phone: "" });

    const submit = (e) => {
        e.preventDefault();
        form.post(lp("/suivi"), { preserveScroll: true });
    };

    return (
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <FormGuard data={form.data} setData={form.setData} errors={form.errors} />

                <div className="space-y-5">
                    <Input
                        form={form}
                        name="reference"
                        label={t("Numéro de dossier *")}
                        icon={Hash}
                        required
                        placeholder="EMGE-2026-00042"
                        autoComplete="off"
                        onChange={(e) => form.setData("reference", e.target.value.toUpperCase())}
                    />
                    <Input
                        form={form}
                        name="phone"
                        label={t("Téléphone donné lors de la demande *")}
                        type="tel"
                        icon={Phone}
                        required
                        placeholder={t("Ex. +228 90 00 00 00")}
                    />
                </div>

                <button
                    type="submit"
                    disabled={form.processing}
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-800 disabled:opacity-50"
                >
                    <Search size={19} />
                    {form.processing ? t("Recherche...") : t("Voir mon dossier")}
                </button>
            </form>

            <div className="space-y-5">
                <h2 className="text-3xl leading-tight text-blue-900">{t("Où trouver mon numéro de dossier ?")}</h2>
                <p className="leading-relaxed text-slate-600">
                    {t(
                        "Il s'affiche à la fin de la préinscription en ligne et figure dans l'e-mail de confirmation. Il ressemble à"
                    )}{" "}<strong className="text-blue-900">EMGE-2026-00042</strong>.
                </p>
                <p className="leading-relaxed text-slate-600">
                    {t(
                        "Vous ne le retrouvez pas ? Contactez le secrétariat, qui vous le communiquera."
                    )}
                </p>
                <div className="flex flex-wrap gap-3">
                    <Link
                        href={lp("/contact")}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-3 font-semibold text-blue-800 transition hover:bg-blue-100"
                    >
                        <MessageCircle size={18} />
                        {t("Contacter l'école")}
                    </Link>
                    <Link
                        href={lp("/preinscription")}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50"
                    >
                        {t("Faire une préinscription")}
                    </Link>
                </div>
            </div>
        </div>
    );
}

function Dossier({ dossier, documentTypes }) {
    const { flash = {} } = usePage().props;

    return (
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-6">
                {flash.success && (
                    <p role="status" className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 font-medium text-green-800">
                        <Check size={20} className="mt-0.5 shrink-0" />
                        {flash.success}
                    </p>
                )}
                {flash.error && (
                    <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-4 font-medium text-red-800">
                        {flash.error}
                    </p>
                )}

                {/* EN-TÊTE DU DOSSIER */}
                <div className="rounded-3xl bg-blue-950 p-6 text-white sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                            <p className="text-sm text-blue-200">{t("Dossier")}{" "}{dossier.reference}</p>
                            <h2 className="mt-1 text-3xl">{dossier.student_first_name}</h2>
                            <p className="mt-1 text-blue-200">
                                {CYCLES[dossier.cycle]} · {dossier.class_level}
                            </p>
                        </div>
                        <StatusBadge status={dossier.status} label={dossier.status_label} />
                    </div>
                    <Progress status={dossier.status} />
                </div>

                {/* MESSAGE DE L'ÉTABLISSEMENT */}
                {dossier.parent_message && (
                    <div
                        className={`rounded-3xl border-l-4 p-6 ${
                            dossier.status === "incomplete" ? "border-amber-500 bg-amber-50" : "border-blue-600 bg-blue-50"
                        }`}
                    >
                        <h3 className="flex items-center gap-2 font-bold text-blue-900">
                            {dossier.status === "incomplete" ? (
                                <AlertTriangle size={19} className="text-amber-600" />
                            ) : (
                                <MessageCircle size={19} className="text-blue-600" />
                            )}
                            {t("Message de l'établissement")}
                        </h3>
                        <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700">{dossier.parent_message}</p>
                    </div>
                )}

                {dossier.can_upload && <UploadForm dossier={dossier} documentTypes={documentTypes} />}
            </div>

            <aside className="space-y-6">
                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h3 className="font-bold text-blue-900">{t("Pièces reçues")}</h3>
                    {dossier.documents.length ? (
                        <ul className="mt-4 space-y-3">
                            {dossier.documents.map((doc) => (
                                <li key={doc.type} className="flex items-center gap-3 text-sm">
                                    <FileCheck2 size={18} className="shrink-0 text-green-600" />
                                    <span className="flex-1 font-medium text-slate-800">{doc.label}</span>
                                    <span className="text-slate-400">{formatDate(doc.uploaded_at)}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-3 text-sm text-slate-500">{t("Aucune pièce reçue pour le moment.")}</p>
                    )}
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6">
                    <h3 className="font-bold text-blue-900">{t("Historique")}</h3>
                    <ol className="relative mt-5 space-y-5 border-l-2 border-slate-100 pl-6">
                        {dossier.events.map((event, i) => (
                            <li key={i} className="relative">
                                <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-white" />
                                <p className="text-xs text-slate-400">{formatDate(event.date)}</p>
                                <p className="mt-0.5 text-sm font-semibold text-slate-900">{eventTitle(event)}</p>
                                {event.message && event.type !== "status" && (
                                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{event.message}</p>
                                )}
                            </li>
                        ))}
                    </ol>
                </div>

                <button
                    type="button"
                    onClick={() => router.post(lp("/suivi/quitter"))}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-800"
                >
                    <LogOut size={16} />
                    {t("Consulter un autre dossier")}
                </button>
            </aside>
        </div>
    );
}

function eventTitle(event) {
    if (event.type === "created") return t("Demande reçue");
    if (event.type === "documents") return t("Pièces ajoutées");
    if (event.type === "message") return t("Nouveau message de l'établissement");
    return event.status_label ? t("Statut : {v0}", {
        v0: event.status_label
    }) : t("Mise à jour du dossier");
}

function StatusBadge({ status, label }) {
    const tone = {
        pending: "bg-white/15 text-white",
        contacted: "bg-sun-400 text-blue-950",
        incomplete: "bg-amber-400 text-blue-900",
        accepted: "bg-green-500 text-white",
        rejected: "bg-white text-slate-700",
    }[status];

    return <span className={`rounded-full px-4 py-2 text-sm font-bold ${tone}`}>{label}</span>;
}

/* Barre de progression : Reçue, En cours d'étude, Décision */
function Progress({ status }) {
    const position = status === "pending" ? 0 : ["contacted", "incomplete"].includes(status) ? 1 : 2;
    const labels = ["Reçue", "En cours d'étude", "Décision"];

    return (
        <ol className="mt-8 grid grid-cols-3 gap-2">
            {PROGRESS.map((key, i) => (
                <li key={key}>
                    <div className={`h-1.5 rounded-full ${i <= position ? "bg-sun-400" : "bg-white/20"}`} />
                    <p className={`mt-2 text-xs font-semibold ${i <= position ? "text-white" : "text-blue-300"}`}>{labels[i]}</p>
                </li>
            ))}
        </ol>
    );
}

/* Envoi de pièces depuis la page de suivi */
function UploadForm({ dossier, documentTypes }) {
    const form = useForm({
        documents: Object.fromEntries(Object.keys(documentTypes).map((key) => [key, null])),
    });

    const received = new Set(dossier.documents.map((d) => d.type));
    const chosen = Object.values(form.data.documents).some(Boolean);

    const submit = (e) => {
        e.preventDefault();
        form.post(lp("/suivi/documents"), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    return (
        <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="flex items-center gap-2 text-lg font-bold text-blue-900">
                <Upload size={20} className="text-blue-600" />
                {t("Envoyer des pièces")}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {t(
                    "Une pièce déjà reçue peut être remplacée par une nouvelle version. PDF, JPG, PNG ou WEBP, 5 Mo maximum."
                )}
            </p>

            <div className="mt-6 space-y-3">
                {Object.entries(documentTypes).map(([key, label]) => (
                    <FileField
                        key={key}
                        form={form}
                        name={key}
                        label={received.has(key) ? t("{label} (déjà reçu)", {
                            label: label
                        }) : label}
                        hint={DOCUMENT_HINTS[key]}
                    />
                ))}
            </div>
            {form.errors.documents && <p className="mt-3 text-sm font-medium text-red-600">{form.errors.documents}</p>}

            <button
                type="submit"
                disabled={!chosen || form.processing}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
                <FileText size={18} />
                {form.processing ? t("Envoi...") : t("Envoyer les pièces")}
            </button>
        </form>
    );
}
