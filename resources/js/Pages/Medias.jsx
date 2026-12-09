import {
    Images,
    CalendarDays,
    X,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Camera,
    Search,
    Clapperboard,
} from "lucide-react";

import {
    Link,
} from "@inertiajs/react";

import VideoGallery from "../Components/VideoGallery";

import {
    useEffect,
    useMemo,
    useState,
} from "react";


export default function Medias({
    photos = [],
    videos = [],
}) {

    /*
    |--------------------------------------------------------------------------
    | FILTRES
    |--------------------------------------------------------------------------
    */

    const [
        selectedCategory,
        setSelectedCategory,
    ] = useState("Tous");


    const [
        search,
        setSearch,
    ] = useState("");


    /*
    |--------------------------------------------------------------------------
    | CATÉGORIES
    |--------------------------------------------------------------------------
    */

    const categories =
        useMemo(() => {

            const photoCategories =
                photos
                    .map(
                        (photo) =>
                            photo.category
                    )
                    .filter(Boolean);


            return [
                "Tous",

                ...Array.from(
                    new Set(
                        photoCategories
                    )
                ),
            ];

        }, [
            photos,
        ]);


    /*
    |--------------------------------------------------------------------------
    | PHOTOS FILTRÉES
    |--------------------------------------------------------------------------
    */

    const filteredPhotos =
        useMemo(() => {

            return photos.filter(
                (photo) => {

                    const matchesCategory =
                        selectedCategory ===
                        "Tous" ||
                        photo.category ===
                        selectedCategory;


                    const query =
                        search
                            .trim()
                            .toLowerCase();


                    const matchesSearch =
                        query === "" ||

                        photo.title
                            ?.toLowerCase()
                            .includes(
                                query
                            ) ||

                        photo.caption
                            ?.toLowerCase()
                            .includes(
                                query
                            ) ||

                        photo.category
                            ?.toLowerCase()
                            .includes(
                                query
                            ) ||

                        photo.evenement
                            ?.title
                            ?.toLowerCase()
                            .includes(
                                query
                            );


                    return (
                        matchesCategory &&
                        matchesSearch
                    );
                }
            );

        }, [
            photos,
            selectedCategory,
            search,
        ]);


    /*
    |--------------------------------------------------------------------------
    | LIGHTBOX
    |--------------------------------------------------------------------------
    */

    const [
        activeIndex,
        setActiveIndex,
    ] = useState(null);


    const isLightboxOpen =
        activeIndex !== null;


    const activePhoto =
        isLightboxOpen
            ? filteredPhotos[
            activeIndex
            ]
            : null;


    const openPhoto = (
        index
    ) => {
        setActiveIndex(
            index
        );
    };


    const closeLightbox =
        () => {
            setActiveIndex(
                null
            );
        };


    const previousPhoto =
        () => {

            setActiveIndex(
                (current) => {

                    if (
                        current === null
                    ) {
                        return null;
                    }


                    return current === 0
                        ? filteredPhotos.length -
                        1
                        : current - 1;
                }
            );
        };


    const nextPhoto =
        () => {

            setActiveIndex(
                (current) => {

                    if (
                        current === null
                    ) {
                        return null;
                    }


                    return current ===
                        filteredPhotos.length -
                        1
                        ? 0
                        : current + 1;
                }
            );
        };


    /*
    |--------------------------------------------------------------------------
    | FERMER LA LIGHTBOX SI LE FILTRE CHANGE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        setActiveIndex(
            null
        );

    }, [
        selectedCategory,
        search,
    ]);


    /*
    |--------------------------------------------------------------------------
    | CLAVIER + SCROLL
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!isLightboxOpen) {
            return;
        }

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setActiveIndex(null);
            }

            if (event.key === "ArrowLeft") {
                setActiveIndex((current) => {
                    if (current === null) return null;

                    return current === 0
                        ? filteredPhotos.length - 1
                        : current - 1;
                });
            }

            if (event.key === "ArrowRight") {
                setActiveIndex((current) => {
                    if (current === null) return null;

                    return current === filteredPhotos.length - 1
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
    }, [isLightboxOpen, filteredPhotos.length]);


    return (
        <div className="min-h-screen bg-slate-50">

            {/* =====================================================
                HERO
                ===================================================== */}

            <section className="relative overflow-hidden bg-blue-950 py-20 sm:py-24">

                <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

                <div className="absolute -bottom-20 right-0 h-80 w-80 rounded-full bg-purple-400/10 blur-3xl" />


                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="max-w-3xl">



                        <h1 className="text-4xl text-white sm:text-5xl lg:text-6xl">

                            Nos médias

                        </h1>


                        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">

                            Découvrez en images{videos.length > 0 && " et en vidéos"} les
                            activités, célébrations,
                            sorties et moments qui
                            rythment la vie de notre
                            établissement.

                        </p>

                    </div>

                </div>

            </section>


            {/* =====================================================
                GALERIE
                ===================================================== */}

            <section className=" py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


                    {/* =================================================
                        EN-TÊTE
                        ================================================= */}

                    <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

                        <div>

                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-600">

                                <Images
                                    size={18}
                                />

                                Galerie photos

                            </div>


                            <h2 className="text-3xl text-blue-950 sm:text-4xl">

                                La vie de l'école
                                en images

                            </h2>


                            <p className="mt-3 text-slate-500">

                                {photos.length}

                                {" "}

                                photo

                                {photos.length !==
                                    1
                                    ? "s"
                                    : ""}

                                {" "}

                                disponible

                                {photos.length !==
                                    1
                                    ? "s"
                                    : ""}

                            </p>

                        </div>


                        {/* RECHERCHE */}

                        {photos.length >
                            0 && (

                                <div className="relative w-full lg:max-w-sm">

                                    <Search
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />


                                    <input
                                        type="search"
                                        value={
                                            search
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            setSearch(
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                        placeholder="Rechercher une photo..."
                                        className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                    />

                                </div>

                            )}

                    </div>


                    {/* =================================================
                        FILTRES
                        ================================================= */}

                    {categories.length >
                        1 && (

                            <div className="mb-9 flex gap-2 overflow-x-auto pb-2">

                                {categories.map(
                                    (
                                        category
                                    ) => (

                                        <button
                                            key={
                                                category
                                            }
                                            type="button"
                                            onClick={() =>
                                                setSelectedCategory(
                                                    category
                                                )
                                            }
                                            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${selectedCategory ===
                                                    category
                                                    ? "bg-blue-600 text-white shadow-sm"
                                                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                                                }`}
                                        >

                                            {
                                                category
                                            }

                                        </button>

                                    )
                                )}

                            </div>

                        )}


                    {/* =================================================
                        AUCUNE PHOTO
                        ================================================= */}

                    {photos.length ===
                        0 && videos.length === 0 && (

                            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">

                                    <Images
                                        size={30}
                                        className="text-blue-500"
                                    />

                                </div>


                                <h3 className="mt-5 text-xl font-bold text-slate-900">

                                    La galerie sera bientôt disponible

                                </h3>


                                <p className="mx-auto mt-3 max-w-lg leading-relaxed text-slate-500">

                                    Les photos publiées
                                    apparaîtront
                                    automatiquement ici.

                                </p>

                            </div>

                        )}


                    {/* =================================================
                        AUCUN RÉSULTAT
                        ================================================= */}

                    {photos.length >
                        0 &&
                        filteredPhotos.length ===
                        0 && (

                            <div className="rounded-2xl bg-white px-6 py-14 text-center shadow-sm">

                                <Search
                                    size={34}
                                    className="mx-auto text-slate-300"
                                />


                                <h3 className="mt-4 font-bold text-slate-800">

                                    Aucun résultat

                                </h3>


                                <p className="mt-2 text-sm text-slate-500">

                                    Aucune photo ne
                                    correspond à votre
                                    recherche.

                                </p>


                                <button
                                    type="button"
                                    onClick={() => {

                                        setSearch("");

                                        setSelectedCategory(
                                            "Tous"
                                        );

                                    }}
                                    className="mt-5 font-semibold text-blue-600 hover:text-blue-700"
                                >

                                    Réinitialiser les filtres

                                </button>

                            </div>

                        )}


                    {/* =================================================
                        GRILLE PHOTOS
                        ================================================= */}

                    {filteredPhotos.length >
                        0 && (

                            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">

                                {filteredPhotos.map(
                                    (
                                        photo,
                                        index
                                    ) => (

                                        <PhotoCard
                                            key={
                                                photo.id
                                            }
                                            photo={
                                                photo
                                            }
                                            index={
                                                index
                                            }
                                            onOpen={
                                                openPhoto
                                            }
                                        />

                                    )
                                )}

                            </div>

                        )}

                </div>

            </section>


            {/* =====================================================
                VIDÉOS
                ===================================================== */}

            {videos.length > 0 && (
                <section className="border-t border-slate-200 bg-white py-16 sm:py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-10">
                            <h2 className="flex items-center gap-3 text-3xl text-blue-950 sm:text-4xl">
                                <Clapperboard size={30} className="text-blue-600" />
                                La vie de l'école en vidéos
                            </h2>
                            <p className="mt-3 text-slate-500">
                                {videos.length} vidéo{videos.length > 1 ? "s" : ""} disponible{videos.length > 1 ? "s" : ""}
                            </p>
                        </div>
                        <VideoGallery videos={videos} withFilters />
                    </div>
                </section>
            )}


            {/* =====================================================
                LIGHTBOX
                ===================================================== */}

            {isLightboxOpen &&
                activePhoto && (

                    <div
                        role="dialog"
            aria-modal="true"
            aria-label="Visionneuse de photos"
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
                            aria-label="Fermer"
                            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-7 sm:top-7"
                        >

                            <X
                                size={24}
                            />

                        </button>


                        {/* COMPTEUR */}

                        <div className="absolute left-4 top-5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur sm:left-7 sm:top-7">

                            {activeIndex + 1}

                            {" / "}

                            {
                                filteredPhotos.length
                            }

                        </div>


                        {/* PRÉCÉDENT */}

                        {filteredPhotos.length >
                            1 && (

                                <button
                                    type="button"
                                    onClick={(
                                        event
                                    ) => {

                                        event.stopPropagation();

                                        previousPhoto();

                                    }}
                                    aria-label="Photo précédente"
                                    className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:left-7"
                                >

                                    <ChevronLeft
                                        size={28}
                                    />

                                </button>

                            )}


                        {/* PHOTO */}

                        <div
                            className="flex max-h-full max-w-6xl flex-col items-center"
                            onClick={(
                                event
                            ) =>
                                event.stopPropagation()
                            }
                        >

                            <img
 loading="lazy"
 decoding="async"
                                src={`/storage/${activePhoto.image}`}
                                alt={
                                    activePhoto.title ||
                                    activePhoto.caption ||
                                    activePhoto
                                        .evenement
                                        ?.title ||
                                    "Photo du Complexe Scolaire Bilingue EMGE"
                                }
                                className="max-h-[78vh] max-w-full rounded-xl object-contain shadow-2xl"
                            />


                            {/* INFORMATIONS */}

                            <div className="mt-5 max-w-3xl text-center">


                                {activePhoto.title && (

                                    <h3 className="text-lg font-bold text-white sm:text-xl">

                                        {
                                            activePhoto.title
                                        }

                                    </h3>

                                )}


                                {activePhoto.caption &&
                                    activePhoto.caption !==
                                    activePhoto.title && (

                                        <p className="mt-2 text-base text-white">

                                            {
                                                activePhoto.caption
                                            }

                                        </p>

                                    )}


                                {activePhoto.category && (

                                    <div className="mt-3">

                                        <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80 backdrop-blur">

                                            {
                                                activePhoto.category
                                            }

                                        </span>

                                    </div>

                                )}


                                {activePhoto.evenement && (

                                    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-white/65">

                                        <span>
                                            {
                                                activePhoto
                                                    .evenement
                                                    .title
                                            }
                                        </span>


                                        {activePhoto
                                            .evenement
                                            .event_date && (

                                                <span className="inline-flex items-center gap-1.5">

                                                    <CalendarDays
                                                        size={15}
                                                    />

                                                    {
                                                        formatDate(
                                                            activePhoto
                                                                .evenement
                                                                .event_date
                                                        )
                                                    }

                                                </span>

                                            )}

                                    </div>

                                )}


                                {activePhoto.evenement && (

                                    <Link
                                        href={`/evenements/${activePhoto.evenement.slug}`}
                                        className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition-colors hover:bg-white/20"
                                    >

                                        Voir l'événement

                                        <ExternalLink
                                            size={15}
                                        />

                                    </Link>

                                )}

                            </div>

                        </div>


                        {/* SUIVANT */}

                        {filteredPhotos.length >
                            1 && (

                                <button
                                    type="button"
                                    onClick={(
                                        event
                                    ) => {

                                        event.stopPropagation();

                                        nextPhoto();

                                    }}
                                    aria-label="Photo suivante"
                                    className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20 sm:right-7"
                                >

                                    <ChevronRight
                                        size={28}
                                    />

                                </button>

                            )}

                    </div>

                )}

        </div>
    );
}


/* =========================================================
   CARTE PHOTO
   ========================================================= */

function PhotoCard({
    photo,
    index,
    onOpen,
}) {

    return (
        <button
            type="button"
            onClick={() =>
                onOpen(index)
            }
            className="group relative overflow-hidden rounded-2xl bg-slate-200 text-left shadow-sm"
        >

            <div className="aspect-square">

                <img
                    src={`/storage/${photo.image}`}
                    alt={
                        photo.title ||
                        photo.caption ||
                        photo.evenement
                            ?.title ||
                        "Photo du Complexe Scolaire Bilingue EMGE"
                    }
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

            </div>


            {/* OVERLAY */}

            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/0 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />


            {/* TEXTE */}

            <div className="absolute inset-x-0 bottom-0 p-4">

                {photo.category && (

                    <span className="mb-2 inline-block rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">

                        {
                            photo.category
                        }

                    </span>

                )}


                <p className="line-clamp-2 text-sm font-bold text-white sm:text-base">

                    {
                        photo.title ||
                        photo.caption ||
                        photo.evenement
                            ?.title ||
                        "Photo EMGE"
                    }

                </p>


                {photo.evenement
                    ?.event_date && (

                        <div className="mt-2 flex items-center gap-1.5 text-xs text-white/70">

                            <CalendarDays
                                size={13}
                            />

                            {
                                formatDate(
                                    photo
                                        .evenement
                                        .event_date
                                )
                            }

                        </div>

                    )}

            </div>

        </button>
    );
}


/* =========================================================
   DATE
   ========================================================= */

function formatDate(
    date
) {

    if (!date) {
        return "";
    }


    return new Date(
        `${date}T00:00:00`
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );
}