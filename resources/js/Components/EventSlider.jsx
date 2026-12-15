import { useEffect, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Clock, MapPin, Pause, Play } from "lucide-react";

import { EventVisual, eventTime, longDate, parseDate, statusOf } from "./EventCard";
import { t, lp } from "../lib/i18n";

const DELAY = 6000;

const arrowClass =
    "flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-700 shadow ring-1 ring-slate-200 transition-colors hover:bg-blue-600 hover:text-white";

/*
|--------------------------------------------------------------------------
| Carrousel d'événements
|--------------------------------------------------------------------------
| Le visuel flotte à moitié hors de la carte (au-dessus sur téléphone),
| les textes apparaissent l'un après l'autre. Les événements défilent seuls
| (pause au survol ou avec le bouton dédié) ; des flèches et des points
| permettent de passer d'un événement à l'autre (verticaux sur grand écran).
*/
export default function EventSlider({ events = [] }) {
    const [current, setCurrent] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [stopped, setStopped] = useState(false);
    const touchX = useRef(null);
    const count = events.length;

    useEffect(() => setCurrent(0), [events]);

    useEffect(() => {
        if (count <= 1 || hovered || stopped) {
            return;
        }

        const id = setTimeout(() => setCurrent((i) => (i + 1) % count), DELAY);
        return () => clearTimeout(id);
    }, [current, count, hovered, stopped]);

    if (!count) {
        return null;
    }

    const go = (step) => setCurrent((i) => (i + step + count) % count);
    const event = events[current];
    const date = parseDate(event.event_date);
    const status = statusOf(date);
    const step = (index) => ({ animationDelay: `${index * 110}ms` });

    return (
        <div
            className="relative mx-auto mt-24 max-w-5xl lg:mt-16 lg:pl-24"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - (touchX.current ?? 0);
                if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            }}
            aria-roledescription="carrousel"
            aria-label={t("Événements de l'école")}
        >
            <div className="relative rounded-[1.75rem] bg-white px-6 pb-8 shadow-[0_18px_80px_-30px_rgba(16,53,134,0.4)] ring-1 ring-slate-200/70 sm:px-8 lg:flex lg:min-h-[22rem] lg:items-center lg:gap-10 lg:py-10 lg:pl-0 lg:pr-20">
                {/* VISUELS FLOTTANTS (fondu de l'un à l'autre) */}
                <div className="relative -mt-16 aspect-[16/11] w-full shrink-0 overflow-hidden rounded-[1.25rem] bg-blue-950 shadow-[0_18px_50px_-14px_rgba(16,53,134,0.6)] lg:-ml-24 lg:mt-0 lg:aspect-auto lg:h-72 lg:w-[23rem]">
                    {events.map((item, index) => (
                        <div
                            key={item.id}
                            aria-hidden={index !== current}
                            className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"}`}
                        >
                            <EventVisual event={item} eager={index === 0} />
                        </div>
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-700/30 via-transparent to-green-600/25" />
                    {status && (
                        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow backdrop-blur-sm ${status.className}`}>
                            {status.label}
                        </span>
                    )}
                </div>

                {/* FLÈCHES, POINTS ET PAUSE */}
                {count > 1 && (
                    <div className="mt-6 flex items-center justify-center gap-3 lg:absolute lg:right-5 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:flex-col">
                        <button
                            type="button"
                            onClick={() => go(-1)}
                            aria-label={t("Événement précédent")}
                            className={arrowClass}
                        >
                            <ChevronLeft size={20} className="lg:hidden" />
                            <ChevronUp size={20} className="hidden lg:block" />
                        </button>

                        <div className="flex items-center gap-2 lg:flex-col">
                            {events.map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setCurrent(index)}
                                    aria-label={t("Afficher : {v0}", { v0: item.title })}
                                    aria-current={index === current}
                                    className={`rounded-full transition-all duration-300 ${
                                        index === current
                                            ? "h-2.5 w-8 bg-blue-600 lg:h-8 lg:w-2.5"
                                            : "h-2.5 w-2.5 bg-slate-300 hover:bg-slate-400"
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => go(1)}
                            aria-label={t("Événement suivant")}
                            className={arrowClass}
                        >
                            <ChevronRight size={20} className="lg:hidden" />
                            <ChevronDown size={20} className="hidden lg:block" />
                        </button>

                        <button
                            type="button"
                            onClick={() => setStopped((value) => !value)}
                            aria-label={stopped ? t("Reprendre le défilement") : t("Mettre le défilement en pause")}
                            aria-pressed={stopped}
                            className="ml-1 flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-700 lg:ml-0 lg:mt-1"
                        >
                            {stopped ? <Play size={15} /> : <Pause size={15} />}
                        </button>
                    </div>
                )}

                {/* TEXTES (rejoués à chaque changement) */}
                <div key={event.id} aria-live="polite" className="mt-6 min-w-0 text-center lg:mt-0 lg:text-left">
                    {date && (
                        <p className="animate-slide-up text-sm font-medium text-slate-500 first-letter:uppercase" style={step(0)}>
                            {longDate(date)}
                        </p>
                    )}
                    <h3 className="mt-2 animate-slide-up text-2xl font-bold leading-snug text-blue-900 sm:text-3xl" style={step(1)}>
                        {event.title}
                    </h3>
                    {event.excerpt && (
                        <p className="mt-3 line-clamp-3 animate-slide-up leading-relaxed text-slate-600" style={step(2)}>
                            {event.excerpt}
                        </p>
                    )}
                    {(event.start_time || event.location) && (
                        <p
                            className="mt-4 flex animate-slide-up flex-wrap justify-center gap-x-5 gap-y-1 text-sm text-slate-600 lg:justify-start"
                            style={step(3)}
                        >
                            {event.start_time && (
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock size={15} className="text-blue-600" />
                                    {eventTime(event)}
                                </span>
                            )}
                            {event.location && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin size={15} className="text-green-600" />
                                    {event.location}
                                </span>
                            )}
                        </p>
                    )}
                    <div className="mt-7 animate-slide-up" style={step(4)}>
                        <Link
                            href={lp(`/evenements/${event.slug}`)}
                            className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-blue-800 px-7 py-3 font-semibold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-8px_rgba(37,99,235,0.75)]"
                        >
                            {t("Voir l'événement")}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
