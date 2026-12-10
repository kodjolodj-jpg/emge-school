import {
    Award,
    Bus,
    CalendarDays,
    CalendarPlus,
    Clock,
    MapPin,
    Music,
    PartyPopper,
    PenLine,
    Play,
    Trophy,
    Users,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { t, lp, dateLocale, isEnglish } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Carte d'événement (pages Événements et Actualités)
|--------------------------------------------------------------------------
*/

const CATEGORY_STYLES = [
    { match: ["fête", "fete", "célébration", "noël", "carnaval"], icon: PartyPopper, chip: "bg-sun-400 text-blue-950", glow: "from-sun-400/40" },
    { match: ["réunion", "reunion", "parent", "assemblée"], icon: Users, chip: "bg-blue-600 text-white", glow: "from-blue-500/40" },
    { match: ["sortie", "excursion", "visite", "voyage"], icon: Bus, chip: "bg-green-500 text-white", glow: "from-green-500/40" },
    { match: ["sport", "match", "tournoi", "olymp"], icon: Trophy, chip: "bg-green-600 text-white", glow: "from-green-500/40" },
    { match: ["cérémonie", "ceremonie", "remise", "prix", "graduation"], icon: Award, chip: "bg-indigo-600 text-white", glow: "from-indigo-500/40" },
    { match: ["culture", "spectacle", "musique", "théâtre", "concert"], icon: Music, chip: "bg-indigo-500 text-white", glow: "from-indigo-500/40" },
    { match: ["examen", "évaluation", "concours", "composition"], icon: PenLine, chip: "bg-blue-800 text-white", glow: "from-blue-600/40" },
];

const DEFAULT_STYLE = { icon: CalendarDays, chip: "bg-blue-700 text-white", glow: "from-blue-500/40" };

export function categoryStyle(category = "") {
    const value = category.toLowerCase();
    return CATEGORY_STYLES.find((s) => s.match.some((m) => value.includes(m))) ?? DEFAULT_STYLE;
}

export function parseDate(value) {
    if (!value) return null;
    const d = new Date(`${String(value).slice(0, 10)}T00:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
}

function daysFromToday(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((date - today) / 86400000);
}

export function statusOf(date) {
    if (!date) return null;
    const diff = daysFromToday(date);

    if (diff < 0) return { label: t("Passé"), className: "bg-slate-900/70 text-white" };
    if (diff === 0) return { label: t("Aujourd'hui"), className: "bg-sun-400 text-blue-950 animate-pulse" };
    if (diff === 1) return { label: t("Demain"), className: "bg-green-500 text-white" };
    if (diff <= 14) return { label: t("Dans {diff} jours", {
        diff: diff
    }), className: "bg-green-500 text-white" };
    return { label: t("À venir"), className: "bg-white/90 text-blue-900" };
}

// 14h30 en français, 14:30 en anglais
export const formatTime = (time) => (time ? String(time).slice(0, 5).replace(":", isEnglish ? ":" : "h") : "");

/** Horaire : « 09h00 à 12h00 », ou l'heure de début seule. */
export const eventTime = (event) =>
    event.end_time
        ? t("{start} à {end}", { start: formatTime(event.start_time), end: formatTime(event.end_time) })
        : formatTime(event.start_time);

/** Date complète : « samedi 12 décembre 2026 ». */
export const longDate = (date) =>
    date
        ? date.toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long", year: "numeric" })
        : "";

/** Visuel d'un événement : photo, sinon image de sa vidéo, sinon pictogramme de la catégorie. */
export function EventVisual({ event, past = false, className = "", eager = false }) {
    const style = categoryStyle(event.category);
    const CategoryIcon = style.icon;
    const media = `h-full w-full object-cover transition-all duration-700 ${className}`;

    if (event.image) {
        return (
            <img
                src={event.image.startsWith("blob:") ? event.image : `/storage/${event.image}`}
                alt=""
                loading={eager ? "eager" : "lazy"}
                decoding="async"
                className={`${media} ${past ? "grayscale-[60%] group-hover:grayscale-0" : ""}`}
            />
        );
    }

    if (event.video?.thumbnail) {
        return <img src={event.video.thumbnail} alt="" loading="lazy" className={media} />;
    }

    if (event.video?.source === "file") {
        return <video src={`${event.video.src}#t=0.5`} preload="metadata" muted playsInline className={media} />;
    }

    return (
        <div className="dot-grid relative flex h-full items-center justify-center bg-blue-900">
            <div className={`absolute inset-0 bg-gradient-to-br ${style.glow} to-transparent`} />
            <CategoryIcon
                size={64}
                strokeWidth={1.25}
                className="relative text-white/80 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110"
            />
        </div>
    );
}

/*
 * Carte d'événement : le visuel flotte au-dessus de la carte, avec une ombre
 * colorée, puis viennent la date, le titre, le résumé et le bouton.
 */
export default function EventCard({ event, preview = false }) {
    const date = parseDate(event.event_date);
    const status = statusOf(date);
    const past = status?.label === t("Passé");
    const style = categoryStyle(event.category);
    const CategoryIcon = style.icon;

    return (
        <article className="group relative mt-10 flex h-full flex-col rounded-[1.75rem] bg-white px-5 pb-6 shadow-[0_18px_60px_-24px_rgba(16,53,134,0.35)] ring-1 ring-slate-200/70 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-24px_rgba(16,53,134,0.45)]">
            {/* VISUEL FLOTTANT */}
            <div className="relative -mt-10 aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-blue-950 shadow-[0_16px_40px_-14px_rgba(16,53,134,0.55)] transition-transform duration-500 group-hover:-translate-y-1">
                <EventVisual event={event} past={past} className="group-hover:scale-105" />

                <div className="absolute inset-0 bg-gradient-to-br from-blue-700/25 via-transparent to-green-600/20" />

                {status && (
                    <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold shadow backdrop-blur-sm ${status.className}`}>
                        {status.label}
                    </span>
                )}

                {event.video && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        <Play size={12} fill="currentColor" />
                        {event.video.count > 1 ? t("{v0} vidéos", { v0: event.video.count }) : t("Vidéo")}
                    </span>
                )}
            </div>

            {/* CONTENU */}
            <div className="flex flex-1 flex-col px-1 pt-6">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
                    {date && <span className="first-letter:uppercase">{longDate(date)}</span>}
                    {event.category && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                            <CategoryIcon size={14} />
                            {t(event.category)}
                        </span>
                    )}
                </p>

                <h3 className="mt-2 text-xl font-bold leading-snug text-blue-900 transition-colors group-hover:text-blue-700">
                    {preview ? (
                        event.title || t("Titre de l'événement")
                    ) : (
                        <Link href={lp(`/evenements/${event.slug}`)} className="after:absolute after:inset-0 after:z-[1]">
                            {event.title}
                        </Link>
                    )}
                </h3>

                {event.excerpt && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{event.excerpt}</p>}

                <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
                    {event.start_time && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <Clock size={13} className="text-blue-600" />
                            {eventTime(event)}
                        </span>
                    )}
                    {event.location && (
                        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <MapPin size={13} className="shrink-0 text-green-600" />
                            <span className="truncate">{event.location}</span>
                        </span>
                    )}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-blue-800 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.6)] transition-transform duration-300 group-hover:-translate-y-0.5">
                        {past ? t("Revoir l'événement") : t("Voir l'événement")}
                    </span>

                    {!past && date && !preview && (
                        <button
                            type="button"
                            onClick={() => downloadIcs(event, date)}
                            className="relative z-[2] inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-600 hover:text-white active:scale-95"
                            aria-label={t("Ajouter « {v0} » à mon agenda", { v0: event.title })}
                        >
                            <CalendarPlus size={15} />
                            {t("Agenda")}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

/*
|--------------------------------------------------------------------------
| Fichier .ics pour ajouter l'événement à l'agenda du téléphone
|--------------------------------------------------------------------------
*/

export function downloadIcs(event, date) {
    const pad = (n) => String(n).padStart(2, "0");
    const ymd = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
    const hm = (t) => String(t).slice(0, 5).replace(":", "") + "00";
    const escape = (text = "") => String(text).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

    let start;
    let end;
    if (event.start_time) {
        start = `DTSTART:${ymd}T${hm(event.start_time)}`;
        end = `DTEND:${ymd}T${hm(event.end_time || event.start_time)}`;
    } else {
        const next = new Date(date);
        next.setDate(next.getDate() + 1);
        start = `DTSTART;VALUE=DATE:${ymd}`;
        end = `DTEND;VALUE=DATE:${next.getFullYear()}${pad(next.getMonth() + 1)}${pad(next.getDate())}`;
    }

    const url = `${window.location.origin}/evenements/${event.slug}`;
    const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//CSB EMGE//Evenements//FR",
        "BEGIN:VEVENT",
        `UID:evenement-${event.id ?? event.slug}@emge`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
        start,
        end,
        `SUMMARY:${escape(event.title)}`,
        event.location ? `LOCATION:${escape(event.location)}` : null,
        `DESCRIPTION:${escape(event.excerpt || "")}\\n${url}`,
        `URL:${url}`,
        "END:VEVENT",
        "END:VCALENDAR",
    ]
        .filter(Boolean)
        .join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${event.slug || "evenement"}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
