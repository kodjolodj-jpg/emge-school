import {
    ArrowDown,
    ArrowUp,
    Clapperboard,
    Eye,
    EyeOff,
    FileVideo,
    Languages,
    LoaderCircle,
    Link2,
    Play,
    Sparkles,
    Trash2,
    Upload,
} from "lucide-react";
import { router, useForm, usePage } from "@inertiajs/react";
import { useRef, useState } from "react";

import { UploadProgress, inputClass } from "./FormKit";
import { translateTexts } from "./EnglishVersion";

/*
|--------------------------------------------------------------------------
| Vidéos d'un événement ou de la galerie : fichier envoyé ou lien
|--------------------------------------------------------------------------
*/

const SOURCES = { file: "Fichier", youtube: "YouTube", vimeo: "Vimeo", facebook: "Facebook" };

/* Reconnaissance côté navigateur, pour prévenir l'utilisateur avant l'envoi */
const detectLink = (url) => {
    const value = url.trim().toLowerCase();
    if (!/^https?:\/\//.test(value)) return null;
    if (/(^|\.|\/\/)(youtube\.com|youtu\.be)\//.test(value)) return "YouTube";
    if (/(^|\.|\/\/)vimeo\.com\//.test(value)) return "Vimeo";
    if (/(^|\.|\/\/)(facebook\.com|fb\.watch)\//.test(value)) return "Facebook";
    return null;
};

/* Entrée dans un champ ne doit pas envoyer le formulaire de l'événement */
const onEnter = (action) => (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        action(e);
    }
};

export default function VideoManager({ videos = [], evenementId = null, categories = null, maxMb = 0 }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-start gap-3">
                <div className="rounded-xl bg-blue-50 p-2.5">
                    <Clapperboard size={20} className="text-blue-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">Vidéos</h2>
                    <p className="text-sm text-slate-500">
                        Envoyez une vidéo depuis votre appareil ou collez un lien YouTube, Vimeo ou Facebook.
                    </p>
                </div>
            </div>

            <AddVideoForm evenementId={evenementId} categories={categories} maxMb={maxMb} />

            {videos.length > 0 && (
                <ul className="mt-6 space-y-3">
                    {videos.map((video, i) => (
                        <VideoRow key={video.id} video={video} index={i} count={videos.length} categories={categories} />
                    ))}
                </ul>
            )}
        </div>
    );
}

function AddVideoForm({ evenementId, categories, maxMb }) {
    const [mode, setMode] = useState("file");
    const [sizeError, setSizeError] = useState(null);
    const fileInput = useRef(null);

    const form = useForm({
        evenement_id: evenementId,
        category: categories ? "Activités" : null,
        title: "",
        caption: "",
        video: null,
        url: "",
    });

    const detected = mode === "link" ? detectLink(form.data.url) : null;

    const chooseFile = (file) => {
        setSizeError(null);
        if (file && maxMb && file.size > maxMb * 1024 * 1024) {
            setSizeError(
                `Cette vidéo fait ${Math.round(file.size / 1048576)} Mo, au-delà de la limite de ${maxMb} Mo. Publiez-la sur YouTube ou Facebook et collez le lien.`
            );
            form.setData("video", null);
            if (fileInput.current) fileInput.current.value = "";
            return;
        }
        form.setData("video", file ?? null);
    };

    const submit = () => {
        form.transform((data) => (mode === "file" ? { ...data, url: "" } : { ...data, video: null }));
        form.post("/admin/videos", {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset("title", "caption", "video", "url");
                if (fileInput.current) fileInput.current.value = "";
            },
        });
    };

    const ready = mode === "file" ? Boolean(form.data.video) : Boolean(detected);

    return (
        // Pas de <form> : ce bloc peut se trouver dans le formulaire de l'événement.
        <div className="space-y-4 rounded-2xl bg-slate-50 p-5">
            <div className="inline-flex rounded-xl bg-white p-1 ring-1 ring-slate-200">
                <ModeButton active={mode === "file"} onClick={() => setMode("file")} icon={Upload} label="Envoyer un fichier" />
                <ModeButton active={mode === "link"} onClick={() => setMode("link")} icon={Link2} label="Coller un lien" />
            </div>

            {mode === "file" ? (
                <div>
                    <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 py-4 transition hover:border-blue-400">
                        <FileVideo size={22} className="shrink-0 text-blue-600" />
                        <span className="min-w-0 flex-1">
                            <span className="block truncate font-semibold text-slate-800">
                                {form.data.video ? form.data.video.name : "Choisir une vidéo"}
                            </span>
                            <span className="text-xs text-slate-500">
                                MP4, WebM ou MOV{maxMb ? `, ${maxMb} Mo maximum` : ""}
                            </span>
                        </span>
                        <input
                            ref={fileInput}
                            type="file"
                            accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                            className="sr-only"
                            onChange={(e) => chooseFile(e.target.files?.[0])}
                        />
                    </label>
                    {(sizeError || form.errors.video) && <p className="mt-2 text-sm text-red-600">{sizeError || form.errors.video}</p>}
                </div>
            ) : (
                <div>
                    <input
                        type="url"
                        value={form.data.url}
                        onChange={(e) => form.setData("url", e.target.value)}
                        onKeyDown={onEnter(() => ready && !form.processing && submit())}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className={inputClass}
                    />
                    {form.data.url && (
                        <p className={`mt-2 text-sm ${detected ? "text-green-700" : "text-amber-700"}`}>
                            {detected ? `Lien ${detected} reconnu.` : "Collez un lien YouTube, Vimeo ou Facebook."}
                        </p>
                    )}
                    {form.errors.url && <p className="mt-2 text-sm text-red-600">{form.errors.url}</p>}
                </div>
            )}

            <div className={`grid gap-3 ${categories ? "sm:grid-cols-[1fr_200px]" : ""}`}>
                <input
                    value={form.data.title}
                    onChange={(e) => form.setData("title", e.target.value)}
                    onKeyDown={onEnter(() => ready && !form.processing && submit())}
                    placeholder="Titre (facultatif)"
                    maxLength={255}
                    className={inputClass}
                />
                {categories && (
                    <select value={form.data.category} onChange={(e) => form.setData("category", e.target.value)} className={inputClass} aria-label="Catégorie">
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                )}
            </div>
            <input
                value={form.data.caption}
                onChange={(e) => form.setData("caption", e.target.value)}
                onKeyDown={onEnter(() => ready && !form.processing && submit())}
                placeholder="Légende (facultatif)"
                maxLength={500}
                className={inputClass}
            />

            <UploadProgress progress={form.progress} />

            <button
                type="button"
                onClick={submit}
                disabled={!ready || form.processing}
                className="rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-40"
            >
                {form.processing ? "Envoi en cours..." : "Ajouter la vidéo"}
            </button>
        </div>
    );
}

function ModeButton({ active, onClick, icon: Icon, label }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                active ? "bg-blue-700 text-white" : "text-slate-600 hover:text-slate-900"
            }`}
        >
            <Icon size={16} />
            {label}
        </button>
    );
}

function VideoRow({ video, index, count, categories }) {
    const [title, setTitle] = useState(video.title ?? "");
    const [caption, setCaption] = useState(video.caption ?? "");
    const [showEnglish, setShowEnglish] = useState(false);

    const patch = (data) => router.patch(`/admin/videos/${video.id}`, data, { preserveScroll: true, preserveState: true });
    const move = (direction) => router.post(`/admin/videos/${video.id}/deplacer`, { direction }, { preserveScroll: true, preserveState: true });
    const remove = () =>
        window.confirm("Supprimer cette vidéo ?") && router.delete(`/admin/videos/${video.id}`, { preserveScroll: true, preserveState: true });

    return (
        <li
            className={`flex flex-col gap-4 rounded-xl border p-3 sm:flex-row ${video.is_published ? "border-slate-200" : "border-dashed border-slate-300 bg-slate-50"}`}>
            <a
                href={video.source === "file" ? video.src : video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-lg bg-blue-950 sm:w-44"
                title="Ouvrir la vidéo"
            >
                {video.thumbnail ? (
                    <img src={video.thumbnail} alt="" className="h-full w-full object-cover" />
                ) : video.source === "file" ? (
                    <video src={`${video.src}#t=0.5`} preload="metadata" muted className="h-full w-full object-cover" />
                ) : null}
                <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-blue-800">
                        <Play size={16} fill="currentColor" />
                    </span>
                </span>
                <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white">
                    {SOURCES[video.source]}
                </span>
            </a>

            <div className="min-w-0 flex-1 space-y-2">
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onBlur={() => title !== (video.title ?? "") && patch({ title })}
                    onKeyDown={onEnter((e) => e.target.blur())}
                    placeholder="Titre"
                    aria-label="Titre de la vidéo"
                    className="w-full rounded-lg px-2 py-1.5 font-semibold text-slate-900 outline-none focus:bg-slate-50"
                />
                <input
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    onBlur={() => caption !== (video.caption ?? "") && patch({ caption })}
                    onKeyDown={onEnter((e) => e.target.blur())}
                    placeholder="Légende"
                    aria-label="Légende de la vidéo"
                    className="w-full rounded-lg px-2 py-1.5 text-sm text-slate-600 outline-none focus:bg-slate-50"
                />
                {categories && (
                    <select
                        value={video.category ?? ""}
                        onChange={(e) => patch({ category: e.target.value })}
                        aria-label="Catégorie"
                        className="rounded-lg border border-slate-200 px-2 py-1 text-sm text-slate-600"
                    >
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                )}
                <button
                    type="button"
                    onClick={() => setShowEnglish((v) => !v)}
                    aria-expanded={showEnglish}
                    className="ml-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                >
                    <Languages size={14} />
                    {video.translations?.en?.title ? "Version anglaise" : "Ajouter la version anglaise"}
                </button>
                {showEnglish && <VideoEnglish video={video} title={title} caption={caption} onSave={patch} />}
            </div>

            <div className="flex shrink-0 items-start gap-1">
                <RowButton label="Monter" icon={ArrowUp} disabled={index === 0} onClick={() => move("up")} />
                <RowButton label="Descendre" icon={ArrowDown} disabled={index === count - 1} onClick={() => move("down")} />
                <RowButton
                    label={video.is_published ? "Masquer du site" : "Afficher sur le site"}
                    icon={video.is_published ? Eye : EyeOff}
                    onClick={() => patch({ is_published: !video.is_published })}
                />
                <RowButton label="Supprimer" icon={Trash2} danger onClick={remove} />
            </div>
        </li>
    );
}

/* Titre et légende en anglais d'une vidéo, enregistrés en quittant le champ */
function VideoEnglish({ video, title, caption, onSave }) {
    const { autoTranslate } = usePage().props;
    const [values, setValues] = useState({ title: video.translations?.en?.title ?? "", caption: video.translations?.en?.caption ?? "" });
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);

    const save = (next) => onSave({ translations: { en: next } });
    const update = (name, value) => setValues((v) => ({ ...v, [name]: value }));

    const auto = async () => {
        setBusy(true);
        setError(null);
        try {
            const result = await translateTexts({ title, caption });
            const next = { ...values, ...result };
            setValues(next);
            save(next);
        } catch (e) {
            setError(e.message);
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="mt-2 space-y-2 rounded-lg bg-blue-50/60 p-2">
            {["title", "caption"].map((name) => (
                <input
                    key={name}
                    lang="en"
                    value={values[name]}
                    onChange={(e) => update(name, e.target.value)}
                    onBlur={() => save(values)}
                    onKeyDown={onEnter((e) => e.target.blur())}
                    placeholder={name === "title" ? "Titre en anglais" : "Légende en anglais"}
                    aria-label={name === "title" ? "Titre en anglais" : "Légende en anglais"}
                    className="w-full rounded-lg bg-white px-2 py-1.5 text-sm text-slate-700 outline-none ring-1 ring-inset ring-slate-200 focus:ring-blue-300"
                />
            ))}
            {autoTranslate && (title || caption) && (
                <button type="button" onClick={auto} disabled={busy} className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 disabled:opacity-50">
                    {busy ? <LoaderCircle size={13} className="animate-spin" /> : <Sparkles size={13} />}
                    {busy ? "Traduction..." : "Traduire automatiquement"}
                </button>
            )}
            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    );
}

function RowButton({ label, icon: Icon, onClick, disabled, danger }) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            onClick={onClick}
            disabled={disabled}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition disabled:opacity-25 ${
                danger ? "hover:bg-red-50 hover:text-red-600" : "hover:bg-slate-100 hover:text-slate-900"
            }`}
        >
            <Icon size={17} />
        </button>
    );
}
