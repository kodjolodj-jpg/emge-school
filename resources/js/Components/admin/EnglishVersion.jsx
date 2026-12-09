import { Check, Languages, LoaderCircle, Sparkles } from "lucide-react";
import { usePage } from "@inertiajs/react";
import { useState } from "react";

import { Field, inputClass } from "./FormKit";

/*
|--------------------------------------------------------------------------
| Version anglaise d'un contenu (facultative)
|--------------------------------------------------------------------------
| Les champs sont rangés dans form.data.translations.en. Sans traduction,
| le site anglais affiche le texte français. Le bouton « Traduire
| automatiquement » remplit les champs avec DeepL ; on relit avant
| d'enregistrer.
*/

const readCookie = (name) => decodeURIComponent(document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))?.[1] ?? "");

/** Appelle la traduction automatique ; renvoie { field: texte anglais }. */
export async function translateTexts(texts) {
    const response = await fetch("/admin/traduction", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-Requested-With": "XMLHttpRequest",
            "X-XSRF-TOKEN": readCookie("XSRF-TOKEN"),
        },
        credentials: "same-origin",
        body: JSON.stringify({ texts }),
    });
    const payload = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(payload.message || "La traduction automatique a échoué.");
    }

    return payload.translations ?? {};
}

/** Valeurs anglaises de départ pour useForm : { en: { title: "", ... } }. */
export function initialTranslations(model, fields) {
    const en = model?.translations?.en ?? {};
    return { en: Object.fromEntries(fields.map(({ name }) => [name, en[name] ?? ""])) };
}

export default function EnglishVersion({ form, fields, title = "Version anglaise" }) {
    const { autoTranslate } = usePage().props;
    const [status, setStatus] = useState(null);
    const [error, setError] = useState(null);

    const values = form.data.translations?.en ?? {};
    const filled = fields.filter(({ name }) => values[name]?.trim()).length;
    const sources = Object.fromEntries(fields.map(({ name }) => [name, form.data[name] ?? ""]));
    const hasSource = Object.values(sources).some((text) => String(text).trim());

    const setValue = (name, value) =>
        form.setData("translations", { ...form.data.translations, en: { ...values, [name]: value } });

    const runTranslation = async () => {
        setStatus("loading");
        setError(null);
        try {
            const result = await translateTexts(sources);
            form.setData("translations", { ...form.data.translations, en: { ...values, ...result } });
            setStatus("done");
        } catch (e) {
            setError(e.message);
            setStatus(null);
        }
    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-blue-50 p-2.5">
                        <Languages size={20} className="text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">
                            {title} <span className="text-sm font-normal text-slate-400">(facultatif)</span>
                        </h2>
                        <p className="text-sm text-slate-500">
                            {filled === 0
                                ? "Sans traduction, le site anglais affiche le texte français."
                                : `${filled} champ${filled > 1 ? "s" : ""} traduit${filled > 1 ? "s" : ""} sur ${fields.length}.`}
                        </p>
                    </div>
                </div>

                {autoTranslate ? (
                    <button
                        type="button"
                        onClick={runTranslation}
                        disabled={!hasSource || status === "loading"}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-40"
                    >
                        {status === "loading" ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}
                        {status === "loading" ? "Traduction..." : "Traduire automatiquement"}
                    </button>
                ) : (
                    <p className="max-w-xs text-xs leading-relaxed text-slate-400">
                        Traduction automatique désactivée : ajoutez une clé DEEPL_API_KEY dans le fichier .env pour l'activer.
                    </p>
                )}
            </div>

            {status === "done" && (
                <p className="mb-4 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-800">
                    <Check size={16} />
                    Traduction ajoutée. Relisez-la, puis enregistrez.
                </p>
            )}
            {error && <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}

            <div className="space-y-4">
                {fields.map(({ name, label, textarea, rows = 4 }) => {
                    const fieldError = form.errors[`translations.en.${name}`];
                    const common = {
                        value: values[name] ?? "",
                        onChange: (e) => setValue(name, e.target.value),
                        lang: "en",
                        className: textarea ? `${inputClass} resize-y` : inputClass,
                    };
                    return (
                        <Field key={name} label={`${label} (anglais)`} error={fieldError}>
                            {textarea ? <textarea rows={rows} {...common} /> : <input {...common} />}
                        </Field>
                    );
                })}
            </div>
        </section>
    );
}
