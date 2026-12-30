import {
    Plus,
    CalendarDays,
    MapPin,
    Clock,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
    CalendarClock,
    Star,
    Search,
} from "lucide-react";

import {
    Link,
    router,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";


export default function Index({
    evenements,
    filters = {},
}) {
    const [search, setSearch] =
        useState(filters.search ?? "");


    /*
    |--------------------------------------------------------------------------
    | RECHERCHE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        const currentSearch =
            filters.search ?? "";

        /*
        | Évite de relancer une requête
        | au premier affichage si le filtre
        | correspond déjà à l'URL.
        */
        if (search === currentSearch) {
            return;
        }

        const timer = setTimeout(() => {
            router.get(
                "/admin/evenements",
                {
                    search,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 400);

        return () =>
            clearTimeout(timer);

    }, [search, filters.search]);


    /*
    |--------------------------------------------------------------------------
    | SUPPRESSION
    |--------------------------------------------------------------------------
    */

    const handleDelete = (id) => {
        const confirmed =
            window.confirm(
                "Voulez-vous vraiment supprimer cet événement ? Toutes les photos de sa galerie seront également supprimées."
            );

        if (!confirmed) {
            return;
        }

        router.delete(
            `/admin/evenements/${id}`
        );
    };


    /*
    |--------------------------------------------------------------------------
    | ÉVÉNEMENTS
    |--------------------------------------------------------------------------
    */

    const events =
        evenements?.data ?? [];


    return (
        <div>

            {/* HEADER */}

            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div>

                    <p className="mb-1 text-sm font-semibold text-blue-600">
                        Vie scolaire
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Événements
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Gérez les activités,
                        cérémonies et événements
                        organisés par
                        l&apos;établissement.
                    </p>

                </div>


                <Link
                    href="/admin/evenements/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                >
                    <Plus size={19} />

                    Nouvel événement
                </Link>

            </div>


            {/* RECHERCHE */}

            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="relative max-w-md">

                    <Search
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={19}
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Rechercher un événement..."
                        className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                    />

                </div>

            </div>


            {/* LISTE */}

            {events.length === 0 ? (

                <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">

                    <CalendarDays
                        className="mx-auto mb-4 text-blue-500"
                        size={42}
                    />

                    <h2 className="text-xl font-bold text-slate-900">
                        Aucun événement
                    </h2>

                    <p className="mt-2 text-slate-500">
                        {search
                            ? "Aucun événement ne correspond à votre recherche."
                            : "Aucun événement n'a encore été créé."}
                    </p>

                </div>

            ) : (

                <>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {events.map(
                            (event) => (

                                <EventCard
                                    key={
                                        event.id
                                    }
                                    event={
                                        event
                                    }
                                    onDelete={
                                        handleDelete
                                    }
                                />

                            )
                        )}

                    </div>


                    {/* PAGINATION */}

                    {evenements?.links?.length > 3 && (

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">

                            {evenements.links.map(
                                (
                                    link,
                                    index
                                ) => {

                                    const label =
                                        formatPaginationLabel(
                                            link.label
                                        );

                                    if (!link.url) {
                                        return (
                                            <span
                                                key={
                                                    index
                                                }
                                                className="
                                                    cursor-not-allowed
                                                    rounded-lg
                                                    border
                                                    border-slate-200
                                                    bg-slate-50
                                                    px-4
                                                    py-2
                                                    text-sm
                                                    font-semibold
                                                    text-slate-400
                                                "
                                            >
                                                {label}
                                            </span>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={
                                                index
                                            }
                                            href={
                                                link.url
                                            }
                                            preserveScroll
                                            className={`
                                                rounded-lg
                                                border
                                                px-4
                                                py-2
                                                text-sm
                                                font-semibold
                                                transition-colors
                                                ${
                                                    link.active
                                                        ? "border-blue-600 bg-blue-600 text-white"
                                                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                                                }
                                            `}
                                        >
                                            {label}
                                        </Link>
                                    );
                                }
                            )}

                        </div>

                    )}

                </>
            )}

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| CARTE ÉVÉNEMENT
|--------------------------------------------------------------------------
*/

function EventCard({
    event,
    onDelete,
}) {
    const eventDate =
        new Date(
            `${String(event.event_date).slice(0, 10)}T00:00:00`
        );

    const today = new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );

    const isPast =
        eventDate < today;


    return (
        <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">

            {/* IMAGE */}

            <div className="relative h-52 overflow-hidden bg-slate-100">

                {event.image ? (

                    <img
                        src={`/storage/${event.image}`}
                        alt={
                            event.title
                        }
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                ) : (

                    <div className="flex h-full items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100">

                        <CalendarDays
                            className="text-blue-500"
                            size={44}
                        />

                    </div>

                )}


                {/* DATE */}

                <div className="absolute left-4 top-4 rounded-xl bg-white px-3 py-2 text-center shadow-lg">

                    <p className="text-xl font-extrabold text-blue-700">

                        {eventDate.toLocaleDateString(
                            "fr-FR",
                            {
                                day: "2-digit",
                            }
                        )}

                    </p>

                    <p className="text-xs font-semibold uppercase text-slate-500">

                        {eventDate.toLocaleDateString(
                            "fr-FR",
                            {
                                month: "short",
                            }
                        )}

                    </p>

                </div>


                {/* PASSÉ / À VENIR */}

                <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white shadow ${
                        isPast
                            ? "bg-slate-800"
                            : "bg-green-500"
                    }`}
                >
                    {isPast
                        ? "Passé"
                        : "À venir"}
                </span>

            </div>


            {/* CONTENU */}

            <div className="p-5">

                {/* STATUTS */}

                <div className="mb-3 flex flex-wrap gap-2">

                    {event.is_published && event.published_at && new Date(event.published_at) > new Date() ? (

                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">

                            <CalendarClock size={13} />

                            Programmé le{" "}
                            {new Date(event.published_at).toLocaleString("fr-FR", {
                                day: "2-digit",
                                month: "2-digit",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                timeZone: "Africa/Lome",
                            })}

                        </span>

                    ) : event.is_published ? (

                        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">

                            <Eye size={13} />

                            Publié

                        </span>

                    ) : (

                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">

                            <EyeOff size={13} />

                            Brouillon

                        </span>

                    )}


                    {event.is_featured && (

                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">

                            <Star size={13} />

                            Mis en avant

                        </span>

                    )}

                </div>


                {/* CATÉGORIE */}

                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                    {event.category}
                </p>


                {/* TITRE */}

                <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {event.title}
                </h2>


                {/* EXTRAIT */}

                {event.excerpt && (

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                        {event.excerpt}
                    </p>

                )}


                {/* INFORMATIONS */}

                <div className="mt-5 space-y-2 text-sm text-slate-600">

                    <div className="flex items-center gap-2">

                        <CalendarDays
                            className="text-blue-500"
                            size={17}
                        />

                        {eventDate.toLocaleDateString(
                            "fr-FR",
                            {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                            }
                        )}

                    </div>


                    {event.start_time && (

                        <div className="flex items-center gap-2">

                            <Clock
                                className="text-blue-500"
                                size={17}
                            />

                            {formatTime(
                                event.start_time
                            )}

                            {event.end_time &&
                                ` - ${formatTime(
                                    event.end_time
                                )}`}

                        </div>

                    )}


                    {event.location && (

                        <div className="flex items-center gap-2">

                            <MapPin
                                className="text-blue-500"
                                size={17}
                            />

                            <span className="line-clamp-1">
                                {event.location}
                            </span>

                        </div>

                    )}

                </div>


                {/* ACTIONS */}

                <div className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4">

                    <Link
                        href={`/admin/evenements/${event.id}/edit`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                        <Pencil size={16} />

                        Modifier
                    </Link>


                    <button
                        type="button"
                        aria-label="Supprimer cet événement"
                        title="Supprimer"
                        onClick={() =>
                            onDelete(
                                event.id
                            )
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                    >
                        <Trash2 size={17} />
                    </button>

                </div>

            </div>

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| FORMATER L'HEURE
|--------------------------------------------------------------------------
*/

function formatTime(time) {
    return time
        ? time
            .toString()
            .slice(0, 5)
        : "";
}


/*
|--------------------------------------------------------------------------
| LIBELLÉS PAGINATION
|--------------------------------------------------------------------------
*/

function formatPaginationLabel(
    label
) {
    if (!label) {
        return "";
    }

    if (
        label.includes(
            "Previous"
        )
    ) {
        return "Précédent";
    }

    if (
        label.includes(
            "Next"
        )
    ) {
        return "Suivant";
    }

    return label
        .replaceAll(
            "&laquo;",
            ""
        )
        .replaceAll(
            "&raquo;",
            ""
        )
        .trim();
}