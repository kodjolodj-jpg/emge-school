import { CalendarDays, Clock, MapPin, ArrowRight } from "lucide-react";

import { Link } from "@inertiajs/react";

/**
 * Carte d'événement réutilisée par les pages Actualités et Événements.
 */
export default function EventCard({
    event,
    upcoming = false,
}) {
    const date = event.event_date
        ? new Date(`${event.event_date}T00:00:00`)
        : null;

    return (
        <Link
            href={`/evenements/${event.slug}`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
        >

            <div className="relative h-60 overflow-hidden bg-slate-100">

                {event.image ? (
                    <img
                        src={`/storage/${event.image}`}
                        alt={event.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-linear-to-br from-blue-100 to-indigo-100">

                        <CalendarDays
                            size={46}
                            className="text-blue-500"
                        />

                    </div>
                )}


                {date && (
                    <div className="absolute left-4 top-4 rounded-xl bg-white px-3 py-2 text-center shadow-lg">

                        <div className="text-xl font-extrabold text-blue-700">
                            {date.toLocaleDateString("fr-FR", {
                                day: "2-digit",
                            })}
                        </div>

                        <div className="text-xs font-bold uppercase text-slate-500">
                            {date.toLocaleDateString("fr-FR", {
                                month: "short",
                            })}
                        </div>

                    </div>
                )}


                {upcoming && (
                    <span className="absolute right-4 top-4 rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white shadow">
                        À venir
                    </span>
                )}

            </div>


            <div className="p-6">

                <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                    {event.category}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {event.title}
                </h3>


                {event.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
                        {event.excerpt}
                    </p>
                )}


                <div className="mt-5 space-y-2 text-sm text-slate-600">

                    {date && (
                        <div className="flex items-center gap-2">

                            <CalendarDays
                                size={16}
                                className="text-blue-500"
                            />

                            {date.toLocaleDateString("fr-FR", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            })}

                        </div>
                    )}


                    {event.start_time && (
                        <div className="flex items-center gap-2">

                            <Clock
                                size={16}
                                className="text-blue-500"
                            />

                            {formatTime(event.start_time)}

                            {event.end_time &&
                                ` - ${formatTime(event.end_time)}`}

                        </div>
                    )}


                    {event.location && (
                        <div className="flex items-center gap-2">

                            <MapPin
                                size={16}
                                className="text-blue-500"
                            />

                            <span className="line-clamp-1">
                                {event.location}
                            </span>

                        </div>
                    )}

                </div>


                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">

                    Voir l'événement

                    <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                    />

                </div>

            </div>

        </Link>
    );
}


function formatTime(time) {
    return time
        ? time.toString().slice(0, 5)
        : "";
}
