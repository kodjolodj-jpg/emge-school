import {
    CalendarCheck,
    CalendarClock,
    CalendarDays,
    Check,
    Clock,
    Eye,
    GraduationCap,
    History,
    ListChecks,
    Mail,
    MessageSquare,
    Phone,
    Search,
    Trash2,
    User,
    X,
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
    visites,
    agenda = [],
    historique = [],
    filters = {},
    selectedVisite = null,
    pendingCount = 0,
}) {

    /*
    |--------------------------------------------------------------------------
    | DONNÉES
    |--------------------------------------------------------------------------
    */

    const items =
        visites?.data ?? [];


    /*
    |--------------------------------------------------------------------------
    | ÉTATS
    |--------------------------------------------------------------------------
    */

    const [activeTab, setActiveTab] =
        useState("demandes");


    const [search, setSearch] =
        useState(
            filters.search ?? ""
        );


    const [status, setStatus] =
        useState(
            filters.status ?? ""
        );


    const [selected, setSelected] =
        useState(selectedVisite);


    useEffect(() => {
        setSelected(selectedVisite);
    }, [selectedVisite]);


    /*
    |--------------------------------------------------------------------------
    | RECHERCHE / FILTRE
    |--------------------------------------------------------------------------
    |
    | La recherche et le filtre concernent
    | uniquement l'onglet "Demandes".
    |
    */

    useEffect(() => {

        if (activeTab !== "demandes") {
            return;
        }


        const timeout =
            setTimeout(() => {

                router.get(
                    "/admin/visites",
                    {
                        search,
                        status,
                    },
                    {
                        preserveState: true,
                        replace: true,
                        preserveScroll: true,
                    }
                );

            }, 400);


        return () =>
            clearTimeout(timeout);

    }, [
        search,
        status,
        activeTab,
    ]);


    /*
    |--------------------------------------------------------------------------
    | METTRE À JOUR
    |--------------------------------------------------------------------------
    */

    const updateRequest = (
        visite,
        values
    ) => {

        router.patch(
            `/admin/visites/${visite.id}`,
            values,
            {
                preserveScroll: true,

                onSuccess: () => {
                    setSelected(null);
                },
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | SUPPRIMER
    |--------------------------------------------------------------------------
    */

    const removeRequest = (
        visite
    ) => {

        if (
            !window.confirm(
                "Voulez-vous vraiment supprimer cette demande de visite ?"
            )
        ) {
            return;
        }


        router.delete(
            `/admin/visites/${visite.id}`,
            {
                preserveScroll: true,

                onSuccess: () => {
                    setSelected(null);
                },
            }
        );
    };


    return (

        <div className="space-y-8">


            {/* ========================================================= */}
            {/* HEADER */}
            {/* ========================================================= */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>

                <p className="text-sm font-semibold text-blue-600">
                    Rendez-vous
                </p>


                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                    Gestion des visites
                </h1>


                <p className="mt-2 text-slate-500">
                    Consultez les demandes,
                    gérez les rendez-vous à venir
                    et retrouvez l'historique
                    des visites.
                </p>

            </div>

                <Link
                    href="/admin/visites/creneaux"
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
                >
                    <CalendarClock size={18} />
                    Gérer les créneaux
                </Link>
            </div>



            {/* ========================================================= */}
            {/* STATISTIQUES */}
            {/* ========================================================= */}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                <Stat
                    label="Total"
                    value={
                        visites?.total ??
                        items.length
                    }
                />


                <Stat
                    label="En attente"
                    value={
                        pendingCount
                    }
                />


                <Stat
                    label="À venir"
                    value={
                        agenda.length
                    }
                />


                <Stat
                    label="Historique"
                    value={
                        historique.length
                    }
                />

            </div>



            {/* ========================================================= */}
            {/* ONGLETS */}
            {/* ========================================================= */}

            <div className="border-b border-slate-200">

                <div className="flex gap-1 overflow-x-auto">


                    {/* DEMANDES */}

                    <TabButton
                        active={
                            activeTab ===
                            "demandes"
                        }
                        onClick={() =>
                            setActiveTab(
                                "demandes"
                            )
                        }
                        icon={ListChecks}
                        label="Demandes"
                        count={
                            visites?.total ??
                            items.length
                        }
                    />


                    {/* AGENDA */}

                    <TabButton
                        active={
                            activeTab ===
                            "agenda"
                        }
                        onClick={() =>
                            setActiveTab(
                                "agenda"
                            )
                        }
                        icon={CalendarDays}
                        label="Agenda"
                        count={
                            agenda.length
                        }
                    />


                    {/* HISTORIQUE */}

                    <TabButton
                        active={
                            activeTab ===
                            "historique"
                        }
                        onClick={() =>
                            setActiveTab(
                                "historique"
                            )
                        }
                        icon={History}
                        label="Historique"
                        count={
                            historique.length
                        }
                    />

                </div>

            </div>



            {/* ========================================================= */}
            {/* ONGLET : DEMANDES */}
            {/* ========================================================= */}

            {activeTab === "demandes" && (

                <div className="space-y-6">


                    {/* FILTRES */}

                    <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row">

                        <div className="relative flex-1">

                            <Search
                                size={18}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />


                            <input
                                type="search"
                                value={search}
                                onChange={(e) =>
                                    setSearch(
                                        e.target.value
                                    )
                                }
                                placeholder="Rechercher un parent, un élève, un téléphone..."
                                className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                            />

                        </div>


                        <select
                            value={status}
                            onChange={(e) =>
                                setStatus(
                                    e.target.value
                                )
                            }
                            className="rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                        >

                            <option value="">
                                Tous les statuts
                            </option>

                            <option value="pending">
                                En attente
                            </option>

                            <option value="confirmed">
                                Confirmée
                            </option>

                            <option value="completed">
                                Effectuée
                            </option>

                            <option value="cancelled">
                                Annulée
                            </option>

                        </select>

                    </div>


                    {/* LISTE */}

                    <VisitsTable
                        items={items}
                        emptyTitle="Aucune demande de visite"
                        emptyText="Les demandes envoyées depuis le site apparaîtront ici."
                        onSelect={
                            setSelected
                        }
                        mode="requests"
                    />


                    {/* PAGINATION */}

                    {visites?.links?.length >
                        3 && (

                            <div className="flex flex-wrap justify-center gap-2">

                                {visites.links.map(
                                    (
                                        link,
                                        index
                                    ) => (

                                        <button
                                            key={
                                                index
                                            }
                                            type="button"
                                            disabled={
                                                !link.url
                                            }
                                            onClick={() => {

                                                if (
                                                    link.url
                                                ) {

                                                    router.visit(
                                                        link.url,
                                                        {
                                                            preserveScroll:
                                                                true,
                                                        }
                                                    );
                                                }
                                            }}
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    link.label,
                                            }}
                                            className={`rounded-lg border px-3 py-2 text-sm ${link.active
                                                    ? "border-blue-600 bg-blue-600 text-white"
                                                    : "border-slate-200 bg-white text-slate-600"
                                                } disabled:opacity-40`}
                                        />

                                    )
                                )}

                            </div>

                        )}

                </div>

            )}



            {/* ========================================================= */}
            {/* ONGLET : AGENDA */}
            {/* ========================================================= */}

            {activeTab === "agenda" && (

                <div className="space-y-5">


                    <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">

                        <div className="flex items-start gap-3">

                            <CalendarDays
                                size={22}
                                className="mt-0.5 shrink-0 text-blue-600"
                            />


                            <div>

                                <h2 className="font-bold text-blue-950">
                                    Rendez-vous à venir
                                </h2>


                                <p className="mt-1 text-sm leading-relaxed text-blue-700">
                                    Seules les visites
                                    confirmées dont la date
                                    et l'heure ne sont pas
                                    encore passées apparaissent
                                    dans cet agenda.
                                </p>

                            </div>

                        </div>

                    </div>


                    <AgendaList
                        items={agenda}
                        onSelect={
                            setSelected
                        }
                    />

                </div>

            )}



            {/* ========================================================= */}
            {/* ONGLET : HISTORIQUE */}
            {/* ========================================================= */}

            {activeTab === "historique" && (

                <div className="space-y-5">


                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                        <div className="flex items-start gap-3">

                            <History
                                size={22}
                                className="mt-0.5 shrink-0 text-slate-500"
                            />


                            <div>

                                <h2 className="font-bold text-slate-900">
                                    Historique des visites
                                </h2>


                                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                                    Les rendez-vous effectués
                                    et les demandes annulées
                                    sont conservés ici.
                                </p>

                            </div>

                        </div>

                    </div>


                    <HistoryTable
                        items={
                            historique
                        }
                        onSelect={
                            setSelected
                        }
                    />

                </div>

            )}



            {/* ========================================================= */}
            {/* MODAL */}
            {/* ========================================================= */}

            {selected && (

                <VisitModal
                    visite={
                        selected
                    }
                    onClose={() =>
                        setSelected(
                            null
                        )
                    }
                    onSave={
                        updateRequest
                    }
                    onDelete={
                        removeRequest
                    }
                />

            )}

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| BOUTON D'ONGLET
|--------------------------------------------------------------------------
*/

function TabButton({
    active,
    onClick,
    icon: Icon,
    label,
    count,
}) {

    return (

        <button
            type="button"
            onClick={onClick}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-5 py-4 text-sm font-semibold transition ${active
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
        >

            <Icon size={18} />

            {label}


            <span
                className={`rounded-full px-2 py-0.5 text-xs ${active
                        ? "bg-blue-100 text-blue-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
            >
                {count}
            </span>

        </button>
    );
}



/*
|--------------------------------------------------------------------------
| TABLE DES DEMANDES
|--------------------------------------------------------------------------
*/

function VisitsTable({
    items,
    emptyTitle,
    emptyText,
    onSelect,
}) {

    if (items.length === 0) {

        return (

            <EmptyState
                title={
                    emptyTitle
                }
                text={
                    emptyText
                }
            />
        );
    }


    return (

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-slate-50">

                        <tr className="text-left text-xs font-bold uppercase tracking-wide text-slate-500">

                            <th className="px-6 py-4">
                                Visiteur
                            </th>

                            <th className="px-6 py-4">
                                Cycle
                            </th>

                            <th className="px-6 py-4">
                                Date souhaitée
                            </th>

                            <th className="px-6 py-4">
                                Rendez-vous
                            </th>

                            <th className="px-6 py-4">
                                Statut
                            </th>

                            <th className="px-6 py-4">
                                Action
                            </th>

                        </tr>

                    </thead>


                    <tbody className="divide-y divide-slate-100">

                        {items.map(
                            (item) => (

                                <tr
                                    key={
                                        item.id
                                    }
                                    className="text-sm text-slate-600 hover:bg-slate-50"
                                >

                                    <td className="px-6 py-4">

                                        <p className="font-bold text-slate-900">
                                            {item.name}
                                        </p>


                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.phone}
                                        </p>

                                    </td>


                                    <td className="px-6 py-4">

                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">

                                            {formatCycle(
                                                item.cycle
                                            )}

                                        </span>

                                    </td>


                                    <td className="px-6 py-4">

                                        <p className="font-semibold text-slate-800">

                                            {formatDate(
                                                item.preferred_date
                                            )}

                                        </p>


                                        {item.preferred_time && (

                                            <p className="mt-1 text-xs text-slate-500">

                                                {formatTime(
                                                    item.preferred_time
                                                )}

                                            </p>

                                        )}

                                    </td>


                                    <td className="px-6 py-4">

                                        {item.confirmed_date ? (

                                            <>

                                                <p className="font-semibold text-green-700">

                                                    {formatDate(
                                                        item.confirmed_date
                                                    )}

                                                </p>


                                                {item.confirmed_time && (

                                                    <p className="mt-1 text-xs text-slate-500">

                                                        {formatTime(
                                                            item.confirmed_time
                                                        )}

                                                    </p>

                                                )}

                                            </>

                                        ) : (

                                            <span className="text-slate-400">
                                                Non confirmé
                                            </span>

                                        )}

                                    </td>


                                    <td className="px-6 py-4">

                                        <StatusBadge
                                            status={
                                                item.status
                                            }
                                        />

                                    </td>


                                    <td className="px-6 py-4">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onSelect(item)
                                            }
                                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                        >
                                            <Eye size={16} />

                                            Consulter
                                        </button>

                                    </td>

                                </tr>
                            )
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| AGENDA
|--------------------------------------------------------------------------
*/

function AgendaList({
    items,
    onSelect,
}) {

    if (items.length === 0) {

        return (

            <EmptyState
                title="Aucun rendez-vous à venir"
                text="Les visites confirmées apparaîtront automatiquement dans l'agenda."
            />
        );
    }


    return (

        <div className="space-y-4">

            {items.map(
                (item) => (

                    <div
                        key={
                            item.id
                        }
                        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                    >

                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">


                            <div className="flex gap-4">


                                {/* DATE */}

                                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-blue-50 text-blue-700">

                                    <span className="text-xl font-bold">

                                        {formatDay(
                                            item.confirmed_date
                                        )}

                                    </span>

                                    <span className="text-[10px] font-bold uppercase">

                                        {formatMonth(
                                            item.confirmed_date
                                        )}

                                    </span>

                                </div>



                                {/* INFORMATIONS */}

                                <div>

                                    <div className="flex flex-wrap items-center gap-2">

                                        <h3 className="font-bold text-slate-900">
                                            {item.name}
                                        </h3>


                                        <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                                            Confirmée
                                        </span>

                                    </div>


                                    <p className="mt-1 text-sm text-slate-500">

                                        {item.student_name
                                            ? `Élève : ${item.student_name}`
                                            : "Élève non renseigné"}

                                    </p>


                                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">

                                        <span className="flex items-center gap-2 font-semibold text-slate-700">

                                            <Clock
                                                size={16}
                                                className="text-blue-500"
                                            />

                                            {formatTime(
                                                item.confirmed_time
                                            )}

                                        </span>


                                        <span className="flex items-center gap-2 text-slate-500">

                                            <GraduationCap
                                                size={16}
                                            />

                                            {formatCycle(
                                                item.cycle
                                            )}

                                        </span>


                                        <span className="flex items-center gap-2 text-slate-500">

                                            <Phone
                                                size={16}
                                            />

                                            {item.phone}

                                        </span>

                                    </div>

                                </div>

                            </div>



                            <button
                                type="button"
                                onClick={() =>
                                    onSelect(
                                        item
                                    )
                                }
                                className="rounded-xl border border-blue-200 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                            >
                                Voir le rendez-vous
                            </button>

                        </div>

                    </div>
                )
            )}

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| HISTORIQUE
|--------------------------------------------------------------------------
*/

function HistoryTable({
    items,
    onSelect,
}) {

    if (items.length === 0) {

        return (

            <EmptyState
                title="Historique vide"
                text="Les visites effectuées ou annulées apparaîtront ici."
            />
        );
    }


    return (

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="overflow-x-auto">

                <table className="min-w-full">

                    <thead className="bg-slate-50">

                        <tr className="text-left text-xs font-bold uppercase tracking-wide text-slate-500">

                            <th className="px-6 py-4">
                                Visiteur
                            </th>

                            <th className="px-6 py-4">
                                Élève
                            </th>

                            <th className="px-6 py-4">
                                Rendez-vous
                            </th>

                            <th className="px-6 py-4">
                                Cycle
                            </th>

                            <th className="px-6 py-4">
                                Statut
                            </th>

                            <th className="px-6 py-4">
                                Action
                            </th>

                        </tr>

                    </thead>


                    <tbody className="divide-y divide-slate-100">

                        {items.map(
                            (item) => (

                                <tr
                                    key={
                                        item.id
                                    }
                                    className="text-sm text-slate-600 hover:bg-slate-50"
                                >

                                    <td className="px-6 py-4">

                                        <p className="font-bold text-slate-900">
                                            {item.name}
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.phone}
                                        </p>

                                    </td>


                                    <td className="px-6 py-4">

                                        {item.student_name ||
                                            "—"}

                                    </td>


                                    <td className="px-6 py-4">

                                        {item.confirmed_date ? (

                                            <>

                                                <p className="font-semibold text-slate-800">

                                                    {formatDate(
                                                        item.confirmed_date
                                                    )}

                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">

                                                    {formatTime(
                                                        item.confirmed_time
                                                    )}

                                                </p>

                                            </>

                                        ) : (

                                            "—"

                                        )}

                                    </td>


                                    <td className="px-6 py-4">

                                        {formatCycle(
                                            item.cycle
                                        )}

                                    </td>


                                    <td className="px-6 py-4">

                                        <StatusBadge
                                            status={
                                                item.status
                                            }
                                        />

                                    </td>


                                    <td className="px-6 py-4">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                onSelect(
                                                    item
                                                )
                                            }
                                            className="font-semibold text-blue-600 hover:text-blue-700"
                                        >
                                            Consulter
                                        </button>

                                    </td>

                                </tr>
                            )
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| ÉTAT VIDE
|--------------------------------------------------------------------------
*/

function EmptyState({
    title,
    text,
}) {

    return (

        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

            <CalendarCheck
                size={40}
                className="mx-auto text-slate-300"
            />


            <h2 className="mt-4 font-bold text-slate-800">
                {title}
            </h2>


            <p className="mt-2 text-sm text-slate-500">
                {text}
            </p>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| MODAL DE VISITE
|--------------------------------------------------------------------------
*/

function VisitModal({
    visite,
    onClose,
    onSave,
    onDelete,
}) {

    const [status, setStatus] =
        useState(
            visite.status
        );


    const [
        confirmedDate,
        setConfirmedDate,
    ] = useState(
        visite.confirmed_date ?? ""
    );


    const [
        confirmedTime,
        setConfirmedTime,
    ] = useState(
        visite.confirmed_time
            ? visite.confirmed_time.slice(
                0,
                5
            )
            : ""
    );


    const [note, setNote] =
        useState(
            visite.admin_note ?? ""
        );


    const save = () => {

        onSave(
            visite,
            {
                status,

                confirmed_date:
                    confirmedDate ||
                    null,

                confirmed_time:
                    confirmedTime ||
                    null,

                admin_note:
                    note ||
                    null,
            }
        );
    };


    return (

        <div
            role="dialog"
            aria-modal="true"
            aria-label="Fenêtre de détails"
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
            onClick={
                onClose
            }
        >

            <div
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                onClick={(e) =>
                    e.stopPropagation()
                }
            >


                {/* HEADER */}

                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white p-5">

                    <div>

                        <p className="text-xs font-semibold uppercase text-blue-600">
                            Demande de visite #
                            {visite.id}
                        </p>


                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            {visite.name}
                        </h2>

                    </div>


                    <button
                        type="button"
                        onClick={
                            onClose
                        }
                        aria-label="Fermer"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={21} />
                    </button>

                </div>



                <div className="space-y-7 p-6">


                    {/* COORDONNÉES */}

                    <InfoSection title="Coordonnées">

                        <Info
                            icon={User}
                            label="Nom"
                            value={
                                visite.name
                            }
                        />


                        <Info
                            icon={Phone}
                            label="Téléphone"
                            value={
                                visite.phone
                            }
                        />


                        <Info
                            icon={Mail}
                            label="E-mail"
                            value={
                                visite.email ||
                                "Non renseigné"
                            }
                        />

                    </InfoSection>



                    {/* SCOLARITÉ */}

                    <InfoSection title="Scolarité">

                        <Info
                            icon={
                                GraduationCap
                            }
                            label="Cycle"
                            value={
                                formatCycle(
                                    visite.cycle
                                )
                            }
                        />


                        <Info
                            icon={User}
                            label="Enfant"
                            value={
                                visite.student_name ||
                                "Non renseigné"
                            }
                        />

                    </InfoSection>



                    {/* CRÉNEAU SOUHAITÉ */}

                    <InfoSection title="Créneau souhaité">

                        <Info
                            icon={
                                CalendarDays
                            }
                            label="Date"
                            value={
                                formatDate(
                                    visite.preferred_date
                                )
                            }
                        />


                        <Info
                            icon={Clock}
                            label="Heure"
                            value={
                                visite.preferred_time
                                    ? formatTime(
                                        visite.preferred_time
                                    )
                                    : "Non renseignée"
                            }
                        />

                    </InfoSection>



                    {/* MESSAGE */}

                    {visite.message && (

                        <div>

                            <h3 className="mb-3 font-bold text-slate-900">
                                Message
                            </h3>


                            <div className="flex gap-3 rounded-xl bg-slate-50 p-4">

                                <MessageSquare
                                    size={18}
                                    className="mt-0.5 shrink-0 text-blue-500"
                                />


                                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">

                                    {
                                        visite.message
                                    }

                                </p>

                            </div>

                        </div>

                    )}



                    {/* TRAITEMENT */}

                    <div className="border-t border-slate-200 pt-6">

                        <h3 className="mb-5 font-bold text-slate-900">
                            Traitement de la demande
                        </h3>


                        <label className="block">

                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                Statut
                            </span>


                            <select
                                value={
                                    status
                                }
                                onChange={(e) =>
                                    setStatus(
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                            >

                                <option value="pending">
                                    En attente
                                </option>

                                <option value="confirmed">
                                    Confirmée
                                </option>

                                <option value="completed">
                                    Effectuée
                                </option>

                                <option value="cancelled">
                                    Annulée
                                </option>

                            </select>

                        </label>



                        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <label>

                                <span className="mb-2 block text-sm font-semibold text-slate-700">
                                    Date confirmée
                                </span>


                                <input
                                    type="date"
                                    value={
                                        confirmedDate
                                    }
                                    onChange={(e) =>
                                        setConfirmedDate(
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                                />

                            </label>


                            <label>

                                <span className="mb-2 block text-sm font-semibold text-slate-700">
                                    Heure confirmée
                                </span>


                                <input
                                    type="time"
                                    value={
                                        confirmedTime
                                    }
                                    onChange={(e) =>
                                        setConfirmedTime(
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                                />

                            </label>

                        </div>



                        <label className="mt-5 block">

                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                Note interne
                            </span>


                            <textarea
                                rows={4}
                                value={
                                    note
                                }
                                onChange={(e) =>
                                    setNote(
                                        e.target.value
                                    )
                                }
                                placeholder="Informations réservées à l'administration..."
                                className="w-full resize-none rounded-xl border-2 border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
                            />

                        </label>

                    </div>



                    {/* ACTIONS */}

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

                        <button
                            type="button"
                            onClick={() =>
                                onDelete(
                                    visite
                                )
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-600 hover:bg-red-50"
                        >

                            <Trash2
                                size={17}
                            />

                            Supprimer

                        </button>


                        <button
                            type="button"
                            onClick={
                                save
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                        >

                            <Check
                                size={18}
                            />

                            Enregistrer

                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| STATISTIQUE
|--------------------------------------------------------------------------
*/

function Stat({
    label,
    value,
}) {

    return (

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-slate-500">
                        {label}
                    </p>


                    <p className="mt-1 text-2xl font-bold text-slate-900">
                        {value}
                    </p>

                </div>


                <div className="rounded-xl bg-blue-50 p-3">

                    <CalendarCheck
                        size={20}
                        className="text-blue-600"
                    />

                </div>

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| BADGE DE STATUT
|--------------------------------------------------------------------------
*/

function StatusBadge({
    status,
}) {

    const styles = {

        pending:
            "bg-amber-50 text-amber-700",

        confirmed:
            "bg-blue-50 text-blue-700",

        completed:
            "bg-green-50 text-green-700",

        cancelled:
            "bg-red-50 text-red-700",
    };


    const labels = {

        pending:
            "En attente",

        confirmed:
            "Confirmée",

        completed:
            "Effectuée",

        cancelled:
            "Annulée",
    };


    return (

        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${styles[status] ??
                "bg-slate-100 text-slate-600"
                }`}
        >

            {labels[status] ??
                status}

        </span>
    );
}



/*
|--------------------------------------------------------------------------
| SECTION D'INFORMATIONS
|--------------------------------------------------------------------------
*/

function InfoSection({
    title,
    children,
}) {

    return (

        <div>

            <h3 className="mb-4 font-bold text-slate-900">
                {title}
            </h3>


            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                {children}

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| INFORMATION
|--------------------------------------------------------------------------
*/

function Info({
    icon: Icon,
    label,
    value,
}) {

    return (

        <div className="flex gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50">

                <Icon
                    size={17}
                    className="text-blue-600"
                />

            </div>


            <div>

                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    {label}
                </p>


                <p className="mt-1 text-sm font-semibold text-slate-800">
                    {value}
                </p>

            </div>

        </div>
    );
}



/*
|--------------------------------------------------------------------------
| FORMATAGE DU CYCLE
|--------------------------------------------------------------------------
*/

function formatCycle(
    cycle
) {

    const labels = {

        maternelle:
            "Maternelle",

        primaire:
            "Primaire",

        college:
            "Collège",
    };


    return (
        labels[cycle] ??
        cycle ??
        "—"
    );
}



/*
|--------------------------------------------------------------------------
| FORMATAGE DE LA DATE
|--------------------------------------------------------------------------
*/

function formatDate(
    date
) {

    if (!date) {
        return "—";
    }


    return new Date(
        `${String(date).slice(0, 10)}T00:00:00`
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );
}



/*
|--------------------------------------------------------------------------
| JOUR
|--------------------------------------------------------------------------
*/

function formatDay(
    date
) {

    if (!date) {
        return "";
    }


    return new Date(
        `${String(date).slice(0, 10)}T00:00:00`
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "2-digit",
        }
    );
}



/*
|--------------------------------------------------------------------------
| MOIS
|--------------------------------------------------------------------------
*/

function formatMonth(
    date
) {

    if (!date) {
        return "";
    }


    return new Date(
        `${String(date).slice(0, 10)}T00:00:00`
    )
        .toLocaleDateString(
            "fr-FR",
            {
                month:
                    "short",
            }
        )
        .replace(
            ".",
            ""
        );
}



/*
|--------------------------------------------------------------------------
| FORMATAGE DE L'HEURE
|--------------------------------------------------------------------------
*/

function formatTime(
    time
) {

    if (!time) {
        return "";
    }


    return time.slice(
        0,
        5
    );
}