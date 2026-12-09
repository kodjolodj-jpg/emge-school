import {
    ArrowDown,
    ArrowUp,
    Compass,
    ExternalLink,
    Eye,
    EyeOff,
    ImagePlus,
    Images,
    Orbit,
    Plus,
    Trash2,
    Upload,
} from "lucide-react";
import { Link, router, useForm } from "@inertiajs/react";
import { lazy, Suspense, useRef, useState } from "react";

import { Field, inputClass } from "../../../Components/admin/FormKit";
import EnglishVersion, { initialTranslations } from "../../../Components/admin/EnglishVersion";

const ENGLISH_FIELDS = [
    { name: "title", label: "Nom de l'espace" },
    { name: "summary", label: "En une phrase" },
    { name: "description", label: "Description", textarea: true, rows: 4 },
];

const Panorama360 = lazy(() => import("../../../Components/Panorama360"));

/* Idées d'espaces pour démarrer rapidement */
const SUGGESTIONS = [
    "L'entrée de l'école",
    "La cour de récréation",
    "Une salle de maternelle",
    "Une salle de primaire",
    "Une salle du collège",
    "La bibliothèque",
    "La salle informatique",
    "La cantine",
    "Le terrain de sport",
];

const url = (id) => (id ? `/admin/visite-virtuelle?etape=${id}` : "/admin/visite-virtuelle");

export default function Index({ stops = [], selected = null, cycles = {}, maxPhotos = 20 }) {
    const [draftTitle, setDraftTitle] = useState(null);
    const creating = draftTitle !== null;
    const published = stops.filter((s) => s.is_published).length;

    const startNew = (title = "") => {
        if (selected) router.get(url(), {}, { preserveScroll: true, preserveState: true, onSuccess: () => setDraftTitle(title) });
        else setDraftTitle(title);
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Visite virtuelle</h1>
                    <p className="mt-2 max-w-2xl text-slate-500">
                        Présentez l'école espace par espace. Les familles suivent les étapes dans l'ordre de la liste.
                        {stops.length > 0 && ` ${published} espace${published > 1 ? "s" : ""} publié${published > 1 ? "s" : ""} sur ${stops.length}.`}
                    </p>
                </div>
                <a
                    href="/visite-virtuelle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-200 hover:bg-blue-50"
                >
                    <ExternalLink size={16} />
                    Voir sur le site
                </a>
            </div>

            <div className="grid gap-8 xl:grid-cols-[360px_1fr]">
                {/* LISTE DES ESPACES */}
                <aside className="space-y-3 self-start">
                    {stops.map((stop, i) => (
                        <StopItem key={stop.id} stop={stop} index={i} count={stops.length} active={selected?.id === stop.id} />
                    ))}
                    <button
                        type="button"
                        onClick={() => startNew()}
                        className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 py-4 font-semibold text-slate-600 transition hover:border-blue-400 hover:text-blue-700"
                    >
                        <Plus size={18} />
                        Ajouter un espace
                    </button>
                </aside>

                {/* ÉDITION */}
                <section>
                    {selected ? (
                        <Editor key={selected.id} stop={selected} cycles={cycles} maxPhotos={maxPhotos} />
                    ) : creating ? (
                        <StopForm key={draftTitle} cycles={cycles} initialTitle={draftTitle} onCancel={() => setDraftTitle(null)} />
                    ) : (
                        <Welcome hasStops={stops.length > 0} onPick={startNew} />
                    )}
                </section>
            </div>
        </div>
    );
}

function StopItem({ stop, index, count, active }) {
    const move = (direction) =>
        router.post(`/admin/visite-virtuelle/${stop.id}/deplacer`, { direction }, { preserveScroll: true, preserveState: true });

    return (
        <div
            className={`flex items-center gap-3 rounded-2xl border bg-white p-3 transition ${
                active ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200 hover:border-slate-300"
            }`}
        >
            <span className="w-5 shrink-0 text-center text-sm font-bold text-slate-400">{index + 1}</span>
            <Link href={url(stop.id)} preserveScroll className="flex min-w-0 flex-1 items-center gap-3">
                <div className="flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                    {stop.cover ? <img src={stop.cover} alt="" className="h-full w-full object-cover" /> : <Images size={20} className="text-slate-400" />}
                </div>
                <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{stop.title}</p>
                    <p className="flex items-center gap-2 text-xs text-slate-500">
                        <span className={stop.is_published ? "text-green-600" : "text-slate-400"}>
                            {stop.is_published ? "Publié" : "Brouillon"}
                        </span>
                        · {stop.photos_count} photo{stop.photos_count > 1 ? "s" : ""}
                        {stop.has_panorama && " · 360°"}
                    </p>
                </div>
            </Link>
            <div className="flex shrink-0 flex-col">
                <IconButton label="Monter" disabled={index === 0} onClick={() => move("up")} icon={ArrowUp} />
                <IconButton label="Descendre" disabled={index === count - 1} onClick={() => move("down")} icon={ArrowDown} />
            </div>
        </div>
    );
}

function IconButton({ label, onClick, icon: Icon, disabled, danger }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            disabled={disabled}
            className={`flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition disabled:opacity-25 ${
                danger ? "hover:bg-red-50 hover:text-red-600" : "hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
            <Icon size={15} />
        </button>
    );
}

function Welcome({ hasStops, onPick }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <Compass size={32} className="text-blue-600" />
            <h2 className="mt-4 text-xl font-bold text-slate-900">
                {hasStops ? "Choisissez un espace à modifier" : "Créez la première étape de la visite"}
            </h2>
            <p className="mt-2 max-w-xl text-slate-500">
                Une étape correspond à un lieu de l'école : quelques photos, un court texte, et si un jour vous en avez
                une, une vue 360°. Voici des idées pour commencer :
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
                {SUGGESTIONS.map((title) => (
                    <button
                        key={title}
                        type="button"
                        onClick={() => onPick(title)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-800"
                    >
                        <Plus size={14} />
                        {title}
                    </button>
                ))}
            </div>
        </div>
    );
}

/* Titre, cycle et textes d'un espace (création ou modification) */
function StopForm({ stop, cycles, initialTitle = "", onCancel }) {
    const form = useForm({
        title: stop?.title ?? initialTitle,
        cycle: stop?.cycle ?? "",
        summary: stop?.summary ?? "",
        description: stop?.description ?? "",
        translations: initialTranslations(stop, ENGLISH_FIELDS),
    });

    const submit = (e) => {
        e.preventDefault();
        if (stop) form.patch(`/admin/visite-virtuelle/${stop.id}`, { preserveScroll: true });
        else form.post("/admin/visite-virtuelle");
    };

    return (
        <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">{stop ? "Présentation de l'espace" : "Nouvel espace"}</h2>
            <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
                <Field label="Nom de l'espace *" error={form.errors.title}>
                    <input value={form.data.title} onChange={(e) => form.setData("title", e.target.value)} className={inputClass} maxLength={120} required autoFocus={!stop} />
                </Field>
                <Field label="Cycle concerné" error={form.errors.cycle}>
                    <select value={form.data.cycle} onChange={(e) => form.setData("cycle", e.target.value)} className={inputClass}>
                        <option value="">Toute l'école</option>
                        {Object.entries(cycles).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                </Field>
            </div>
            <Field label="En une phrase" error={form.errors.summary} hint={`${form.data.summary.length}/300`}>
                <input
                    value={form.data.summary}
                    onChange={(e) => form.setData("summary", e.target.value)}
                    className={inputClass}
                    maxLength={300}
                    placeholder="Ex. Une cour ombragée où les élèves se retrouvent à la récréation."
                />
            </Field>
            <Field label="Description" error={form.errors.description}>
                <textarea
                    rows={4}
                    value={form.data.description}
                    onChange={(e) => form.setData("description", e.target.value)}
                    className={`${inputClass} resize-y`}
                    maxLength={3000}
                    placeholder="Ce que les familles doivent savoir sur ce lieu : équipements, activités, encadrement..."
                />
            </Field>
            {stop && <EnglishVersion form={form} fields={ENGLISH_FIELDS} />}
            <div className="flex justify-end gap-3">
                {onCancel && (
                    <button type="button" onClick={onCancel} className="rounded-xl px-5 py-3 font-semibold text-slate-600 hover:bg-slate-100">
                        Annuler
                    </button>
                )}
                <button
                    type="submit"
                    disabled={form.processing || (stop && !form.isDirty)}
                    className="rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-40"
                >
                    {stop ? "Enregistrer" : "Créer l'espace"}
                </button>
            </div>
        </form>
    );
}

function Editor({ stop, cycles, maxPhotos }) {
    const togglePublished = () => router.post(`/admin/visite-virtuelle/${stop.id}/publication`, {}, { preserveScroll: true });
    const destroy = () => {
        if (window.confirm(`Supprimer « ${stop.title} » et toutes ses photos ?`)) {
            router.delete(`/admin/visite-virtuelle/${stop.id}`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-900 px-5 py-4 text-white">
                <p className="flex items-center gap-2 font-semibold">
                    {stop.is_published ? <Eye size={18} className="text-green-400" /> : <EyeOff size={18} className="text-slate-400" />}
                    {stop.is_published ? "Visible sur le site" : "Brouillon, invisible pour les familles"}
                </p>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={togglePublished}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                            stop.is_published ? "bg-white/10 hover:bg-white/20" : "bg-green-500 text-white hover:bg-green-600"
                        }`}
                    >
                        {stop.is_published ? "Masquer" : "Publier"}
                    </button>
                    <button type="button" onClick={destroy} className="rounded-lg px-3 py-2 text-sm font-semibold text-red-300 hover:bg-red-500/20">
                        <Trash2 size={16} />
                        <span className="sr-only">Supprimer l'espace</span>
                    </button>
                </div>
            </div>

            <StopForm stop={stop} cycles={cycles} />
            <PhotoManager stop={stop} maxPhotos={maxPhotos} />
            <PanoramaManager stop={stop} />
        </div>
    );
}

function PhotoManager({ stop, maxPhotos }) {
    const input = useRef(null);
    const form = useForm({ photos: [] });
    const remaining = maxPhotos - stop.photos.length;

    const upload = (files) => {
        const list = [...files].slice(0, remaining);
        if (!list.length) return;
        form.transform(() => ({ photos: list }));
        form.post(`/admin/visite-virtuelle/${stop.id}/photos`, {
            forceFormData: true,
            preserveScroll: true,
            onFinish: () => {
                if (input.current) input.current.value = "";
            },
        });
    };

    const errors = Object.entries(form.errors).filter(([k]) => k.startsWith("photos"));

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Photos</h2>
                    <p className="text-sm text-slate-500">
                        La première photo sert d'image principale. Ajoutez une légende pour guider le regard.
                    </p>
                </div>
                <span className="text-sm font-semibold text-slate-400">
                    {stop.photos.length}/{maxPhotos}
                </span>
            </div>

            {remaining > 0 && (
                <label
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                        e.preventDefault();
                        upload(e.dataTransfer.files);
                    }}
                    className="mt-5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-300 px-6 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50/40"
                >
                    {form.processing ? (
                        <span className="font-semibold text-blue-700">Envoi en cours{form.progress ? ` (${form.progress.percentage} %)` : "..."}</span>
                    ) : (
                        <>
                            <ImagePlus size={28} className="text-blue-600" />
                            <span className="font-semibold text-slate-800">Glissez vos photos ici ou cliquez pour choisir</span>
                            <span className="text-xs text-slate-500">JPG, PNG ou WEBP, 8 Mo maximum par photo</span>
                        </>
                    )}
                    <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => upload(e.target.files)} />
                </label>
            )}
            {errors.slice(0, 3).map(([k, msg]) => (
                <p key={k} className="mt-2 text-sm text-red-600">
                    {msg}
                </p>
            ))}

            {stop.photos.length > 0 && (
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                    {stop.photos.map((photo, i) => (
                        <PhotoCard key={photo.id} photo={photo} index={i} count={stop.photos.length} />
                    ))}
                </ul>
            )}
        </div>
    );
}

function PhotoCard({ photo, index, count }) {
    const [caption, setCaption] = useState(photo.caption ?? "");
    const send = (data) => router.patch(`/admin/visite-virtuelle/photos/${photo.id}`, data, { preserveScroll: true, preserveState: true });
    const saveCaption = () => caption !== (photo.caption ?? "") && send({ caption });

    return (
        <li className="overflow-hidden rounded-xl border border-slate-200">
            <div className="relative aspect-[4/3] bg-slate-100">
                <img src={photo.url} alt={caption} className="h-full w-full object-cover" />
                {index === 0 && (
                    <span className="absolute left-2 top-2 rounded-md bg-blue-700 px-2 py-1 text-xs font-semibold text-white">Image principale</span>
                )}
            </div>
            <div className="flex items-center gap-1 p-2">
                <input
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    onBlur={saveCaption}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), e.currentTarget.blur())}
                    maxLength={200}
                    placeholder="Légende"
                    aria-label="Légende de la photo"
                    className="min-w-0 flex-1 rounded-lg px-2 py-1.5 text-sm outline-none focus:bg-slate-50"
                />
                <IconButton label="Avancer" disabled={index === 0} onClick={() => send({ direction: "up" })} icon={ArrowUp} />
                <IconButton label="Reculer" disabled={index === count - 1} onClick={() => send({ direction: "down" })} icon={ArrowDown} />
                <IconButton
                    label="Supprimer la photo"
                    danger
                    onClick={() =>
                        window.confirm("Supprimer cette photo ?") &&
                        router.delete(`/admin/visite-virtuelle/photos/${photo.id}`, { preserveScroll: true, preserveState: true })
                    }
                    icon={Trash2}
                />
            </div>
        </li>
    );
}

function PanoramaManager({ stop }) {
    const form = useForm({ panorama: null });

    const upload = (file) => {
        if (!file) return;
        form.transform(() => ({ panorama: file }));
        form.post(`/admin/visite-virtuelle/${stop.id}/panorama`, { forceFormData: true, preserveScroll: true });
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Orbit size={20} className="text-blue-600" />
                Vue 360° <span className="text-sm font-normal text-slate-400">(facultatif)</span>
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-500">
                Si vous obtenez un jour une photo panoramique à 360° de cet espace (prise avec une caméra 360), ajoutez-la ici :
                les familles pourront tourner la vue à la souris ou au doigt. Format attendu : image équirectangulaire JPG,
                deux fois plus large que haute, 20 Mo maximum.
            </p>

            {stop.panorama ? (
                <div className="mt-5">
                    <div className="aspect-[16/9] overflow-hidden rounded-xl bg-slate-900">
                        <Suspense fallback={<div className="h-full w-full animate-pulse bg-slate-800" />}>
                            <Panorama360 src={stop.panorama} title={stop.title} />
                        </Suspense>
                    </div>
                    <button
                        type="button"
                        onClick={() => router.delete(`/admin/visite-virtuelle/${stop.id}/panorama`, { preserveScroll: true })}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
                    >
                        <Trash2 size={15} />
                        Retirer la vue 360°
                    </button>
                </div>
            ) : (
                <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-blue-700 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50">
                    <Upload size={16} />
                    {form.processing ? "Envoi..." : "Ajouter une vue 360°"}
                    <input type="file" accept="image/jpeg,image/webp" className="sr-only" onChange={(e) => upload(e.target.files[0])} />
                </label>
            )}
            {form.errors.panorama && <p className="mt-2 text-sm text-red-600">{form.errors.panorama}</p>}
        </div>
    );
}
