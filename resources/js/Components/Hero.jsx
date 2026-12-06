import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Calendar,
    Languages,
    Layers,
    Star,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";

const formatDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("fr-FR", {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : "";

export default function Hero({ actualites = [] }) {
    const news = actualites.map((a) => ({
        id: a.id,
        title: a.title,
        excerpt: a.excerpt,
        category: a.category || "Actualité",
        image: a.image ? `/storage/${a.image}` : null,
        slug: a.slug,
        date: formatDate(a.published_at),
    }));

    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    useEffect(() => setCurrent(0), [actualites]);

    useEffect(() => {
        const reduce =
            typeof window !== "undefined" &&
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

        if (news.length <= 1 || paused || reduce) {
            return;
        }

        const id = setInterval(() => setCurrent((i) => (i + 1) % news.length), 6500);
        return () => clearInterval(id);
    }, [news.length, paused]);

    const go = (step) => setCurrent((i) => (i + step + news.length) % news.length);

    return (
        <section className="relative overflow-hidden bg-paper">
            {/* Motifs de fond */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border-[56px] border-green-500/10"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-sun-300/25 blur-3xl"
            />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
                {/* TEXTE */}
                <div className="animate-rise">
                    <h1 className="text-[2.6rem] leading-[1.05] text-blue-950 sm:text-6xl lg:text-[4.25rem]">
                        Le choix de la{" "}
                        <span className="relative inline-block italic text-green-600">
                            différence
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 300 16"
                                preserveAspectRatio="none"
                                className="absolute -bottom-2 left-0 h-3 w-full text-sun-400"
                            >
                                <path
                                    d="M2 11 C 70 3, 150 3, 298 9"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="5"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </h1>

                    <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                        Le Complexe Scolaire Bilingue E.M.G.E. accompagne chaque enfant de la maternelle au collège, en français et en anglais, dans un
                        cadre où la discipline et le travail mènent à la réussite.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/preinscription"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:bg-blue-800"
                        >
                            Préinscrire mon enfant
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/visite"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition-all hover:ring-blue-300"
                        >
                            <Calendar size={18} />
                            Visiter l'école
                        </Link>
                    </div>

                    <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200 pt-8">
                        <KeyFact icon={Layers} value="3 cycles" label="Maternelle à collège" />
                        <KeyFact icon={Languages} value="FR · EN" label="Enseignement bilingue" />
                        <KeyFact icon={Star} value="3 valeurs" label="Discipline, travail, réussite" />
                    </dl>
                </div>

                {/* ACTUALITÉS À LA UNE */}
                <div
                    className="relative animate-rise [animation-delay:150ms]"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <div aria-hidden="true" className="absolute -bottom-4 -right-4 h-2/3 w-2/3 rounded-[2rem] bg-sun-400" />
                    <div aria-hidden="true" className="absolute -left-4 -top-4 h-1/3 w-1/3 rounded-[2rem] bg-green-500/90" />

                    <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-blue-950 shadow-2xl sm:aspect-[5/4] lg:aspect-[4/5]">
                        {news.length > 0 ? (
                            news.map((item, index) => (
                                <article
                                    key={item.id}
                                    inert={index !== current}
                                    aria-hidden={index !== current}
                                    className={`absolute inset-0 transition-opacity duration-700 ${
                                        index === current ? "opacity-100" : "pointer-events-none opacity-0"
                                    }`}
                                >
                                    {item.image ? (
                                        <img
                                            src={item.image}
                                            alt=""
                                            loading={index === 0 ? "eager" : "lazy"}
                                            fetchPriority={index === 0 ? "high" : "auto"}
                                            className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                                                index === current ? "scale-105" : "scale-100"
                                            }`}
                                        />
                                    ) : (
                                        <div className="dot-grid absolute inset-0 bg-blue-900" />
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/55 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                                        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-white/75">
                                            <span className="font-semibold text-sun-300">{item.category}</span>
                                            {item.date && <span>{item.date}</span>}
                                        </p>
                                        <h2 className="mt-3 line-clamp-3 text-2xl leading-tight sm:text-3xl">
                                            {item.title}
                                        </h2>
                                        {item.excerpt && (
                                            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/80 sm:text-base">
                                                {item.excerpt}
                                            </p>
                                        )}
                                        <Link
                                            href={`/actualites/${item.slug}`}
                                            className="group mt-5 inline-flex items-center gap-2 font-semibold text-white"
                                        >
                                            Lire l'actualité
                                            <ArrowUpRight
                                                size={18}
                                                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                            />
                                        </Link>
                                    </div>
                                </article>
                            ))
                        ) : (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white p-10 text-center">
                                <img
                                    src="/images/logo-emge.png"
                                    alt="Logo du Complexe Scolaire Bilingue E.M.G.E."
                                    width="256"
                                    height="256"
                                    className="w-52 sm:w-64"
                                />
                                <p className="mt-6 font-display text-2xl italic text-green-700">
                                    Le choix de la différence
                                </p>
                            </div>
                        )}

                        {news.length > 1 && (
                            <div className="absolute left-6 top-7 flex gap-1.5 sm:left-8">
                                {news.map((item, index) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setCurrent(index)}
                                        aria-label={`Afficher : ${item.title}`}
                                        aria-current={index === current}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${
                                            index === current ? "w-8 bg-sun-400" : "w-4 bg-white/40 hover:bg-white/70"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}

                        {news.length > 1 && (
                            <div className="absolute right-5 top-5 flex items-center gap-2">
                                <CarouselButton label="Actualité précédente" onClick={() => go(-1)}>
                                    <ArrowLeft size={18} />
                                </CarouselButton>
                                <CarouselButton label="Actualité suivante" onClick={() => go(1)}>
                                    <ArrowRight size={18} />
                                </CarouselButton>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
}

function KeyFact({ icon: Icon, value, label }) {
    return (
        <div>
            <dt className="sr-only">{label}</dt>
            <dd>
                <Icon size={18} className="text-green-600" />
                <p className="mt-2 font-display text-xl font-semibold text-blue-950 sm:text-2xl">{value}</p>
                <p className="mt-1 text-xs leading-snug text-slate-500 sm:text-sm">{label}</p>
            </dd>
        </div>
    );
}

function CarouselButton({ label, onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-inset ring-white/25 backdrop-blur-md transition-colors hover:bg-white hover:text-blue-800"
        >
            {children}
        </button>
    );
}
