import {
    CalendarDays,
    ArrowRight,
    Newspaper,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import PageHero from "../Components/PageHero";

import EventCard from "../Components/EventCard";
import { t, lp, dateLocale } from "../lib/i18n";

export default function Actualites({
    actualites = [],
    evenementsAVenir = [],
    evenementsPasses = [],
}) {
    return (
        <div className="bg-paper">

            {/* HERO */}
            <PageHero
                title={t("Actualités")}
                description={t(
                    "Retrouvez les dernières informations, annonces, événements et moments forts du Complexe Scolaire Bilingue EMGE."
                )}
            />

            {/* ACTUALITÉS */}
            <section className="py-16">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-10">

                        <p className="font-semibold text-blue-600">
                            {t("À la une")}
                        </p>

                        <h2 className="mt-2 text-3xl text-blue-950">
                            {t("Dernières actualités")}
                        </h2>

                        <p className="mt-3 text-slate-500">
                            {t("Les dernières nouvelles et informations de l'établissement.")}
                        </p>

                    </div>


                    {actualites.length === 0 ? (

                        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">

                            <Newspaper
                                size={42}
                                className="mx-auto mb-4 text-slate-300"
                            />

                            <h3 className="text-lg font-bold text-slate-900">
                                {t("Aucune actualité publiée pour le moment")}
                            </h3>

                            <p className="mt-2 text-slate-500">
                                {t("Les nouvelles de l'établissement apparaîtront ici.")}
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
                <section className="border-t border-slate-200 bg-white py-16 sm:py-24">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mb-10">

                            <p className="font-semibold text-blue-600">
                                {t("Prochainement")}
                            </p>

                            <h2 className="mt-2 text-3xl text-blue-950">
                                {t("Événements à venir")}
                            </h2>

                            <p className="mt-3 text-slate-500">
                                {t("Les prochains rendez-vous de l'établissement.")}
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
                <section className="border-t border-slate-200 bg-paper py-16 sm:py-24">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        <div className="mb-10">

                            <p className="font-semibold text-blue-600">
                                {t("Nos souvenirs")}
                            </p>

                            <h2 className="mt-2 text-3xl text-blue-950">
                                {t("Événements passés")}
                            </h2>

                            <p className="mt-3 text-slate-500">
                                {t(
                                    "Retrouvez quelques-uns des événements déjà organisés par l'établissement."
                                )}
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
            href={lp(`/actualites/${actualite.slug}`)}
            className="card-lift overflow-hidden [--accent:var(--color-green-500)] group rounded-2xl border border-slate-200 bg-white"
        >

            <div className="relative h-60 overflow-hidden bg-slate-100">

                {actualite.image ? (
                    <img
 loading="lazy"
 decoding="async"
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
                    {actualite.category ? t(actualite.category) : t("Actualité")}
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

                        {date.toLocaleDateString(dateLocale, {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}

                    </div>
                )}


                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-700">

                    {t("Lire la suite")}

                    <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                    />

                </div>

            </div>

        </Link>
    );
}
