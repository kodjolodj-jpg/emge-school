import {
    ArrowLeft,
    ArrowRight,
    Calendar,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";

export default function Hero({
    actualites = [],
}) {
    /*
    |--------------------------------------------------------------------------
    | Transformer les données reçues de Laravel
    |--------------------------------------------------------------------------
    */

    const events = actualites.map((actualite) => ({
        id: actualite.id,

        title: actualite.title,

        description:
            actualite.excerpt ||
            "Découvrez les dernières informations du Complexe Scolaire Bilingue E.M.G.E.",

        category:
            actualite.category ||
            "Actualité",

        image: actualite.image
            ? `/storage/${actualite.image}`
            : null,

        slug: actualite.slug,

        date: actualite.published_at
            ? new Date(
                  actualite.published_at
              ).toLocaleDateString(
                  "fr-FR",
                  {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                  }
              )
            : "",
    }));

    const [currentEvent, setCurrentEvent] =
        useState(0);


    /*
    |--------------------------------------------------------------------------
    | Remettre le carrousel au début si les données changent
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        setCurrentEvent(0);
    }, [actualites]);


    /*
    |--------------------------------------------------------------------------
    | Défilement automatique
    |--------------------------------------------------------------------------
    */

    const [paused, setPaused] = useState(false);

    useEffect(() => {
        const reduce =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (events.length <= 1 || paused || reduce) {
            return;
        }

        const interval = setInterval(() => {
            setCurrentEvent((prev) =>
                prev === events.length - 1
                    ? 0
                    : prev + 1
            );
        }, 6000);

        return () => {
            clearInterval(interval);
        };
    }, [events.length, paused]);


    /*
    |--------------------------------------------------------------------------
    | Navigation
    |--------------------------------------------------------------------------
    */

    const nextEvent = () => {
        if (events.length === 0) {
            return;
        }

        setCurrentEvent((prev) =>
            prev === events.length - 1
                ? 0
                : prev + 1
        );
    };


    const previousEvent = () => {
        if (events.length === 0) {
            return;
        }

        setCurrentEvent((prev) =>
            prev === 0
                ? events.length - 1
                : prev - 1
        );
    };


    return (
        <section
            className="relative overflow-hidden bg-blue-950"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >

            <div className="relative h-130 sm:h-145 lg:h-162.5">

                {/* =====================================================
                    ACTUALITÉS
                ====================================================== */}

                {events.length > 0 ? (
                    events.map(
                        (event, index) => (
                            <div
                                key={event.id}
                                inert={index !== currentEvent}
                                aria-hidden={index !== currentEvent}
                                className={`absolute inset-0 transition-all duration-1000 ${
                                    index === currentEvent
                                        ? "opacity-100"
                                        : "pointer-events-none opacity-0"
                                }`}
                            >

                                {/* IMAGE */}
                                {event.image ? (
                                    <img
                                        src={
                                            event.image
                                        }
                                        alt={
                                            event.title
                                        }
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-linear-to-br from-blue-800 via-blue-700 to-indigo-700" />
                                )}


                                {/* OVERLAY */}
                                <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 via-blue-950/85 to-blue-900/40" />


                                {/* PETITES FORMES */}
                                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

                                <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-indigo-300/10 blur-3xl" />


                                {/* CONTENU */}
                                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">

                                    <div className="max-w-3xl text-white">

                                        {/* CATÉGORIE */}
                                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">

                                            <Calendar
                                                size={
                                                    17
                                                }
                                            />

                                            {
                                                event.category
                                            }

                                        </div>


                                        {/* TITRE */}
                                        <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

                                            {
                                                event.title
                                            }

                                        </h1>


                                        {/* DESCRIPTION */}
                                        <p className="mb-6 max-w-2xl text-lg leading-relaxed text-blue-50 sm:text-xl">

                                            {
                                                event.description
                                            }

                                        </p>


                                        {/* DATE */}
                                        {event.date && (
                                            <div className="mb-8 flex items-center gap-2 text-sm font-medium text-blue-100">

                                                <Calendar
                                                    size={
                                                        18
                                                    }
                                                />

                                                Publié le{" "}
                                                {
                                                    event.date
                                                }

                                            </div>
                                        )}


                                        {/* CTA */}
                                        <Link
                                            href={`/actualites/${event.slug}`}
                                            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:gap-3 hover:bg-blue-50"
                                        >
                                            Lire
                                            l'actualité

                                            <ArrowRight
                                                size={
                                                    20
                                                }
                                            />
                                        </Link>

                                    </div>

                                </div>

                            </div>
                        )
                    )
                ) : (

                    /* =================================================
                        HERO DE SECOURS
                    ================================================== */

                    <div className="absolute inset-0 bg-linear-to-br from-blue-800 via-blue-700 to-indigo-700">

                        <div className="absolute -left-20 top-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

                        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />

                        <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">

                            <div className="max-w-3xl text-white">

                                <p className="mb-4 font-semibold uppercase tracking-wide text-blue-100">
                                    Discipline - Travail - Réussite
                                </p>

                                <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

                                    Complexe Scolaire Bilingue

                                    <span className="block text-blue-200">
                                        E.M.G.E.
                                    </span>

                                </h1>

                                <p className="mb-8 max-w-2xl text-lg leading-relaxed text-blue-100 sm:text-xl">

                                    Bienvenue sur
                                    le site
                                    officiel de
                                    notre
                                    établissement,
                                    un
                                    environnement
                                    dédié à
                                    l'éducation,
                                    à
                                    l'épanouissement
                                    et à la
                                    réussite des
                                    élèves.

                                </p>

                                <div className="flex flex-col gap-4 sm:flex-row">

                                    <Link
                                        href="/cycles"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 transition-all hover:-translate-y-1 hover:bg-blue-50"
                                    >
                                        Découvrir
                                        nos cycles

                                        <ArrowRight
                                            size={
                                                19
                                            }
                                        />
                                    </Link>

                                    <Link
                                        href="/visite"
                                        className="inline-flex items-center justify-center rounded-xl border-2 border-white px-6 py-3 font-bold text-white transition-all hover:bg-white/10"
                                    >
                                        Planifier
                                        une visite
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>
                )}


                {/* =====================================================
                    FLÈCHES
                ====================================================== */}

                {events.length > 1 && (
                    <>
                        <button
                            type="button"
                            onClick={
                                previousEvent
                            }
                            aria-label="Actualité précédente"
                            className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-blue-700 sm:left-6 sm:h-12 sm:w-12 lg:left-8"
                        >
                            <ArrowLeft
                                size={24}
                            />
                        </button>


                        <button
                            type="button"
                            onClick={
                                nextEvent
                            }
                            aria-label="Actualité suivante"
                            className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur-md transition-all hover:scale-110 hover:bg-white hover:text-blue-700 sm:right-6 sm:h-12 sm:w-12 lg:right-8"
                        >
                            <ArrowRight
                                size={24}
                            />
                        </button>
                    </>
                )}


                {/* =====================================================
                    INDICATEURS
                ====================================================== */}

                {events.length > 1 && (
                    <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/10 px-3 py-2 backdrop-blur-sm">

                        {events.map(
                            (event, index) => (
                                <button
                                    key={
                                        event.id
                                    }
                                    type="button"
                                    onClick={() =>
                                        setCurrentEvent(
                                            index
                                        )
                                    }
                                    aria-label={`Afficher ${event.title}`}
                                    className={`h-2.5 rounded-full transition-all duration-300 ${
                                        index ===
                                        currentEvent
                                            ? "w-8 bg-white"
                                            : "w-2.5 bg-white/40 hover:bg-white/70"
                                    }`}
                                />
                            )
                        )}

                    </div>
                )}

            </div>

        </section>
    );
}