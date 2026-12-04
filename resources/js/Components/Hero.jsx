import { useEffect, useState } from "react";

import { Link, usePage } from "@inertiajs/react";

import {
    ArrowLeft,
    ArrowRight,
    Calendar,
    CalendarCheck,
    GraduationCap,
    Languages,
    UserPlus,
} from "lucide-react";

/**
 * Photo d'accueil de l'école.
 * Pour l'afficher : déposer une image dans public/images/ sous le nom
 * accueil-hero.jpg. Sans fichier, un visuel de
 * remplacement (logo de l'école) est affiché.
 */
const SCHOOL_PHOTO = "/images/accueil-hero.jpg";

const TRUST_ITEMS = [
    {
        icon: GraduationCap,
        title: "3 cycles",
        text: "Maternelle, primaire et collège",
    },
    {
        icon: Languages,
        title: "Enseignement bilingue",
        text: "Français et anglais",
    },
    {
        icon: UserPlus,
        title: "Préinscription en ligne",
        text: "Simple et sans déplacement",
    },
    {
        icon: CalendarCheck,
        title: "Visite sur rendez-vous",
        text: "Venez découvrir l'établissement",
    },
];

export default function Hero({ actualites = [] }) {
    const { settings = {} } = usePage().props;

    const schoolName =
        settings.school_name || "Complexe Scolaire Bilingue E.M.G.E";

    const events = actualites.map((actualite) => ({
        id: actualite.id,
        title: actualite.title,
        description:
            actualite.excerpt ||
            `Découvrez les dernières informations de ${schoolName}.`,
        category: actualite.category || "Actualité",
        image: actualite.image ? `/storage/${actualite.image}` : null,
        slug: actualite.slug,
        date: actualite.published_at
            ? new Date(actualite.published_at).toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
              })
            : "",
    }));

    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const [photoFailed, setPhotoFailed] = useState(false);

    useEffect(() => {
        setCurrent(0);
    }, [actualites]);

    // Défilement automatique : arrêté au survol/focus et si l'utilisateur
    // a demandé de réduire les animations.
    useEffect(() => {
        const reduce =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (events.length <= 1 || paused || reduce) {
            return;
        }

        const interval = setInterval(() => {
            setCurrent((prev) => (prev === events.length - 1 ? 0 : prev + 1));
        }, 7000);

        return () => clearInterval(interval);
    }, [events.length, paused]);

    const next = () =>
        setCurrent((prev) => (prev === events.length - 1 ? 0 : prev + 1));

    const previous = () =>
        setCurrent((prev) => (prev === 0 ? events.length - 1 : prev - 1));

    return (
        <section aria-label="Présentation de l'établissement">
            <div
                className="relative overflow-hidden bg-linear-to-br from-blue-950 via-blue-800 to-indigo-800"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onFocus={() => setPaused(true)}
                onBlur={() => setPaused(false)}
            >
                <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl" />
                <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-indigo-300/15 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
                    {/* Toutes les diapositives occupent la même cellule :
                        la hauteur s'adapte à la plus grande. */}
                    <div className="grid">
                        {events.length > 0 ? (
                            events.map((event, index) => (
                                <div
                                    key={event.id}
                                    inert={index !== current}
                                    aria-hidden={index !== current}
                                    className={`col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 lg:grid-cols-2 lg:gap-14 ${
                                        index === current
                                            ? "opacity-100"
                                            : "pointer-events-none opacity-0"
                                    }`}
                                >
                                    <div className="text-white">
                                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                                            <Calendar size={16} />
                                            {event.category}
                                        </div>

                                        <h1 className="mb-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                                            {event.title}
                                        </h1>

                                        <p className="mb-5 max-w-xl text-lg leading-relaxed text-blue-50">
                                            {event.description}
                                        </p>

                                        {event.date && (
                                            <p className="mb-8 text-sm font-medium text-blue-100">
                                                Publié le {event.date}
                                            </p>
                                        )}

                                        <div className="flex flex-col gap-3 sm:flex-row">
                                            <Link
                                                href={`/actualites/${event.slug}`}
                                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
                                            >
                                                Lire l'actualité
                                                <ArrowRight size={19} />
                                            </Link>

                                            <Link
                                                href="/preinscription"
                                                className="inline-flex items-center justify-center rounded-xl border-2 border-white/80 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                                            >
                                                Préinscription
                                            </Link>
                                        </div>
                                    </div>

                                    <div className="relative">
                                        <div className="aspect-4/3 overflow-hidden rounded-3xl border border-white/20 bg-blue-900/40 shadow-2xl ring-1 ring-black/10">
                                            {event.image ? (
                                                <img
                                                    src={event.image}
                                                    alt={event.title}
                                                    loading={
                                                        index === 0
                                                            ? "eager"
                                                            : "lazy"
                                                    }
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <SchoolVisual
                                                    settings={settings}
                                                    photoFailed={photoFailed}
                                                    onPhotoError={() =>
                                                        setPhotoFailed(true)
                                                    }
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-start-1 row-start-1 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
                                <div className="text-white">
                                    <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-300">
                                        {settings.slogan ||
                                            "Discipline - Travail - Réussite"}
                                    </p>

                                    <h1 className="mb-6 text-4xl font-extrabold leading-tight sm:text-5xl">
                                        Complexe Scolaire Bilingue
                                        <span className="block text-amber-300">
                                            E.M.G.E.
                                        </span>
                                    </h1>

                                    <p className="mb-8 max-w-xl text-lg leading-relaxed text-blue-50">
                                        Bienvenue sur le site officiel de
                                        notre établissement, un environnement
                                        dédié à l'éducation, à
                                        l'épanouissement et à la réussite des
                                        élèves.
                                    </p>

                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <Link
                                            href="/preinscription"
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-blue-50"
                                        >
                                            <UserPlus size={19} />
                                            Préinscription
                                        </Link>

                                        <Link
                                            href="/visite"
                                            className="inline-flex items-center justify-center rounded-xl border-2 border-white/80 px-6 py-3 font-bold text-white transition hover:bg-white/10"
                                        >
                                            Planifier une visite
                                        </Link>
                                    </div>

                                    <Link
                                        href="/cycles"
                                        className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-100 underline-offset-4 hover:text-white hover:underline"
                                    >
                                        Découvrir nos cycles
                                        <ArrowRight size={17} />
                                    </Link>
                                </div>

                                <div className="hidden lg:block">
                                    <div className="aspect-4/3 overflow-hidden rounded-3xl border border-white/20 bg-blue-900/40 shadow-2xl ring-1 ring-black/10">
                                        <SchoolVisual
                                            settings={settings}
                                            photoFailed={photoFailed}
                                            onPhotoError={() =>
                                                setPhotoFailed(true)
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* COMMANDES DU CARROUSEL */}
                    {events.length > 1 && (
                        <div className="mt-10 flex items-center gap-4">
                            <button
                                type="button"
                                onClick={previous}
                                aria-label="Actualité précédente"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-blue-800"
                            >
                                <ArrowLeft size={20} />
                            </button>

                            <div className="flex items-center gap-2">
                                {events.map((event, index) => (
                                    <button
                                        key={event.id}
                                        type="button"
                                        onClick={() => setCurrent(index)}
                                        aria-label={`Afficher : ${event.title}`}
                                        aria-current={index === current}
                                        className={`h-2.5 rounded-full transition-all duration-300 ${
                                            index === current
                                                ? "w-8 bg-white"
                                                : "w-2.5 bg-white/40 hover:bg-white/70"
                                        }`}
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={next}
                                aria-label="Actualité suivante"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-blue-800"
                            >
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* BANDE DE RASSURANCE : uniquement des faits du site */}
            <div className="relative z-10 mx-auto -mt-12 mb-4 max-w-7xl px-4 sm:px-6 lg:px-8">
                <ul className="grid gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-xl ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
                    {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
                        <li
                            key={title}
                            className="flex items-center gap-4 bg-white p-5"
                        >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                <Icon size={24} />
                            </span>

                            <span>
                                <span className="block font-bold text-slate-900">
                                    {title}
                                </span>
                                <span className="block text-sm text-slate-500">
                                    {text}
                                </span>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

/**
 * Visuel de droite quand aucune actualité n'a d'image :
 * photo de l'école si elle existe, sinon le logo sur fond clair.
 */
function SchoolVisual({ settings, photoFailed, onPhotoError }) {
    if (!photoFailed) {
        return (
            <img
                src={SCHOOL_PHOTO}
                alt={settings.school_name || "Notre établissement"}
                onError={onPhotoError}
                className="h-full w-full object-cover"
            />
        );
    }

    return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-white/95 p-8 text-center">
            {settings.logo ? (
                <img
                    src={`/storage/${settings.logo}`}
                    alt={settings.school_name || "Logo de l'école"}
                    className="max-h-48 w-auto object-contain"
                />
            ) : (
                <GraduationCap size={72} className="text-blue-700" />
            )}

            <p className="text-lg font-extrabold text-blue-900">
                {settings.slogan || "Le choix de la différence"}
            </p>
        </div>
    );
}
