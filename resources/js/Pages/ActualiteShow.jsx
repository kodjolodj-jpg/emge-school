import {
    Languages,
    ArrowLeft,
    ArrowRight,
    Calendar,
    Newspaper,
    Share2,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { t, lp, dateLocale } from "../lib/i18n";

export default function ActualiteShow({
    actualite,
    autresActualites = [],
}) {
    const formattedDate = actualite.published_at
        ? new Date(
            actualite.published_at
        ).toLocaleDateString(dateLocale, {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "";

    const imageUrl = actualite.image
        ? `/storage/${actualite.image}`
        : null;

    const handleShare = async () => {
        const shareData = {
            title: actualite.title,
            text:
                actualite.excerpt ||
                t("Découvrez cette actualité du Complexe Scolaire Bilingue E.M.G.E."),
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                return;
            } catch (error) {
                if (error?.name === "AbortError") {
                    return;
                }
            }
        }

        try {
            await navigator.clipboard.writeText(window.location.href);

            alert(t("Lien copié dans le presse-papiers."));
        } catch {
            alert(t("Impossible de copier automatiquement le lien."));
        }
    };

    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-slate-950 text-white">

                {imageUrl ? (
                    <>
                        <img
 loading="lazy"
 decoding="async"
                            src={imageUrl}
                            alt={actualite.title}
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 via-blue-950/85 to-blue-900/40" />
                    </>
                ) : (
                    <div className="absolute inset-0 bg-linear-to-br from-blue-800 via-blue-700 to-indigo-700" />
                )}

                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-indigo-300/10 blur-3xl" />


                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="max-w-4xl">

                        <Link
                            href={lp("/actualites")}
                            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 transition-colors hover:text-white"
                        >
                            <ArrowLeft size={18} />

                            {t("Retour aux actualités")}
                        </Link>


                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">

                            <Newspaper size={17} />

                            {t(actualite.category) ||
                                t("Actualité")}
                        </div>


                        <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                            {actualite.title}
                        </h1>

                        {actualite.translation_missing && (
                            <p lang="en" className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-blue-50">
                                <Languages size={16} />
                                {t("Cet article n'est disponible qu'en français.")}
                            </p>
                        )}


                        {actualite.excerpt && (
                            <p className="mb-6 max-w-3xl text-lg leading-relaxed text-blue-50 sm:text-xl">
                                {
                                    actualite.excerpt
                                }
                            </p>
                        )}


                        {formattedDate && (
                            <div className="flex items-center gap-2 text-sm font-medium text-blue-100">

                                <Calendar
                                    size={18}
                                />

                                {t("Publié le")}{" "}
                                {formattedDate}
                            </div>
                        )}

                    </div>

                </div>

            </section>

            {/* ================= ARTICLE ================= */}
            <section className="py-16 lg:py-20">

                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

                    {/* BARRE SUPÉRIEURE */}
                    <div className="mb-10 flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                                {t(actualite.category) ||
                                    t("Actualité")}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                {t("Complexe Scolaire Bilingue E.M.G.E.")}
                            </p>
                        </div>


                        <button
                            type="button"
                            onClick={
                                handleShare
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        >
                            <Share2
                                size={18}
                            />

                            {t("Partager")}
                        </button>

                    </div>


                    {/* CONTENU */}
                    <article className="text-lg leading-8 text-gray-700">

                        {(actualite.content || "")
                            .split("\n")
                            .map(
                                (
                                    paragraph,
                                    index
                                ) => {
                                    const text =
                                        paragraph.trim();

                                    if (!text) {
                                        return (
                                            <div
                                                key={
                                                    index
                                                }
                                                className="h-4"
                                            />
                                        );
                                    }

                                    return (
                                        <p
                                            key={
                                                index
                                            }
                                            className="mb-6"
                                        >
                                            {
                                                text
                                            }
                                        </p>
                                    );
                                }
                            )}

                    </article>


                    {/* RETOUR */}
                    <div className="mt-12 border-t border-gray-200 pt-8">

                        <Link
                            href={lp("/actualites")}
                            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                        >
                            <ArrowLeft
                                size={18}
                            />

                            {t("Retour aux actualités")}
                        </Link>

                    </div>

                </div>

            </section>

            {/* ================= AUTRES ACTUALITÉS ================= */}
            {autresActualites.length > 0 && (
                <section className="bg-paper py-16 lg:py-20">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        {/* TITRE */}
                        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                            <div>


                                <h2 className="text-3xl text-blue-950 sm:text-4xl">
                                    {t("Autres actualités")}
                                </h2>

                                <p className="mt-3 max-w-2xl text-gray-600">
                                    {t(
                                        "Retrouvez les dernières nouvelles et informations du Complexe Scolaire Bilingue E.M.G.E."
                                    )}
                                </p>

                            </div>


                            <Link
                                href={lp("/actualites")}
                                className="inline-flex items-center gap-2 font-bold text-blue-600 transition-colors hover:text-blue-800"
                            >
                                {t("Toutes les actualités")}

                                <ArrowRight
                                    size={18}
                                />
                            </Link>

                        </div>


                        {/* CARTES */}
                        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

                            {autresActualites.map(
                                (
                                    item
                                ) => (
                                    <ActualiteCard
                                        key={
                                            item.id
                                        }
                                        actualite={
                                            item
                                        }
                                    />
                                )
                            )}

                        </div>

                    </div>

                </section>
            )}

            {/* ================= CTA ================= */}
            <section className="bg-white py-16">

                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-3xl bg-linear-to-r from-blue-800 to-indigo-700 p-8 text-center text-white shadow-xl lg:p-12">

                        <h2 className="mb-4 text-3xl">
                            {t("Découvrez notre établissement")}
                        </h2>

                        <p className="mx-auto mb-8 max-w-2xl text-blue-100">
                            {t(
                                "Vous souhaitez en savoir davantage sur le Complexe Scolaire Bilingue E.M.G.E. ? Venez découvrir notre environnement scolaire."
                            )}
                        </p>


                        <div className="flex flex-col justify-center gap-4 sm:flex-row">

                            <Link
                                href={lp("/visite")}
                                className="rounded-xl bg-white px-7 py-3 font-bold text-blue-700 transition-all hover:bg-blue-50"
                            >
                                {t("Planifier une visite")}
                            </Link>

                            <Link
                                href={lp("/preinscription")}
                                className="rounded-xl border-2 border-white px-7 py-3 font-bold text-white transition-all hover:bg-white/10"
                            >
                                {t("Se préinscrire")}
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}


/* =========================================================
   CARTE AUTRE ACTUALITÉ
========================================================= */

function ActualiteCard({ actualite }) {
    const date = actualite.published_at
        ? new Date(
            actualite.published_at
        ).toLocaleDateString(dateLocale, {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : "";

    return (
        <article className="card-lift overflow-hidden [--accent:var(--color-green-500)] group rounded-2xl border border-gray-200 bg-white">

            {/* IMAGE */}
            <Link
                href={lp(`/actualites/${actualite.slug}`)}
                className="block"
            >
                <div className="relative h-56 overflow-hidden bg-linear-to-br from-blue-100 to-indigo-100">

                    {actualite.image ? (
                        <img
 loading="lazy"
 decoding="async"
                            src={`/storage/${actualite.image}`}
                            alt={
                                actualite.title
                            }
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center">

                            <Newspaper
                                size={50}
                                className="text-blue-400"
                            />

                        </div>
                    )}


                    <div className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm">

                        {t(actualite.category) ||
                            t("Actualité")}

                    </div>

                </div>
            </Link>

            {/* CONTENU */}
            <div className="p-6">

                {date && (
                    <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">

                        <Calendar
                            size={16}
                        />

                        {date}

                    </div>
                )}


                <Link
                    href={lp(`/actualites/${actualite.slug}`)}
                >
                    <h3 className="mb-3 line-clamp-2 text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">

                        {actualite.title}

                    </h3>
                </Link>


                {actualite.excerpt && (
                    <p className="mb-5 line-clamp-3 leading-relaxed text-gray-600">

                        {actualite.excerpt}

                    </p>
                )}


                <Link
                    href={lp(`/actualites/${actualite.slug}`)}
                    className="inline-flex items-center gap-2 font-bold text-blue-600 transition-all hover:gap-3 hover:text-blue-800"
                >
                    {t("Lire la suite")}

                    <ArrowRight
                        size={18}
                    />
                </Link>

            </div>

        </article>
    );
}