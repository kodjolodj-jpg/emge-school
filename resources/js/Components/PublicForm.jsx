import { useEffect, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { Check, CheckCircle2, FileCheck2, Mail, Paperclip, Phone, Send, Upload, User, X } from "lucide-react";

import FormGuard from "./FormGuard";
import PageHero from "./PageHero";
import { lp, t } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Formulaires publics (Préinscription, Visite)
|--------------------------------------------------------------------------
| Page, sections, champs, coordonnées du responsable, choix du cycle,
| message de confirmation et bouton d'envoi : une seule mise en page.
| Chaque champ lit et écrit dans l'objet "form" renvoyé par useForm.
*/

const inputClass =
    "w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 disabled:cursor-not-allowed disabled:opacity-60";

export const CYCLE_OPTIONS = [
    { value: "maternelle", label: t("Maternelle") },
    { value: "primaire", label: t("Primaire") },
    { value: "college", label: t("Collège") },
];

export function PublicFormPage({ title, description, form, onSubmit, success, submitLabel, aside, footer, children }) {
    const { data, setData, errors, processing, recentlySuccessful } = form;
    const [sent, setSent] = useState(false);
    const top = useRef(null);

    // Le message de confirmation remplace le formulaire et reste affiché.
    useEffect(() => {
        if (recentlySuccessful && success) {
            setSent(true);
        }
    }, [recentlySuccessful]);

    useEffect(() => {
        if (sent) {
            top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [sent]);

    return (
        <div className="bg-white">
            <PageHero title={title} description={description} />

            <section ref={top} className="scroll-mt-28 py-16 sm:py-24">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
                    {sent ? (
                        <SentCard success={success} onAgain={() => setSent(false)} />
                    ) : (
                        <form onSubmit={onSubmit} className="space-y-6 lg:col-span-2">
                            <FormGuard data={data} setData={setData} errors={errors} />

                            {children}

                            {footer ?? (
                                <>
                                    <SubmitButton processing={processing} label={submitLabel} />
                                    <PrivacyNotice />
                                </>
                            )}
                        </form>
                    )}

                    <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">{aside}</aside>
                </div>
            </section>
        </div>
    );
}

function SentCard({ success, onAgain }) {
    return (
        <div role="status" aria-live="polite" className="lg:col-span-2">
            <div className="rounded-3xl border border-green-200 bg-green-50/60 p-8 text-center shadow-sm sm:p-12">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white shadow-lg shadow-green-600/25">
                    <CheckCircle2 size={32} />
                </div>
                <h2 className="mt-6 text-2xl text-blue-900 sm:text-3xl">{success.title}</h2>
                <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600">{success.text}</p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href={lp("/")}
                        className="inline-flex items-center justify-center rounded-full bg-blue-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-800"
                    >
                        {t("Retour à l'accueil")}
                    </Link>
                    <button
                        type="button"
                        onClick={onAgain}
                        className="inline-flex items-center justify-center rounded-full px-7 py-3.5 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50"
                    >
                        {t("Faire une autre demande")}
                    </button>
                </div>
            </div>
        </div>
    );
}

export function FormSection({ title, description, icon: Icon, children }) {
    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7">
            <div className="mb-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50">
                    <Icon size={22} className="text-blue-600" />
                </div>
                <div>
                    <h2 className="text-lg text-blue-900 sm:text-xl">{title}</h2>
                    {description && <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p>}
                </div>
            </div>
            <div className="space-y-5">{children}</div>
        </div>
    );
}

function Label({ label, error, children }) {
    return (
        <label className="block">
            <span className="mb-2 block text-sm font-bold text-slate-700">{label}</span>
            {children}
            {error && <span className="mt-2 block text-sm font-medium text-red-600">{error}</span>}
        </label>
    );
}

/* Champ texte, e-mail, téléphone, date ou heure, avec icône facultative */
export function Input({ form, name, label, icon: Icon, ...props }) {
    const input = (
        <input
            value={form.data[name] ?? ""}
            onChange={(e) => form.setData(name, e.target.value)}
            className={`${inputClass} ${Icon ? "pl-11" : ""}`}
            {...props}
        />
    );

    return (
        <Label label={label} error={form.errors[name]}>
            {Icon ? (
                <div className="relative">
                    <Icon
                        size={18}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    {input}
                </div>
            ) : (
                input
            )}
        </Label>
    );
}

export function Select({ form, name, label, placeholder, options, onChange, ...props }) {
    return (
        <Label label={label} error={form.errors[name]}>
            <select
                value={form.data[name] ?? ""}
                onChange={(e) => (onChange ? onChange(e.target.value) : form.setData(name, e.target.value))}
                className={inputClass}
                {...props}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </Label>
    );
}

export function Textarea({ form, name, label, ...props }) {
    return (
        <Label label={label} error={form.errors[name]}>
            <textarea
                rows={5}
                value={form.data[name] ?? ""}
                onChange={(e) => form.setData(name, e.target.value)}
                className={`${inputClass} resize-none`}
                {...props}
            />
        </Label>
    );
}

/*
 * Nom, téléphone et e-mail du responsable.
 * nameField : nom du champ envoyé au serveur ("parent_name" ou "name").
 */
export function ContactFields({ form, nameField, nameLabel, namePlaceholder, emailLabel, emailRequired }) {
    return (
        <>
            <Input
                form={form}
                name={nameField}
                label={nameLabel}
                icon={User}
                required
                placeholder={namePlaceholder}
            />
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                    form={form}
                    name="phone"
                    label={t("Téléphone *")}
                    type="tel"
                    icon={Phone}
                    required
                    placeholder={t("Ex. +228 90 00 00 00")}
                />
                <Input
                    form={form}
                    name="email"
                    label={emailLabel}
                    type="email"
                    icon={Mail}
                    required={emailRequired}
                    placeholder={t("exemple@email.com")}
                />
            </div>
        </>
    );
}

export function SideCard({ icon: Icon, title, text }) {
    return (
        <div className="card-lift group overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 [--accent:var(--color-green-500)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-colors group-hover:bg-blue-100">
                <Icon size={20} className="text-blue-600" />
            </div>
            <h3 className="mt-4 font-extrabold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
        </div>
    );
}

export function IntroCard({ title, text }) {
    return (
        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">
            <h2 className="text-xl text-blue-900">{title}</h2>
            {text && <p className="mt-3 text-sm leading-relaxed text-slate-600">{text}</p>}
        </div>
    );
}

export function NextStepCard({ icon: Icon, title, text }) {
    return (
        <div className="rounded-3xl bg-linear-to-br from-blue-700 to-indigo-900 p-6 text-white shadow-lg">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Icon size={21} />
            </div>
            <h3 className="mt-5 text-lg font-bold">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-blue-100">{text}</p>
        </div>
    );
}

/* Lien vers la politique de confidentialité, ouvert dans un nouvel onglet pour ne pas perdre le formulaire */
function PrivacyLink() {
    return (
        <a
            href={lp("/confidentialite")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900"
        >
            {t("politique de confidentialité")}
        </a>
    );
}

/* Case obligatoire : accord sur le traitement des données et des documents envoyés */
export function PrivacyConsent({ form, name = "privacy_consent" }) {
    return (
        <div>
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                <input
                    type="checkbox"
                    required
                    checked={!!form.data[name]}
                    onChange={(e) => form.setData(name, e.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                />
                <span>
                    {t("J'ai lu la")} <PrivacyLink />{" "}
                    {t(
                        "et j'accepte que les informations et les documents transmis puissent être utilisés par l'école uniquement pour étudier cette demande."
                    )}
                </span>
            </label>
            {form.errors[name] && <p className="mt-2 text-sm font-medium text-red-600">{form.errors[name]}</p>}
        </div>
    );
}

/* Mention courte sous les formulaires sans pièce jointe (contact, visite) */
export function PrivacyNotice() {
    return (
        <p className="text-xs leading-5 text-slate-500">
            {t("Vos informations servent uniquement à répondre à votre demande. En savoir plus :")} <PrivacyLink />.
        </p>
    );
}

export function SubmitButton({ processing, label, className = "w-full" }) {
    return (
        <button
            type="submit"
            disabled={processing}
            className={`flex items-center justify-center gap-2 rounded-full bg-blue-700 px-6 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        >
            <Send size={19} />
            {processing ? t("Envoi en cours...") : label}
        </button>
    );
}

/* Barre d'étapes : les étapes passées sont cliquables pour revenir en arrière */
export function Stepper({ steps, current, onGo }) {
    return (
        <ol className="grid gap-2 sm:grid-cols-4">
            {steps.map((step, index) => {
                const done = index < current;
                const active = index === current;

                return (
                    <li key={step}>
                        <button
                            type="button"
                            disabled={!done}
                            onClick={() => onGo(index)}
                            aria-current={active ? "step" : undefined}
                            className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition-all ${
                                active
                                    ? "border-blue-700 bg-blue-700 text-white shadow-lg shadow-blue-700/20"
                                    : done
                                      ? "border-green-200 bg-green-50 text-green-800 hover:bg-green-100"
                                      : "border-slate-200 bg-white text-slate-400"
                            }`}
                        >
                            <span
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                                    active ? "bg-white text-blue-700" : done ? "bg-green-500 text-white" : "bg-slate-100"
                                }`}
                            >
                                {done ? <Check size={16} /> : index + 1}
                            </span>
                            <span className="text-sm font-semibold">{step}</span>
                        </button>
                    </li>
                );
            })}
        </ol>
    );
}

/*
 * Dépôt d'un fichier (PDF, JPG, PNG ou WEBP, 5 Mo maximum).
 * name : clé dans l'objet form.data.documents (par exemple "birth_certificate").
 */
export function FileField({ form, name, label, hint }) {
    const file = form.data.documents?.[name] ?? null;
    const error = form.errors[`documents.${name}`];

    const set = (value) => form.setData("documents", { ...form.data.documents, [name]: value });

    return (
        <div
            className={`rounded-2xl border-2 border-dashed p-4 transition-colors ${
                file ? "border-green-300 bg-green-50" : "border-slate-300 hover:border-blue-400 hover:bg-blue-50/40"
            }`}
        >
            <div className="flex items-center gap-4">
                <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        file ? "bg-green-500 text-white" : "bg-blue-50 text-blue-600"
                    }`}
                >
                    {file ? <FileCheck2 size={20} /> : <Paperclip size={20} />}
                </span>

                <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-900">{label}</p>
                    <p className="truncate text-sm text-slate-500">
                        {file ? t("{v0} ({v1} Ko)", {
                            v0: file.name,
                            v1: Math.max(1, Math.round(file.size / 1024))
                        }) : hint}
                    </p>
                </div>

                {file ? (
                    <button
                        type="button"
                        onClick={() => set(null)}
                        aria-label={t("Retirer {label}", {
                            label: label
                        })}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-white hover:text-red-600"
                    >
                        <X size={18} />
                    </button>
                ) : (
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50">
                        <Upload size={16} />
                        {t("Choisir")}
                        <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
                            className="sr-only"
                            onChange={(e) => set(e.target.files?.[0] ?? null)}
                        />
                    </label>
                )}
            </div>
            {error && <p className="mt-2 text-sm font-medium text-red-600">{error}</p>}
        </div>
    );
}

export const DOCUMENT_HINTS = {
    birth_certificate: "PDF ou photo lisible de l'acte",
    report_card: "Bulletins de l'année précédente",
    photo: "Photo récente, sur fond clair",
    other: "Certificat de scolarité, carnet de santé...",
};
