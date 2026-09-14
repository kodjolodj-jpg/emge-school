import {
    Plus,
    Newspaper,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
    Star,
    Search,
    X,
    ChevronLeft,
    ChevronRight,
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
    actualites,
    filters = {},
    categories = [],
}) {
    const [search, setSearch] =
        useState(filters.search ?? "");

    const [status, setStatus] =
        useState(filters.status ?? "");

    const [category, setCategory] =
        useState(filters.category ?? "");


    /*
    |--------------------------------------------------------------------------
    | Recherche avec délai
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        const timeout =
            setTimeout(() => {
                router.get(
                    "/admin/actualites",
                    {
                        search:
                            search || undefined,

                        status:
                            status || undefined,

                        category:
                            category || undefined,
                    },
                    {
                        preserveState: true,
                        preserveScroll: true,
                        replace: true,
                    }
                );
            }, 400);


        return () =>
            clearTimeout(timeout);
    }, [
        search,
        status,
        category,
    ]);


    /*
    |--------------------------------------------------------------------------
    | Suppression
    |--------------------------------------------------------------------------
    */

    const handleDelete = (id) => {
        const confirmed =
            window.confirm(
                "Voulez-vous vraiment supprimer cette actualité ?"
            );


        if (!confirmed) {
            return;
        }


        router.delete(
            `/admin/actualites/${id}`,
            {
                preserveScroll: true,
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Réinitialisation des filtres
    |--------------------------------------------------------------------------
    */

    const clearFilters = () => {
        setSearch("");
        setStatus("");
        setCategory("");
    };


    const hasFilters =
        search ||
        status ||
        category;


    return (
        <div>

            {/* HEADER */}

            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

                <div>

                    <p className="mb-1 text-sm font-semibold text-blue-600">
                        Gestion du contenu
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Actualités
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Gérez les actualités publiées
                        sur le site de l'établissement.
                    </p>

                </div>


                <Link
                    href="/admin/actualites/create"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700"
                >
                    <Plus size={19} />

                    Nouvelle actualité
                </Link>

            </div>


            {/* FILTRES */}

            <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_220px_220px_auto]">

                    {/* Recherche */}

                    <div className="relative">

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
                            placeholder="Rechercher une actualité..."
                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                        />

                    </div>


                    {/* Statut */}

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(
                                e.target.value
                            )
                        }
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition-colors focus:border-blue-500"
                    >
                        <option value="">
                            Tous les statuts
                        </option>

                        <option value="published">
                            Publiées
                        </option>

                        <option value="draft">
                            Brouillons
                        </option>

                        <option value="featured">
                            Mises en avant
                        </option>
                    </select>


                    {/* Catégorie */}

                    <select
                        value={category}
                        onChange={(e) =>
                            setCategory(
                                e.target.value
                            )
                        }
                        className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition-colors focus:border-blue-500"
                    >
                        <option value="">
                            Toutes les catégories
                        </option>

                        {categories.map(
                            (item) => (
                                <option
                                    key={item}
                                    value={item}
                                >
                                    {item}
                                </option>
                            )
                        )}
                    </select>


                    {/* Reset */}

                    {hasFilters && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-slate-200 px-4 py-3 font-semibold text-slate-600 transition-colors hover:bg-slate-50"
                        >
                            <X size={17} />

                            Réinitialiser
                        </button>
                    )}

                </div>

            </div>


            {/* LISTE */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {actualites.data.length === 0 ? (

                    <div className="p-12 text-center">

                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">

                            <Newspaper
                                className="text-blue-600"
                                size={30}
                            />

                        </div>


                        <h2 className="text-xl font-bold text-slate-900">

                            {hasFilters
                                ? "Aucun résultat"
                                : "Aucune actualité"}

                        </h2>


                        <p className="mx-auto mt-2 max-w-md text-slate-500">

                            {hasFilters
                                ? "Aucune actualité ne correspond aux critères sélectionnés."
                                : "Commencez par créer une première actualité."}

                        </p>


                        {!hasFilters && (

                            <Link
                                href="/admin/actualites/create"
                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                            >
                                <Plus size={18} />

                                Créer une actualité
                            </Link>

                        )}

                    </div>

                ) : (

                    <div className="divide-y divide-slate-100">

                        {actualites.data.map(
                            (actualite) => (

                                <div
                                    key={actualite.id}
                                    className="grid grid-cols-1 gap-5 p-5 transition-colors hover:bg-slate-50 lg:grid-cols-[140px_1fr_auto]"
                                >

                                    {/* IMAGE */}

                                    <div>

                                        {actualite.image ? (

                                            <img
                                                src={`/storage/${actualite.image}`}
                                                alt={actualite.title}
                                                className="h-28 w-full rounded-xl object-cover lg:h-full"
                                            />

                                        ) : (

                                            <div className="flex h-28 items-center justify-center rounded-xl bg-slate-100 text-slate-400 lg:h-full">

                                                <Newspaper
                                                    size={30}
                                                />

                                            </div>

                                        )}

                                    </div>


                                    {/* INFORMATIONS */}

                                    <div>

                                        <div className="mb-3 flex flex-wrap items-center gap-2">

                                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                                {actualite.category}
                                            </span>


                                            {actualite.is_published ? (

                                                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">

                                                    <Eye size={13} />

                                                    Publiée

                                                </span>

                                            ) : (

                                                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">

                                                    <EyeOff size={13} />

                                                    Brouillon

                                                </span>

                                            )}


                                            {actualite.is_featured && (

                                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">

                                                    <Star size={13} />

                                                    Mise en avant

                                                </span>

                                            )}

                                        </div>


                                        <h2 className="text-xl font-bold text-slate-900">
                                            {actualite.title}
                                        </h2>


                                        {actualite.excerpt && (

                                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
                                                {actualite.excerpt}
                                            </p>

                                        )}


                                        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">

                                            <span>
                                                Créée le{" "}
                                                {formatDate(
                                                    actualite.created_at
                                                )}
                                            </span>


                                            {actualite.published_at && (

                                                <span>
                                                    Publiée le{" "}
                                                    {formatDate(
                                                        actualite.published_at
                                                    )}
                                                </span>

                                            )}

                                        </div>

                                    </div>


                                    {/* ACTIONS */}

                                    <div className="flex items-center gap-2 lg:flex-col lg:justify-center">

                                        <Link
                                            href={`/admin/actualites/${actualite.id}/edit`}
                                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                                            title="Modifier"
                                        >
                                            <Pencil size={17} />
                                        </Link>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDelete(
                                                    actualite.id
                                                )
                                            }
                                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                                            title="Supprimer"
                                        >
                                            <Trash2 size={17} />
                                        </button>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </div>


            {/* PAGINATION */}

            {actualites.last_page > 1 && (

                <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">

                    <p className="text-sm text-slate-500">
                        Page{" "}
                        <strong className="text-slate-700">
                            {actualites.current_page}
                        </strong>{" "}
                        sur{" "}
                        <strong className="text-slate-700">
                            {actualites.last_page}
                        </strong>
                    </p>


                    <div className="flex items-center gap-2">

                        <button
                            type="button"
                            disabled={
                                !actualites.prev_page_url
                            }
                            onClick={() => {
                                if (
                                    actualites.prev_page_url
                                ) {
                                    router.visit(
                                        actualites.prev_page_url,
                                        {
                                            preserveScroll:
                                                true,
                                        }
                                    );
                                }
                            }}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft
                                size={17}
                            />

                            Précédent
                        </button>


                        <button
                            type="button"
                            disabled={
                                !actualites.next_page_url
                            }
                            onClick={() => {
                                if (
                                    actualites.next_page_url
                                ) {
                                    router.visit(
                                        actualites.next_page_url,
                                        {
                                            preserveScroll:
                                                true,
                                        }
                                    );
                                }
                            }}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Suivant

                            <ChevronRight
                                size={17}
                            />
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}


function formatDate(date) {
    if (!date) {
        return "—";
    }

    return new Date(
        date
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        }
    );
}