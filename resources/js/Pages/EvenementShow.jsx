import VideoGallery, { InlineVideo } from "../Components/VideoGallery";
import {
    Languages,
    ArrowLeft,
    CalendarDays,
    Clock,
    MapPin,
    CalendarCheck,
    Images,
    X,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { t, lp, dateLocale } from "../lib/i18n";

export default function EvenementShow({
    evenement,
}) {
    const eventDate = evenement.event_date
        ? new Date(
            `${String(evenement.event_date).slice(0, 10)}T00:00:00`
        )
        : null;

    const today = new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );

    const isPast =
        eventDate &&
        eventDate < today;

    const gallery =
        evenement.images ?? [];

    const videos =
        evenement.videos ?? [];

    // Sans photo, la première vidéo est déjà en tête de page.
    const otherVideos =
        !evenement.image && videos.length > 0 ? videos.slice(1) : videos;

    const [
        activeImageIndex,
        setActiveImageIndex,
    ] = useState(null);


    const isLightboxOpen =
        activeImageIndex !== null;


    const activeImage =
        isLightboxOpen
            ? gallery[
            activeImageIndex
            ]
            : null;


    const openImage = (
        index
    ) => {
        setActiveImageIndex(
            index
        );
    };


    const closeLightbox =
        () => {
            setActiveImageIndex(
                null
            );
        };


    const previousImage =
        () => {
            setActiveImageIndex(
                (current) => {
                    if (
                        current === null
                    ) {
                        return null;
                    }

                    return current === 0
                        ? gallery.length - 1
                        : current - 1;
                }
            );
        };


    const nextImage = () => {
        setActiveImageIndex(
            (current) => {
                if (
                    current === null
                ) {
                    return null;
                }

                return current ===
                    gallery.length - 1
                    ? 0
                    : current + 1;
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Navigation clavier de la lightbox
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!isLightboxOpen) {
            return;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveImageIndex(null);
            }

            if (event.key === "ArrowLeft") {
                setActiveImageIndex((current) => {
                    if (current === null) return null;

                    return current === 0
                        ? gallery.length - 1
                        : current - 1;
                });
            }

            if (event.key === "ArrowRight") {
                setActiveImageIndex((current) => {
                    if (current === null) return null;

                    return current === gallery.length - 1
                        ? 0
                        : current + 1;
                });
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isLightboxOpen, gallery.length]);


    return (
        <div className="bg-paper">

            {/* =====================================================
                HERO
                ===================================================== */}

            <section className="relative overflow-hidden bg-slate-950">

                {evenement.image ? (
                    <>

                        {/* FOND FLOU */}

                        <img
 loading="lazy"
 decoding="async"
                            src={`/storage/${evenement.image}`}
                            alt=""
                            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
                        />


                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-black/20" />


                        {/* IMAGE PRINCIPALE */}

                        <div className="relative mx-auto flex max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

                            <img
 decoding="async"
                                fetchPriority="high"
                                src={`/storage/${evenement.image}`}
                                alt={
                                    evenement.title
                                }
                                className="max-h-[min(60vh,520px)] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                            />

                        </div>

                    </>
                ) : videos.length > 0 ? (

                    /* Événement sans photo : la première vidéo sert de visuel */
                    <div className="dot-grid bg-blue-950 py-14 sm:py-20">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                            <div className="mb-8 text-center text-white">
                                <p className="mb-3 font-semibold text-blue-200">{t(evenement.category)}</p>
                                <h1 className="text-4xl sm:text-5xl">{evenement.title}</h1>
                            </div>
                            <InlineVideo video={videos[0]} />
                        </div>
                    </div>

                ) : (

                    <div className="bg-blue-950 py-28">

                        <div className="mx-auto max-w-7xl px-4 text-center text-white sm:px-6 lg:px-8">

                            <CalendarDays
                                size={54}
                                className="mx-auto mb-6 text-blue-200"
                            />

                            <p className="mb-4 font-semibold uppercase tracking-wider text-blue-200">
                                {t(evenement.category)}
                            </p>

                            <h1 className="text-4xl sm:text-5xl lg:text-6xl">
                                {evenement.title}
                            </h1>

                        </div>

                    </div>
                )}

            </section>

            {/* =====================================================
                CONTENU
                ===================================================== */}

            <section className=" py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* RETOUR */}

                    <Link
                        href={lp("/evenements")}
                        className="mb-8 inline-flex items-center gap-2 font-semibold text-slate-500 transition-colors hover:text-blue-700"
                    >
                        <ArrowLeft
                            size={18}
                        />

                        {t("Tous les événements")}
                    </Link>


                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                        {/* =================================================
                            ARTICLE
                            ================================================= */}

                        <article className="lg:col-span-2">

                            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">

                                {/* BADGES */}

                                <div className="mb-5 flex flex-wrap items-center gap-3">

                                    <span className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-semibold text-blue-700">
                                        {t(evenement.category)}
                                    </span>


                                    <span
                                        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${isPast
                                                ? "bg-slate-100 text-slate-700"
                                                : "bg-green-50 text-green-700"
                                            }`}
                                    >
                                        {isPast
                                            ? t("Événement passé")
                                            : t("Événement à venir")}
                                    </span>

                                </div>


                                {/* TITRE */}

                                {evenement.translation_missing && (
                                    <p lang="en" className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
                                        <Languages size={16} />
                                        {t("Cette page n'est disponible qu'en français.")}
                                    </p>
                                )}
                                <h1 className="text-3xl leading-tight text-blue-900 sm:text-4xl lg:text-5xl">
                                    {evenement.title}
                                </h1>


                                {/* RÉSUMÉ */}

                                {evenement.excerpt && (
                                    <p className="mt-6 text-lg leading-relaxed text-slate-600">
                                        {evenement.excerpt}
                                    </p>
                                )}


                                <div className="my-8 border-t border-slate-200" />


                                {/* DESCRIPTION */}

                                <div className="space-y-5 text-base leading-8 text-slate-700">

                                    {evenement.description
                                        ?.split("\n")
                                        .filter(
                                            (
                                                paragraph
                                            ) =>
                                                paragraph.trim() !==
                                                ""
                                        )
                                        .map(
                                            (
                                                paragraph,
                                                index
                                            ) => (
                                                <p
                                                    key={
                                                        index
                                                    }
                                                >
                                                    {
                                                        paragraph
                                                    }
                                                </p>
                                            )
                                        )}

                                </div>

                            </div>

                        </article>


                        {/* =================================================
                            INFOS PRATIQUES
                            ================================================= */}

                        <aside>

                            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                                <div className="mb-6 flex items-center gap-3">

                                    <div className="rounded-xl bg-blue-50 p-3">

                                        <CalendarCheck
                                            size={22}
                                            className="text-blue-600"
                                        />

                                    </div>


                                    <div>

                                        <p className="text-sm font-semibold text-blue-600">
                                            {t("Événement")}
                                        </p>

                                        <h2 className="text-blue-900">
                                            {t("Informations pratiques")}
                                        </h2>

                                    </div>

                                </div>


                                <div className="space-y-5">

                                    {eventDate && (
                                        <Info
                                            icon={
                                                CalendarDays
                                            }
                                            title={t("Date")}
                                            value={
                                                eventDate.toLocaleDateString(
                                                    dateLocale,
                                                    {
                                                        weekday:
                                                            "long",

                                                        day:
                                                            "numeric",

                                                        month:
                                                            "long",

                                                        year:
                                                            "numeric",
                                                    }
                                                )
                                            }
                                        />
                                    )}


                                    {evenement.start_time && (
                                        <Info
                                            icon={
                                                Clock
                                            }
                                            title={t("Horaire")}
                                            value={
                                                evenement.end_time
                                                    ? `${formatTime(
                                                        evenement.start_time
                                                    )} - ${formatTime(
                                                        evenement.end_time
                                                    )}`
                                                    : formatTime(
                                                        evenement.start_time
                                                    )
                                            }
                                        />
                                    )}


                                    {evenement.location && (
                                        <Info
                                            icon={
                                                MapPin
                                            }
                                            title={t("Lieu")}
                                            value={
                                                evenement.location
                                            }
                                        />
                                    )}

                                </div>

                            </div>

                        </aside>

                    </div>

                </div>

            </section>

            {/* =====================================================
                GALERIE
                ===================================================== */}

            {gallery.length > 0 && (
                <section className="border-t border-slate-200 bg-white py-16 sm:py-24">

                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                        {/* TITRE */}

                        <div className="mb-10 max-w-2xl">

                            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700">

                                <Images
                                    size={17}
                                />

                                {t("Galerie")}

                            </div>


                            <h2 className="text-3xl text-blue-900 sm:text-4xl">

                                {isPast
                                    ? t("Retour en images")
                                    : t("Photos de l'événement")}

                            </h2>


                            <p className="mt-4 leading-relaxed text-slate-500">

                                {isPast
                                    ? t(
                                    "Revivez quelques moments de cet événement à travers notre sélection de photos."
                                )
                                    : t("Découvrez les images associées à cet événement.")}

                            </p>

                        </div>


                        {/* GRILLE */}

                        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">

                            {gallery.map(
                                (
                                    image,
                                    index
                                ) => (

                                    <button
                                        key={
                                            image.id
                                        }
                                        type="button"
                                        onClick={() =>
                                            openImage(
                                                index
                                            )
                                        }
                                        className={`group relative overflow-hidden rounded-2xl bg-slate-100 shadow-sm ${index ===
                                                0
                                                ? "col-span-2 row-span-2"
                                                : ""
                                            }`}
                                    >

                                        <div
                                            className={
                                                index ===
                                                    0
                                                    ? "aspect-square h-full"
                                                    : "aspect-square"
                                            }
                                        >

                                            <img
 loading="lazy"
 decoding="async"
                                                src={`/storage/${image.image}`}
                                                alt={
                                                    image.caption ||
                                                    `${evenement.title} - photo ${index + 1}`
                                                }
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />

                                        </div>


                                        {/* OVERLAY */}

                                        <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />


                                        <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">

                                            <Images
                                                size={17}
                                            />

                                        </div>


                                        {image.caption && (
                                            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-4 pb-4 pt-12 text-left">

                                                <p className="line-clamp-2 text-sm font-medium text-white">
                                                    {
                                                        image.caption
                                                    }
                                                </p>

                                            </div>
                                        )}

                                    </button>

                                )
                            )}

                        </div>

                    </div>

                </section>
            )}

            {/* VIDÉOS */}
            {otherVideos.length > 0 && (
                <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10 max-w-2xl">
                            <h2 className="text-3xl text-blue-900 sm:text-4xl">
                                {otherVideos === videos
                                    ? videos.length > 1
                                        ? t("Les vidéos de l'événement")
                                        : t("La vidéo de l'événement")
                                    : otherVideos.length > 1
                                      ? t("Les autres vidéos de l'événement")
                                      : t("L'autre vidéo de l'événement")}
                            </h2>
                            <p className="mt-4 leading-relaxed text-slate-500">
                                {isPast ? t("Revivez l'événement en vidéo.") : t("Découvrez l'événement en vidéo.")}
                            </p>
                        </div>
                        <VideoGallery videos={otherVideos} />
                    </div>
                </section>
            )}

            {/* =====================================================
                LIGHTBOX
                ===================================================== */}

            {isLightboxOpen &&
                activeImage && (

                    <div
                        role="dialog"
            aria-modal="true"
            aria-label={t("Visionneuse de photos")}
                        className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 px-4 py-6"
                        onClick={
                            closeLightbox
                        }
                    >

                        {/* FERMER */}

                        <button
                            type="button"
                            onClick={
                                closeLightbox
                            }
                            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-7 sm:top-7"
                        >

                            <X
                                size={24}
                            />

                        </button>


                        {/* COMPTEUR */}

                        <div className="absolute left-4 top-5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur sm:left-7 sm:top-7">

                            {activeImageIndex +
                                1}
                            {" / "}
                            {gallery.length}

                        </div>


                        {/* PRÉCÉDENT */}

                        {gallery.length > 1 && (
                            <button
                                type="button"
                                onClick={(
                                    e
                                ) => {
                                    e.stopPropagation();

                                    previousImage();
                                }}
                                className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 sm:left-7"
                            >

                                <ChevronLeft
                                    size={
                                        28
                                    }
                                />

                            </button>
                        )}


                        {/* IMAGE */}

                        <div
                            className="flex max-h-full max-w-6xl flex-col items-center"
                            onClick={(
                                e
                            ) =>
                                e.stopPropagation()
                            }
                        >

                            <img
 loading="lazy"
 decoding="async"
                                src={`/storage/${activeImage.image}`}
                                alt={
                                    activeImage.caption ||
                                    evenement.title
                                }
                                className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl"
                            />


                            {activeImage.caption && (
                                <p className="mt-5 max-w-3xl text-center text-sm leading-relaxed text-white/80 sm:text-base">
                                    {
                                        activeImage.caption
                                    }
                                </p>
                            )}

                        </div>


                        {/* SUIVANT */}

                        {gallery.length > 1 && (
                            <button
                                type="button"
                                onClick={(
                                    e
                                ) => {
                                    e.stopPropagation();

                                    nextImage();
                                }}
                                className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-all hover:bg-white/20 sm:right-7"
                            >

                                <ChevronRight
                                    size={
                                        28
                                    }
                                />

                            </button>
                        )}

                    </div>
                )}

        </div>
    );
}


/* =========================================================
   INFORMATION PRATIQUE
   ========================================================= */

function Info({
    icon: Icon,
    title,
    value,
}) {
    return (
        <div className="flex gap-3">

            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50">

                <Icon
                    size={18}
                    className="text-blue-600"
                />

            </div>


            <div className="min-w-0">

                <p className="text-sm font-semibold text-slate-500">
                    {title}
                </p>

                <p className="mt-1 font-semibold capitalize leading-relaxed text-slate-900">
                    {value}
                </p>

            </div>

        </div>
    );
}


/* =========================================================
   FORMAT HEURE
   ========================================================= */

function formatTime(
    time
) {
    return time
        ? time
            .toString()
            .slice(0, 5)
        : "";
}