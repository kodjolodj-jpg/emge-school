import { ArrowLeft, Eye, Image as ImageIcon, Save, Star, Trash2 } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";

/*
|--------------------------------------------------------------------------
| Briques communes des formulaires d'administration
|--------------------------------------------------------------------------
| En-tête, panneaux, champs, interrupteurs, choix d'image et boutons.
| Utilisées par les formulaires Actualité et Événement (création et
| modification partagent le même formulaire).
*/

export const inputClass =
    "w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition-colors focus:border-blue-500";

export const inputWithIconClass =
    "w-full rounded-xl border-2 border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500";

export function AdminFormHeader({ backHref, backLabel, section, title, description }) {
    return (
        <div className="mb-8 flex items-start gap-4">
            <Link
                href={backHref}
                aria-label={backLabel}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50"
            >
                <ArrowLeft size={20} />
            </Link>
            <div>
                <p className="mb-1 text-sm font-semibold text-blue-600">{section}</p>
                <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                {description && <p className="mt-2 text-slate-500">{description}</p>}
            </div>
        </div>
    );
}

export function Panel({ icon: Icon, title, description, children }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-start gap-3">
                {Icon && (
                    <div className="rounded-xl bg-blue-50 p-2.5">
                        <Icon size={22} className="text-blue-600" />
                    </div>
                )}
                <div>
                    <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                    {description && <p className="mt-1 text-sm leading-relaxed text-slate-500">{description}</p>}
                </div>
            </div>
            <div className="space-y-5">{children}</div>
        </div>
    );
}

export function SideCard({ title, icon: Icon, children }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 font-bold text-slate-900">
                {Icon && <Icon size={19} className="text-blue-600" />}
                {title}
            </h2>
            {children}
        </div>
    );
}

export function Field({ label, error, hint, children }) {
    return (
        <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">{label}</label>
            {children}
            {hint && <p className="mt-2 text-right text-xs text-slate-400">{hint}</p>}
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
    );
}

/* Champ texte relié à un useForm d'Inertia */
export function TextField({ form, name, label, type = "text", icon: Icon, textarea, rows, ...props }) {
    const { data, setData, errors } = form;
    const common = {
        value: data[name] ?? "",
        onChange: (e) => setData(name, e.target.value),
        ...props,
    };

    let control;
    if (textarea) {
        control = <textarea rows={rows} className={`${inputClass} resize-y`} {...common} />;
    } else if (Icon) {
        control = (
            <div className="relative">
                <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type={type} className={inputWithIconClass} {...common} />
            </div>
        );
    } else {
        control = <input type={type} className={inputClass} {...common} />;
    }

    const hint = props.maxLength ? `${String(data[name] ?? "").length}/${props.maxLength}` : null;

    return (
        <Field label={label} error={errors[name]} hint={hint}>
            {control}
        </Field>
    );
}

export function SelectField({ form, name, label, options, required }) {
    const { data, setData, errors } = form;

    return (
        <Field label={label} error={errors[name]}>
            <select
                value={data[name]}
                required={required}
                onChange={(e) => setData(name, e.target.value)}
                className={inputClass}
            >
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </Field>
    );
}

export function ToggleField({ icon: Icon, title, description, checked, onChange }) {
    return (
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="mt-1 h-4 w-4 accent-blue-600"
            />
            <div className="flex gap-3">
                <Icon className="mt-0.5 shrink-0 text-blue-600" size={19} />
                <div>
                    <p className="font-semibold text-slate-900">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{description}</p>
                </div>
            </div>
        </label>
    );
}

export function InfoLine({ label, value }) {
    return (
        <div className="border-b border-slate-100 py-3 first:pt-0 last:border-0 last:pb-0">
            <p className="text-xs font-medium text-slate-400">{label}</p>
            <p className="mt-1 wrap-break-word font-semibold text-slate-700">{value || "Non renseigné"}</p>
        </div>
    );
}

export function UploadProgress({ progress }) {
    if (!progress) {
        return null;
    }

    return (
        <div className="mt-4">
            <div className="mb-1 flex justify-between text-xs text-slate-500">
                <span>Téléversement</span>
                <span>{progress.percentage}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600 transition-all" style={{ width: `${progress.percentage}%` }} />
            </div>
        </div>
    );
}

/*
 * Choix d'une image avec aperçu.
 * initialUrl : image déjà enregistrée (modification).
 * onRemove : si fourni, affiche le bouton « Supprimer l'image ».
 */
export function ImagePicker({ initialUrl = null, onSelect, onRemove, removed, error, progress, alt = "" }) {
    const [preview, setPreview] = useState(initialUrl);

    useEffect(() => setPreview(initialUrl), [initialUrl]);

    useEffect(
        () => () => {
            if (preview?.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
        },
        [preview]
    );

    const choose = (e) => {
        const file = e.target.files?.[0];
        if (!file) {
            return;
        }
        setPreview(URL.createObjectURL(file));
        onSelect(file);
    };

    const remove = () => {
        setPreview(null);
        onRemove?.();
    };

    return (
        <div>
            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-5 transition-colors hover:border-blue-400 hover:bg-blue-50/30">
                {preview ? (
                    <div>
                        <img src={preview} alt={alt} className="max-h-96 w-full rounded-xl bg-slate-100 object-contain" />
                        <p className="mt-4 text-center text-sm font-medium text-slate-600">
                            Cliquez sur l'image pour la remplacer
                        </p>
                    </div>
                ) : (
                    <div className="py-12 text-center">
                        <ImageIcon className="mx-auto mb-4 text-slate-400" size={36} />
                        <p className="font-semibold text-slate-700">Cliquez pour choisir une image</p>
                        <p className="mt-2 text-sm text-slate-500">JPG, PNG ou WEBP, 5 Mo maximum</p>
                    </div>
                )}
                <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={choose}
                    className="hidden"
                />
            </label>

            {preview && onRemove && (
                <button
                    type="button"
                    onClick={remove}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
                >
                    <Trash2 size={16} />
                    Supprimer l'image
                </button>
            )}

            {removed && (
                <p className="mt-3 text-sm text-amber-600">L'image actuelle sera supprimée lors de l'enregistrement.</p>
            )}
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            <UploadProgress progress={progress} />
        </div>
    );
}

export function SubmitActions({ processing, editing, cancelHref }) {
    let label = editing ? "Enregistrer les modifications" : "Enregistrer";
    if (processing) {
        label = "Enregistrement...";
    }

    return (
        <>
            <button
                type="submit"
                disabled={processing}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <Save size={19} />
                {label}
            </button>
            <Link
                href={cancelHref}
                className="block w-full rounded-xl border-2 border-slate-200 bg-white px-5 py-3 text-center font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
                Annuler
            </Link>
        </>
    );
}

export function formatDateTime(date) {
    if (!date) {
        return "";
    }

    return new Date(date).toLocaleString("fr-FR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

/*
 * Squelette commun : en-tête, formulaire sur deux colonnes, boutons.
 * main : contenu de la colonne principale ; side : cartes de la colonne droite.
 */
export function AdminFormLayout({ header, onSubmit, main, side, processing, editing, cancelHref }) {
    return (
        <div>
            <AdminFormHeader backHref={cancelHref} {...header} />
            <form onSubmit={onSubmit}>
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">{main}</div>
                    <div className="space-y-6">
                        {side}
                        <SubmitActions processing={processing} editing={editing} cancelHref={cancelHref} />
                    </div>
                </div>
            </form>
        </div>
    );
}

/* Carte « Publication » : visible sur le site et mise en avant */
export function PublicationCard({ form, publishTitle, publishText, featuredText, children }) {
    const { data, setData } = form;

    return (
        <SideCard title="Publication">
            <div className="space-y-3">
                <ToggleField
                    icon={Eye}
                    title={publishTitle}
                    description={publishText}
                    checked={data.is_published}
                    onChange={(value) => setData("is_published", value)}
                />
                {children}
                <ToggleField
                    icon={Star}
                    title="Mettre en avant"
                    description={featuredText}
                    checked={data.is_featured}
                    onChange={(value) => setData("is_featured", value)}
                />
            </div>
        </SideCard>
    );
}

/* Envoi d'un formulaire avec fichier, en création (POST) ou modification (PUT simulé) */
export function submitWithFiles(form, baseUrl, id) {
    return (e) => {
        e.preventDefault();
        form.post(id ? `${baseUrl}/${id}` : baseUrl, { forceFormData: true, preserveScroll: true });
    };
}
