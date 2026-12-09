import { Clapperboard, ExternalLink, Play, X } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";
import { t, lp } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Galerie de vidéos : fichiers envoyés et liens YouTube, Vimeo ou Facebook
|--------------------------------------------------------------------------
| Les lecteurs externes ne se chargent qu'au clic, pour garder la page légère.
*/

const SOURCE_LABELS = { youtube: "YouTube", vimeo: "Vimeo", facebook: "Facebook" };

export default function VideoGallery({ videos = [], withFilters = false }) {
    const [category, setCategory] = useState("Toutes");
    const [active, setActive] = useState(null);

    const categories = useMemo(
        () => ["Toutes", ...new Set(videos.map((v) => v.category).filter(Boolean))],
        [videos]
    );
    const shown = category === "Toutes" ? videos : videos.filter((v) => v.category === category);

    return (
        <>
            {withFilters && categories.length > 2 && (
                <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
                    {categories.map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setCategory(c)}
                            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                                category === c
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                            }`}
                        >
                            {t(c)}
                        </button>
                    ))}
                </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map((video) => (
                    <VideoCard key={video.id} video={video} onPlay={() => setActive(video)} />
                ))}
            </div>

            {active && <VideoModal video={active} onClose={() => setActive(null)} />}
        </>
    );
}

function VideoCard({ video, onPlay }) {
    const label = video.title || video.caption || video.evenement?.title || t("Vidéo");

    return (
        <article className="card-lift group overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <button type="button" onClick={onPlay} className="relative block aspect-video w-full overflow-hidden bg-blue-950" aria-label={t("Lire : {label}", {
                label: label
            })}>
                <VideoThumbnail video={video} />
                <span className="absolute inset-0 bg-gradient-to-t from-blue-950/70 via-transparent to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-blue-800 shadow-xl transition group-hover:scale-110">
                    <Play size={26} className="translate-x-0.5" fill="currentColor" />
                </span>
                {SOURCE_LABELS[video.source] && (
                    <span className="absolute right-3 top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white">
                        {SOURCE_LABELS[video.source]}
                    </span>
                )}
            </button>
            <div className="p-5">
                {video.category && <p className="text-xs font-semibold text-blue-600">{t(video.category)}</p>}
                <h3 className="mt-1 font-bold leading-snug text-slate-900">{label}</h3>
                {video.caption && video.title && <p className="mt-2 line-clamp-2 text-sm text-slate-500">{video.caption}</p>}
                {video.evenement && (
                    <Link
                        href={lp(`/evenements/${video.evenement.slug}`)}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                        {video.evenement.title}
                        <ExternalLink size={14} />
                    </Link>
                )}
            </div>
        </article>
    );
}

function VideoThumbnail({ video }) {
    if (video.thumbnail) {
        return <img src={video.thumbnail} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />;
    }

    if (video.source === "file") {
        // La première image de la vidéo sert d'aperçu.
        return <video src={`${video.src}#t=0.5`} preload="metadata" muted playsInline className="h-full w-full object-cover" />;
    }

    return (
        <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blue-800 to-blue-950">
            <Clapperboard size={40} className="text-blue-300" />
        </span>
    );
}

function VideoModal({ video, onClose }) {
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    const title = video.title || video.caption || t("Vidéo");

    return (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" role="dialog" aria-modal="true" aria-label={title}>
            <button type="button" aria-label={t("Fermer")} onClick={onClose} className="absolute inset-0" />
            <div className="relative w-full max-w-5xl">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={t("Fermer la vidéo")}
                    className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                    <X size={22} />
                </button>
                <div className="aspect-video overflow-hidden rounded-2xl bg-black">
                    <VideoPlayer video={video} autoPlay />
                </div>
                {(video.title || video.caption) && (
                    <div className="mt-4 text-white">
                        {video.title && <p className="font-semibold">{video.title}</p>}
                        {video.caption && <p className="mt-1 text-sm text-white/75">{video.caption}</p>}
                    </div>
                )}
            </div>
        </div>
    );
}

/* Lecteur : fichier envoyé ou lecteur intégré du site d'origine */
export function VideoPlayer({ video, autoPlay = false }) {
    const title = video.title || video.caption || t("Vidéo");

    if (video.source === "file") {
        return (
            <video src={video.src} controls autoPlay={autoPlay} playsInline preload="metadata" className="h-full w-full">
                {t("Votre navigateur ne peut pas lire cette vidéo.")}
            </video>
        );
    }

    const src = autoPlay ? `${video.src}${video.src.includes("?") ? "&" : "?"}autoplay=1` : video.src;

    return (
        <iframe
            src={src}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full"
        />
    );
}

/* Vidéo affichée dans la page : aperçu, puis lecteur au clic */
export function InlineVideo({ video }) {
    const [playing, setPlaying] = useState(video.source === "file");
    const label = video.title || video.caption || t("Vidéo");

    return (
        <div className="group relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
            {playing ? (
                <VideoPlayer video={video} autoPlay={video.source !== "file"} />
            ) : (
                <button type="button" onClick={() => setPlaying(true)} className="block h-full w-full" aria-label={t("Lire : {label}", {
                    label: label
                })}>
                    <VideoThumbnail video={video} />
                    <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-blue-800 shadow-xl transition group-hover:scale-110">
                        <Play size={32} className="translate-x-0.5" fill="currentColor" />
                    </span>
                </button>
            )}
        </div>
    );
}
