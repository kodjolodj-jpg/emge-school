import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Expand,
    Images,
    Orbit,
    UserPlus,
    X,
} from "lucide-react";
import { Link } from "@inertiajs/react";
import { lazy, Suspense, useCallback, useEffect, useState } from "react";

import PageHero from "../Components/PageHero";
import { t, lp } from "../lib/i18n";

const Panorama360 = lazy(() => import("../Components/Panorama360"));

/* Numéro d'étape lu dans l'adresse (#etape-3), pour partager un espace précis */
const stepFromHash = (count) => {
    const n = Number(window.location.hash.replace("#etape-", ""));
    return Number.isInteger(n) && n >= 1 && n <= count ? n - 1 : 0;
};

export default function VisiteVirtuelle({ stops = [], cycles = {} }) {
    const [step, setStep] = useState(0);
    const [finished, setFinished] = useState(false);

    useEffect(() => setStep(stepFromHash(stops.length)), [stops.length]);

    const goTo = useCallback(
        (index) => {
            setFinished(false);
            setStep(index);
            window.history.replaceState(null, "", `#etape-${index + 1}`);
            document.getElementById("visite")?.scrollIntoView({ behavior: "smooth", block: "start" });
        },
        []
    );

    if (!stops.length) {
        return (
            <div className="bg-white">
                <PageHero title={t("Visite virtuelle")} description={t("La visite en ligne de l'établissement sera bientôt disponible.")} />
                <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
                    <Images size={40} className="mx-auto text-blue-300" />
                    <p className="mt-4 text-lg text-slate-600">
                        {t(
                            "En attendant, venez découvrir l'école sur place : réservez un créneau de visite en quelques clics."
                        )}
                    </p>
                    <Link
                        href={lp("/visite")}
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800"
                    >
                        <CalendarDays size={18} />
                        {t("Planifier une visite")}
                    </Link>
                </section>
            </div>
        );
    }

    const stop = stops[step];
    const isLast = step === stops.length - 1;

    return (
        <div className="bg-white">
            <PageHero
                title={t("Visite virtuelle")}
                description={t(
                    "Parcourez l'école espace par espace, comme si vous y étiez. Prenez le temps de regarder, puis venez nous rencontrer."
                )}
            />

            <section id="visite" className="scroll-mt-24 py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <StepNav stops={stops} current={finished ? stops.length : step} onGo={goTo} />

                    {finished ? (
                        <EndCard onRestart={() => goTo(0)} />
                    ) : (
                        <div key={stop.id} className="mt-8 grid animate-rise gap-8 lg:grid-cols-[1.6fr_1fr]">
                            <StopMedia stop={stop} />

                            <div className="flex flex-col">
                                <p className="text-sm font-semibold text-blue-600">
                                    {t("Étape {n} sur {total}", { n: step + 1, total: stops.length })}
                                    {stop.cycle && <span className="text-slate-400"> · {cycles[stop.cycle]}</span>}
                                </p>
                                <h2 className="mt-2 text-3xl leading-tight text-blue-950 sm:text-4xl">{stop.title}</h2>
                                {stop.summary && <p className="mt-4 text-lg leading-relaxed text-slate-700">{stop.summary}</p>}
                                {stop.description && (
                                    <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-600">{stop.description}</p>
                                )}

                                <div className="mt-auto flex items-center justify-between gap-3 pt-10">
                                    <button
                                        type="button"
                                        onClick={() => goTo(step - 1)}
                                        disabled={step === 0}
                                        className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition hover:bg-blue-50 disabled:invisible"
                                    >
                                        <ArrowLeft size={18} />
                                        {t("Précédent")}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => (isLast ? setFinished(true) : goTo(step + 1))}
                                        className="group inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                                    >
                                        {isLast ? t("Terminer la visite") : stops[step + 1].title}
                                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Préchargement de l'étape suivante */}
            {!isLast && <link rel="prefetch" href={stops[step + 1].photos[0]?.url} as="image" />}
        </div>
    );
}

/* Liste des étapes, défilable sur mobile */
function StepNav({ stops, current, onGo }) {
    return (
        <nav aria-label={t("Étapes de la visite")}>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sun-400 to-green-500 transition-all duration-500"
                    style={{ width: `${(Math.min(current + 1, stops.length) / stops.length) * 100}%` }}
                />
            </div>
            <ol className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
                {stops.map((s, i) => (
                    <li key={s.id} className="shrink-0">
                        <button
                            type="button"
                            onClick={() => onGo(i)}
                            aria-current={i === current ? "step" : undefined}
                            className={`flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-sm font-semibold transition ${
                                i === current
                                    ? "bg-blue-700 text-white"
                                    : i < current
                                      ? "bg-blue-50 text-blue-800 hover:bg-blue-100"
                                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            <span
                                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                                    i === current ? "bg-white text-blue-800" : "bg-white/70"
                                }`}
                            >
                                {i + 1}
                            </span>
                            {s.title}
                        </button>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

/* Photos de l'espace, avec vue 360° si l'école en a ajouté une */
function StopMedia({ stop }) {
    const [index, setIndex] = useState(0);
    const [mode, setMode] = useState("photos");
    const [fullscreen, setFullscreen] = useState(false);

    const photos = stop.photos;
    const photo = photos[index];
    const many = photos.length > 1;

    const shift = useCallback((delta) => setIndex((i) => (i + delta + photos.length) % photos.length), [photos.length]);

    useEffect(() => {
        if (mode !== "photos" || !many) return undefined;
        const onKey = (e) => {
            if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
            if (e.key === "ArrowRight") shift(1);
            if (e.key === "ArrowLeft") shift(-1);
            if (e.key === "Escape") setFullscreen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [mode, many, shift]);

    return (
        <div className="min-w-0">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-slate-900 shadow-xl shadow-blue-950/10">
                {mode === "360" ? (
                    <Suspense fallback={<div className="h-full w-full animate-pulse bg-slate-800" />}>
                        <Panorama360 src={stop.panorama} title={stop.title} />
                    </Suspense>
                ) : (
                    <>
                        <img
                            key={photo.id}
                            src={photo.url}
                            alt={photo.caption || stop.title}
                            className="h-full w-full animate-fade object-cover"
                        />
                        {photo.caption && (
                            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-12 text-sm font-medium text-white">
                                {photo.caption}
                            </p>
                        )}
                        {many && (
                            <>
                                <ArrowButton side="left" onClick={() => shift(-1)} />
                                <ArrowButton side="right" onClick={() => shift(1)} />
                                <span className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">
                                    {index + 1} / {photos.length}
                                </span>
                            </>
                        )}
                        <button
                            type="button"
                            onClick={() => setFullscreen(true)}
                            aria-label={t("Afficher en plein écran")}
                            className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
                        >
                            <Expand size={18} />
                        </button>
                    </>
                )}
            </div>

            <div className="mt-4 flex min-w-0 items-center gap-3">
                {stop.panorama && (
                    <div className="inline-flex shrink-0 rounded-full bg-slate-100 p-1">
                        <ModeButton active={mode === "photos"} onClick={() => setMode("photos")} icon={Images} label={t("Photos")} />
                        <ModeButton active={mode === "360"} onClick={() => setMode("360")} icon={Orbit} label={t("Vue 360°")} />
                    </div>
                )}
                {mode === "photos" && many && (
                    <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto px-1 py-1">
                        {photos.map((p, i) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setIndex(i)}
                                aria-label={t("Photo {v0}", {
                                    v0: i + 1
                                })}
                                className={`h-14 w-20 shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 transition ${
                                    i === index ? "ring-blue-600" : "ring-transparent opacity-70 hover:opacity-100"
                                }`}
                            >
                                <img src={p.url} alt="" loading="lazy" className="h-full w-full object-cover" />
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {fullscreen && (
                <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={stop.title}>
                    <button
                        type="button"
                        onClick={() => setFullscreen(false)}
                        aria-label={t("Fermer")}
                        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                    >
                        <X size={22} />
                    </button>
                    <img src={photo.url} alt={photo.caption || stop.title} className="max-h-full max-w-full object-contain" />
                    {many && (
                        <>
                            <ArrowButton side="left" onClick={() => shift(-1)} />
                            <ArrowButton side="right" onClick={() => shift(1)} />
                        </>
                    )}
                    {photo.caption && <p className="absolute inset-x-0 bottom-6 text-center text-sm text-white/90">{photo.caption}</p>}
                </div>
            )}
        </div>
    );
}

function ArrowButton({ side, onClick }) {
    const Icon = side === "left" ? ChevronLeft : ChevronRight;
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={side === "left" ? t("Photo précédente") : t("Photo suivante")}
            className={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-blue-950 shadow-lg transition hover:bg-white ${
                side === "left" ? "left-4" : "right-4"
            }`}
        >
            <Icon size={22} />
        </button>
    );
}

function ModeButton({ active, onClick, icon: Icon, label }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${
                active ? "bg-white text-blue-800 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
        >
            <Icon size={16} />
            {label}
        </button>
    );
}

function EndCard({ onRestart }) {
    return (
        <div className="relative mt-8 overflow-hidden rounded-3xl bg-blue-950 px-6 py-14 text-center text-white sm:px-12">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative mx-auto max-w-2xl">
                <h2 className="text-3xl sm:text-4xl">{t("Merci pour votre visite")}</h2>
                <p className="mt-4 text-lg leading-relaxed text-blue-100">
                    {t(
                        "Rien ne remplace une rencontre. Venez voir l'école en vrai et poser vos questions à l'équipe, ou commencez dès maintenant la préinscription de votre enfant."
                    )}
                </p>
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href={lp("/visite")}
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-sun-400 px-6 py-3.5 font-semibold text-blue-950 transition hover:bg-sun-300"
                    >
                        <CalendarDays size={18} />
                        {t("Planifier une visite")}
                    </Link>
                    <Link
                        href={lp("/preinscription")}
                        className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-white ring-1 ring-inset ring-white/25 transition hover:bg-white/10"
                    >
                        <UserPlus size={18} />
                        {t("Préinscription")}
                    </Link>
                </div>
                <button type="button" onClick={onRestart} className="mt-6 text-sm font-semibold text-blue-200 hover:text-white">
                    {t("Recommencer la visite")}
                </button>
            </div>
        </div>
    );
}
