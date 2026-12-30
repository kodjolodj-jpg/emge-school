import {
    Calendar,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Languages,
    Layers,
    MapPin,
    Star,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { t, lp, dateLocale } from "../lib/i18n";
import { useLogo } from "../lib/useLogo";

const formatDate = (value) =>
    value
        ? new Date(String(value).length === 10 ? `${value}T00:00:00` : value).toLocaleDateString(dateLocale, {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : "";

/* Durée d'affichage : le logo reste 5 secondes, les autres diapositives 7 secondes. */
const BRAND_DELAY = 5000;
const SLIDE_DELAY = 7000;

export default function Hero({ actualites = [], evenements = [] }) {
    /* Le logo d'abord, puis les événements à venir, puis les actualités */
    const slides = [
        { id: "ecole", type: "brand", title: t("Le Complexe Scolaire Bilingue E.M.G.E.") },
        ...evenements.map((e) => ({
            id: `evenement-${e.id}`,
            type: "event",
            title: e.title,
            excerpt: e.excerpt,
            label: "Événement",
            image: e.image ? `/storage/${e.image}` : e.video?.thumbnail || null,
            href: lp(`/evenements/${e.slug}`),
            cta: t("Voir l'événement"),
            date: formatDate(e.event_date),
            location: e.location,
        })),
        ...actualites.map((a) => ({
            id: `actualite-${a.id}`,
            type: "news",
            title: a.title,
            excerpt: a.excerpt,
            label: a.category || "Actualité",
            image: a.image ? `/storage/${a.image}` : null,
            href: lp(`/actualites/${a.slug}`),
            cta: t("Lire l'actualité"),
            date: formatDate(a.published_at),
        })),
    ];

    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    /* Après le logo, les diapositives tournent entre elles sans revenir au logo. */
    const stories = slides.length - 1;
    const next = (i, step) => (i === 0 ? (step > 0 ? 1 : stories) : ((i - 1 + step + stories) % stories) + 1);

    useEffect(() => setCurrent(0), [actualites, evenements]);

    useEffect(() => {
        const reduce =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (slides.length <= 1 || paused || reduce) {
            return;
        }

        const delay = slides[current]?.type === "brand" ? BRAND_DELAY : SLIDE_DELAY;
        const id = setTimeout(() => setCurrent((i) => next(i, 1)), delay);
        return () => clearTimeout(id);
    }, [current, slides.length, paused]);

    const go = (step) => setCurrent((i) => next(i, step));
    const onBrand = slides[current]?.type === "brand";

    return (
        <section className="relative overflow-hidden bg-paper">
            {/* Motifs de fond */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border-[56px] border-green-500/10"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sun-300/30 blur-3xl"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
                {/* TEXTE */}
                <div className="animate-rise">
                    <h1 className="text-[2.6rem] leading-[1.05] text-blue-900 sm:text-6xl lg:text-[4.25rem]">
                        {/* La devise de l'école reste en français dans les deux langues. */}
                        <span lang="fr">Le choix de la</span>{" "}
                        <span lang="fr" className="relative inline-block italic text-green-600">
                            différence
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 300 26"
                                preserveAspectRatio="none"
                                className="absolute -bottom-3 left-[-2%] h-4 w-[104%] animate-brush text-sun-400 sm:h-5"
                            >
                                <path
                                    d="M5 13 C 70 5, 170 3, 295 8 C 299 10, 298 14, 293 14 C 190 12, 100 14, 10 20 C 3 20, 1 15, 5 13 Z"
                                    fill="currentColor"
                                />
                                <path
                                    d="M40 23 C 120 18, 205 17, 262 20"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    opacity="0.7"
                                />
                            </svg>
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                        {t(
                            "Le Complexe Scolaire Bilingue E.M.G.E. accompagne chaque enfant de la maternelle au collège, en français et en anglais, dans un cadre où la discipline et le travail mènent à la réussite."
                        )}
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href={lp("/preinscription")}
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-700/25 transition-all hover:-translate-y-0.5 hover:bg-blue-800 active:scale-95"
                        >
                            {t("Préinscrire mon enfant")}
                        </Link>
                        <Link
                            href={lp("/visite")}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition-all hover:-translate-y-0.5 hover:ring-blue-300 active:scale-95"
                        >
                            <Calendar size={18} />
                            {t("Visiter l'école")}
                        </Link>
                    </div>

                    <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-8">
                        <KeyFact icon={Layers} value={t("3 cycles")} label={t("Maternelle à collège")} />
                        <KeyFact icon={Languages} value="FR · EN" label={t("Enseignement bilingue")} />
                        <KeyFact icon={Star} value={t("3 valeurs")} label={t("Discipline, travail, réussite")} />
                    </dl>
                </div>

                {/* CARROUSEL */}
                <div
                    className="relative animate-rise [animation-delay:150ms]"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-2/3 w-2/3 rounded-[2rem] bg-sun-400" />
                    <div aria-hidden="true" className="absolute -left-4 -top-4 h-1/3 w-1/3 rounded-[2rem] bg-green-500" />

                    <div
                        aria-roledescription="carrousel"
                        aria-label={t("L'école, ses événements et ses actualités")}
                        className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-blue-950 shadow-2xl sm:aspect-[5/4] lg:aspect-[4/5]"
                    >
                        {slides.map((slide, index) => (
                            <article
                                key={slide.id}
                                inert={index !== current}
                                aria-hidden={index !== current}
                                aria-roledescription="diapositive"
                                aria-label={t("{v0} sur {v1}", {
                                    v0: index + 1,
                                    v1: slides.length
                                })}
                                className={`absolute inset-0 transition-all duration-700 ${
                                    index === current ? "scale-100 opacity-100" : "pointer-events-none scale-[1.03] opacity-0"
                                }`}
                            >
                                {slide.type === "brand" ? (
                                    <BrandSlide active={index === current} />
                                ) : (
                                    <StorySlide slide={slide} active={index === current} eager={index === 1} />
                                )}
                            </article>
                        ))}

                        {slides.length > 1 && (
                            <>
                                <div className="absolute left-6 top-7 z-10 flex gap-1.5 sm:left-8">
                                    {slides.map((slide, index) => index > 0 && (
                                        <button
                                            key={slide.id}
                                            type="button"
                                            onClick={() => setCurrent(index)}
                                            aria-label={t("Afficher : {v0}", {
                                                v0: slide.title
                                            })}
                                            aria-current={index === current}
                                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                                index === current
                                                    ? "w-8 bg-sun-400"
                                                    : onBrand
                                                      ? "w-4 bg-blue-200 hover:bg-blue-300"
                                                      : "w-4 bg-white/40 hover:bg-white/70"
                                            }`}
                                        />
                                    ))}
                                </div>

                                <div className="absolute right-5 top-5 z-10 flex items-center gap-2">
                                    <CarouselButton label={t("Diapositive précédente")} onClick={() => go(-1)} light={onBrand}>
                                        <ChevronLeft size={20} />
                                    </CarouselButton>
                                    <CarouselButton label={t("Diapositive suivante")} onClick={() => go(1)} light={onBrand}>
                                        <ChevronRight size={20} />
                                    </CarouselButton>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* =========================================================
   DIAPOSITIVE IDENTITÉ : LOGO ANIMÉ
   ========================================================= */

function BrandSlide({ active }) {
    const logo = useLogo();
    return (
        <div className="relative flex h-full flex-col items-center justify-center overflow-hidden bg-white px-8 text-center">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,var(--color-blue-50),transparent_65%)]" />

            <div className={`relative ${active ? "animate-float" : ""}`}>
                {/* Ondes qui s'éloignent */}
                <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-green-400/60 animate-pulse-ring" />
                <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full border-2 border-sun-400/70 animate-pulse-ring [animation-delay:1.6s]"
                />

                {/* Anneau vert */}
                <div className="relative rounded-full bg-green-600 p-[3px] shadow-[0_30px_70px_-25px_rgba(15,22,70,0.55)]">
                    {/* Disque blanc, logo et reflet lumineux */}
                    <div className="relative h-56 w-56 overflow-hidden rounded-full bg-white sm:h-72 sm:w-72">
                        <img
                            src={logo}
                            alt={t("Logo du Complexe Scolaire Bilingue E.M.G.E.")}
                            width="640"
                            height="640"
                            fetchPriority="high"
                            className="h-full w-full object-contain"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-y-6 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/80 to-transparent"
                        />
                    </div>
                </div>
            </div>

            <p className="relative mt-10 font-display text-2xl italic text-green-700 sm:text-3xl">
                {t("Le choix de la différence")}
            </p>
            <p className="relative mt-2 text-sm font-semibold tracking-[0.2em] text-blue-900/70">
                {t("DISCIPLINE · TRAVAIL · RÉUSSITE")}
            </p>
        </div>
    );
}

/* =========================================================
   DIAPOSITIVE ÉVÉNEMENT OU ACTUALITÉ
   ========================================================= */

function StorySlide({ slide, active, eager }) {
    const isEvent = slide.type === "event";

    return (
        <>
            {slide.image ? (
                <img
                    src={slide.image}
                    alt=""
                    loading={eager ? "eager" : "lazy"}
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                        active ? "scale-110" : "scale-100"
                    }`}
                />
            ) : (
                <div className="dot-grid absolute inset-0 bg-blue-900" />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/55 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
                    <span className={`font-semibold ${isEvent ? "text-green-300" : "text-sun-300"}`}>{t(slide.label)}</span>
                    {slide.date && (
                        <span className="inline-flex items-center gap-1.5">
                            {isEvent && <CalendarDays size={14} />}
                            {slide.date}
                        </span>
                    )}
                    {slide.location && (
                        <span className="inline-flex items-center gap-1.5">
                            <MapPin size={14} />
                            {slide.location}
                        </span>
                    )}
                </p>
                <h2 className="mt-3 line-clamp-3 text-2xl leading-tight sm:text-3xl">{slide.title}</h2>
                {slide.excerpt && (
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/80 sm:text-base">{slide.excerpt}</p>
                )}
                <Link
                    href={slide.href}
                    className="mt-5 inline-flex items-center rounded-full bg-white/10 px-5 py-2 font-semibold text-white ring-1 ring-inset ring-white/25 backdrop-blur-sm transition-colors hover:bg-white hover:text-blue-900"
                >
                    {slide.cta}
                </Link>
            </div>
        </>
    );
}

function KeyFact({ icon: Icon, value, label }) {
    return (
        <div>
            <dt className="sr-only">{label}</dt>
            <dd>
                <Icon size={18} className="text-green-600" />
                <p className="mt-2 font-display text-xl font-semibold text-blue-900 sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{label}</p>
            </dd>
        </div>
    );
}

function CarouselButton({ label, onClick, light, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all active:scale-90 ${
                light
                    ? "bg-white text-blue-800 ring-1 ring-inset ring-slate-200 hover:bg-blue-700 hover:text-white"
                    : "bg-white/15 text-white ring-1 ring-inset ring-white/25 hover:bg-white hover:text-blue-800"
            }`}
        >
            {children}
        </button>
    );
}
