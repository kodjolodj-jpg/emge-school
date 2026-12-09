import {
    ArrowRight,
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

function categoryStyle(category = "") {
    const value = category.toLowerCase();
    return CATEGORY_STYLES.find((s) => s.match.some((m) => value.includes(m))) ?? DEFAULT_STYLE;
}

function parseDate(value) {
    if (!value) return null;
    const d = new Date(`${String(value).slice(0, 10)}T00:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
}

function daysFromToday(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((date - today) / 86400000);
}

function statusOf(date) {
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
const formatTime = (time) => (time ? String(time).slice(0, 5).replace(":", isEnglish ? ":" : "h") : "");

export default function EventCard({ event }) {
    const date = parseDate(event.event_date);
    const status = statusOf(date);
    const past = status?.label === "Passé";
    const style = categoryStyle(event.category);
    const CategoryIcon = style.icon;

    return (
        <article
            className={`card-lift group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white ${
                past ? "[--accent:var(--color-slate-400)]" : "[--accent:var(--color-green-500)]"
            }`}
        >
            {/* VISUEL */}
            <div className="relative aspect-[4/3] overflow-hidden bg-blue-950">
                {event.image ? (
                    <img
                        src={`/storage/${event.image}`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-110 ${
                            past ? "grayscale-[60%] group-hover:grayscale-0" : ""
                        }`}
                    />
                ) : event.video?.thumbnail || event.video?.source === "file" ? (
                    // Pas de photo : l'image de la première vidéo sert de couverture.
                    event.video.thumbnail ? (
                        <img
                            src={event.video.thumbnail}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                        />
                    ) : (
                        <video
                            src={`${event.video.src}#t=0.5`}
                            preload="metadata"
                            muted
                            playsInline
                            className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                        />
                    )
                ) : (
                    <div className="dot-grid relative flex h-full items-center justify-center bg-blue-900">
                        <div className={`absolute inset-0 bg-gradient-to-br ${style.glow} to-transparent`} />
                        <CategoryIcon
                            size={72}
                            strokeWidth={1.25}
                            className="relative text-white/80 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110"
                        />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-blue-950/10 to-transparent" />

                {/* Date */}
                {date && (
                    <div className="absolute left-4 top-4 flex min-w-[4.25rem] flex-col items-center rounded-2xl bg-white px-3 py-2 text-center shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
                        <span className="text-[0.7rem] font-semibold uppercase tracking-wide text-green-600">
                            {date.toLocaleDateString(dateLocale, { weekday: "short" }).replace(".", "")}
                        </span>
                        <span className="font-display text-3xl font-semibold leading-none text-blue-950">
                            {date.toLocaleDateString(dateLocale, { day: "2-digit" })}
                        </span>
                        <span className="mt-0.5 text-xs font-semibold uppercase text-slate-500">
                            {date.toLocaleDateString(dateLocale, { month: "short" }).replace(".", "")}
                        </span>
                    </div>
                )}

                {/* Statut */}
                {status && (
                    <span
                        className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow backdrop-blur-sm ${status.className}`}
                    >
                        {status.label}
                    </span>
                )}

                {/* Vidéos */}
                {event.video && (
                    <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                        <Play size={12} fill="currentColor" />
                        {event.video.count > 1 ? t("{v0} vidéos", {
                            v0: event.video.count
                        }) : t("Vidéo")}
                    </span>
                )}

                {/* Catégorie */}
                {event.category && (
                    <span
                        className={`absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg ${style.chip}`}
                    >
                        <CategoryIcon size={14} />
                        {t(event.category)}
                    </span>
                )}
            </div>

            {/* CONTENU */}
            <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug text-blue-950 transition-colors group-hover:text-blue-700">
                    <Link href={lp(`/evenements/${event.slug}`)} className="after:absolute after:inset-0 after:z-[1]">
                        {event.title}
                    </Link>
                </h3>

                {event.excerpt && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">{event.excerpt}</p>
                )}

                <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-600">
                    {event.start_time && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5">
                            <Clock size={13} className="text-blue-600" />
                            {event.end_time
                                ? t("{start} à {end}", { start: formatTime(event.start_time), end: formatTime(event.end_time) })
                                : formatTime(event.start_time)}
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
                    <span className="inline-flex items-center gap-2 font-semibold text-blue-700">
                        {past ? t("Revoir l'événement") : t("Voir l'événement")}
                        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                    </span>

                    {!past && date && (
                        <button
                            type="button"
                            onClick={() => downloadIcs(event, date)}
                            className="relative z-[2] inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-600 hover:text-white active:scale-95"
                            aria-label={t("Ajouter « {v0} » à mon agenda", {
                                v0: event.title
                            })}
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

function downloadIcs(event, date) {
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
