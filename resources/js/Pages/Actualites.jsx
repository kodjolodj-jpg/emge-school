import {
    CalendarDays,
    Clock,
    MapPin,
    ArrowRight,
    Sparkles,
    Newspaper,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function Actualites({
    actualites = [],
    evenementsAVenir = [],
    evenementsPasses = [],
}) {
    return (
        <div className="bg-slate-50">

            {/* HERO */}
            <section className="bg-linear-to-br from-blue-700 via-blue-800 to-indigo-900 py-20 text-white">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="max-w-3xl">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                            <Sparkles size={17} />
                            Vie de l'établissement
                        </div>

                        <h1 className="text-4xl font-extrabold sm:text-5xl">
                            Actualités
                        </h1>

                        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">
                            Retrouvez les dernières informations,
                            annonces, événements et moments forts
                            du Complexe Scolaire Bilingue EMGE.
                        </p>

                    </div>

                </div>

            </section>


            {/* ACTUALITÉS */}
            <section className="py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-10">

                        <p className="font-semibold text-blue-600">
                            À la une
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-slate-900">
                            Dernières actualités
                        </h2>

                        <p className="mt-3 text-slate-500">
                            Les dernières nouvelles et informations
                            de l'établissement.
                        </p>

                    </div>


                    {actualites.length === 0 ? (

                        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

                            <Newspaper
                                size={42}
                                className="mx-auto mb-4 text-slate-300"
                            />

                            <h3 className="text-lg font-bold text-slate-900">
                                Aucune actualité publiée pour le moment
                            </h3>

                            <p className="mt-2 text-slate-500">
                                Les nouvelles de l'établissement apparaîtront ici.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

                            {actualites.map((actualite) => (
                                <ActualiteCard
                                    key={actualite.id}
                                    actualite={actualite}
                                />
                            ))}

                        </div>

                    )}

                </div>

            </section>


            {/* ÉVÉNEMENTS À VENIR */}
            {evenementsAVenir.length > 0 && (
                <section className="border-t border-slate-200 bg-white py-16">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mb-10">

                            <p className="font-semibold text-blue-600">
                                Prochainement
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                Événements à venir
                            </h2>

                            <p className="mt-3 text-slate-500">
                                Les prochains rendez-vous de l'établissement.
                            </p>

                        </div>


                        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

                            {evenementsAVenir.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    upcoming
                                />
                            ))}

                        </div>

                    </div>

                </section>
            )}


            {/* ÉVÉNEMENTS PASSÉS */}
            {evenementsPasses.length > 0 && (
                <section className="border-t border-slate-200 bg-slate-50 py-16">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mb-10">

                            <p className="font-semibold text-blue-600">
                                Nos souvenirs
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-900">
                                Événements passés
                            </h2>

                            <p className="mt-3 text-slate-500">
                                Retrouvez quelques-uns des événements déjà
                                organisés par l'établissement.
                            </p>

                        </div>


                        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

                            {evenementsPasses.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                />
                            ))}

                        </div>

                    </div>

                </section>
            )}

        </div>
    );
}


function ActualiteCard({ actualite }) {
    const date = actualite.published_at
        ? new Date(actualite.published_at)
        : null;

    return (
        <Link
            href={`/actualites/${actualite.slug}`}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
        >

            <div className="relative h-60 overflow-hidden bg-slate-100">

                {actualite.image ? (
                    <img
                        src={`/storage/${actualite.image}`}
                        alt={actualite.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-linear-to-br from-blue-100 to-indigo-100">

                        <Newspaper
                            size={46}
                            className="text-blue-500"
                        />

                    </div>
                )}

            </div>


            <div className="p-6">

                <p className="text-xs font-bold uppercase tracking-wide text-blue-600">
                    {actualite.category ?? "Actualité"}
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {actualite.title}
                </h3>


                {actualite.excerpt && (
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
                        {actualite.excerpt}
                    </p>
                )}


                {date && (
                    <div className="mt-5 flex items-center gap-2 text-sm text-slate-600">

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


                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">

                    Lire la suite

                    <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                    />

                </div>

            </div>

        </Link>
    );
}


function EventCard({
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