import {
    Baby,
    CalendarDays,
    Check,
    ClipboardList,
    GraduationCap,
    Mail,
    MessageSquare,
    Phone,
    Search,
    Trash2,
    User,
    Users,
    X,
} from "lucide-react";

import {
    router,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";


export default function Index({
    preinscriptions,
    filters = {},
    selectedPreinscription = null,
    stats = {},
}) {
    const items =
        preinscriptions?.data ??
        [];


    /*
    |--------------------------------------------------------------------------
    | RECHERCHE
    |--------------------------------------------------------------------------
    */

    const [
        search,
        setSearch,
    ] = useState(
        filters.search ?? ""
    );


    /*
    |--------------------------------------------------------------------------
    | FILTRE STATUT
    |--------------------------------------------------------------------------
    */

    const [
        status,
        setStatus,
    ] = useState(
        filters.status ?? ""
    );


    /*
    |--------------------------------------------------------------------------
    | PRÉINSCRIPTION SÉLECTIONNÉE
    |--------------------------------------------------------------------------
    */

    const [
        selected,
        setSelected,
    ] = useState(
        selectedPreinscription
    );


    /*
    |--------------------------------------------------------------------------
    | OUVERTURE DIRECTE DEPUIS UNE URL / NOTIFICATION
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (
            selectedPreinscription
        ) {
            setSelected(
                selectedPreinscription
            );
        }
    }, [
        selectedPreinscription,
    ]);


    /*
    |--------------------------------------------------------------------------
    | RECHERCHE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        const timeout =
            setTimeout(() => {

                router.get(
                    "/admin/preinscriptions",
                    {
                        search,
                        status,
                    },
                    {
                        preserveState:
                            true,

                        replace:
                            true,

                        preserveScroll:
                            true,
                    }
                );

            }, 400);


        return () =>
            clearTimeout(
                timeout
            );

    }, [
        search,
        status,
    ]);


    /*
    |--------------------------------------------------------------------------
    | METTRE À JOUR
    |--------------------------------------------------------------------------
    */

    const updateRequest = (
        item,
        newStatus,
        adminNote
    ) => {
        router.patch(
            `/admin/preinscriptions/${item.id}/status`,
            {
                status:
                    newStatus,

                admin_note:
                    adminNote,
            },
            {
                preserveScroll:
                    true,

                onSuccess: () => {
                    setSelected(
                        null
                    );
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
        item
    ) => {
        if (
            !window.confirm(
                "Voulez-vous vraiment supprimer cette demande ?"
            )
        ) {
            return;
        }


        router.delete(
            `/admin/preinscriptions/${item.id}`,
            {
                preserveScroll:
                    true,

                onSuccess:
                    () => {
                        setSelected(
                            null
                        );
                    },
            }
        );
    };


    return (
        <div className="space-y-8">

            {/* =====================================================
                HEADER
            ====================================================== */}

            <div>

                <p className="text-sm font-semibold text-blue-600">
                    Admissions
                </p>

                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                    Préinscriptions
                </h1>

                <p className="mt-2 text-slate-500">
                    Consultez et traitez les
                    demandes reçues depuis le
                    formulaire de préinscription.
                </p>

            </div>


            {/* =====================================================
                STATISTIQUES
            ====================================================== */}

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                <Stat
                    label="Total"
                    value={
                        stats.total ??
                        preinscriptions?.total ??
                        items.length
                    }
                    icon={
                        ClipboardList
                    }
                />

                <Stat
                    label="En attente"
                    value={
                        stats.pending ?? 0
                    }
                />

                <Stat
                    label="Contactées"
                    value={
                        stats.contacted ?? 0
                    }
                />

                <Stat
                    label="Acceptées"
                    value={
                        stats.accepted ?? 0
                    }
                />

            </div>


            {/* =====================================================
                FILTRES
            ====================================================== */}

            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:flex-row">

                <div className="relative flex-1">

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
                            e
                        ) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Rechercher un élève, parent, téléphone..."
                        className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none focus:border-blue-500"
                    />

                </div>


                <select
                    value={
                        status
                    }
                    onChange={(
                        e
                    ) =>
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

                    <option value="contacted">
                        Contactée
                    </option>

                    <option value="accepted">
                        Acceptée
                    </option>

                    <option value="rejected">
                        Refusée
                    </option>

                </select>

            </div>


            {/* =====================================================
                LISTE
            ====================================================== */}

            {items.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

                    <ClipboardList
                        size={40}
                        className="mx-auto text-slate-300"
                    />

                    <h2 className="mt-4 font-bold text-slate-800">
                        Aucune préinscription
                    </h2>

                    <p className="mt-2 text-sm text-slate-500">
                        Les demandes envoyées depuis
                        le site apparaîtront ici.
                    </p>

                </div>

            ) : (

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="overflow-x-auto">

                        <table className="min-w-full">

                            <thead className="bg-slate-50">

                                <tr className="text-left text-xs font-bold uppercase tracking-wide text-slate-500">

                                    <th className="px-6 py-4">
                                        Élève
                                    </th>

                                    <th className="px-6 py-4">
                                        Cycle
                                    </th>

                                    <th className="px-6 py-4">
                                        Responsable
                                    </th>

                                    <th className="px-6 py-4">
                                        Date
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
                                            className="text-sm text-slate-600 transition hover:bg-slate-50"
                                        >

                                            {/* Élève */}
                                            <td className="px-6 py-4">

                                                <p className="font-bold text-slate-900">
                                                    {
                                                        item.student_name
                                                    }
                                                </p>

                                                {item.class_level && (
                                                    <p className="mt-1 text-xs text-slate-500">
                                                        Classe :{" "}
                                                        {
                                                            item.class_level
                                                        }
                                                    </p>
                                                )}

                                            </td>


                                            {/* Cycle */}
                                            <td className="px-6 py-4">

                                                <CycleBadge
                                                    cycle={
                                                        item.cycle
                                                    }
                                                />

                                            </td>


                                            {/* Responsable */}
                                            <td className="px-6 py-4">

                                                <p className="font-semibold text-slate-800">
                                                    {
                                                        item.parent_name
                                                    }
                                                </p>

                                                <p className="mt-1 text-xs text-slate-500">
                                                    {
                                                        item.phone
                                                    }
                                                </p>

                                            </td>


                                            {/* Date */}
                                            <td className="px-6 py-4">
                                                {
                                                    formatDateTime(
                                                        item.created_at
                                                    )
                                                }
                                            </td>


                                            {/* Statut */}
                                            <td className="px-6 py-4">

                                                <StatusBadge
                                                    status={
                                                        item.status
                                                    }
                                                />

                                            </td>


                                            {/* Action */}
                                            <td className="px-6 py-4">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelected(
                                                            item
                                                        )
                                                    }
                                                    className="font-semibold text-blue-600 transition hover:text-blue-800"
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

            )}


            {/* =====================================================
                PAGINATION
            ====================================================== */}

            {preinscriptions
                ?.links
                ?.length >
                3 && (

                <div className="flex flex-wrap justify-center gap-2">

                    {preinscriptions.links.map(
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
                                className={`rounded-lg border px-3 py-2 text-sm transition ${
                                    link.active
                                        ? "border-blue-600 bg-blue-600 text-white"
                                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                                } disabled:opacity-40`}
                            />

                        )
                    )}

                </div>

            )}


            {/* =====================================================
                MODAL
            ====================================================== */}

            {selected && (

                <RequestModal
                    request={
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
| MODAL
|--------------------------------------------------------------------------
*/

function RequestModal({
    request,
    onClose,
    onSave,
    onDelete,
}) {
    const [
        status,
        setStatus,
    ] = useState(
        request.status
    );


    const [
        note,
        setNote,
    ] = useState(
        request.admin_note ??
        ""
    );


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
                onClick={(
                    e
                ) =>
                    e.stopPropagation()
                }
            >

                {/* Header modal */}
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white p-5">

                    <div>

                        <p className="text-xs font-semibold uppercase text-blue-600">
                            Préinscription{" "}
                            #
                            {
                                request.id
                            }
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-slate-900">
                            {
                                request.student_name
                            }
                        </h2>

                    </div>


                    <button
                        type="button"
                        onClick={
                            onClose
                        }
                        aria-label="Fermer"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                    >
                        <X
                            size={21}
                        />
                    </button>

                </div>


                <div className="space-y-6 p-6">

                    {/* =================================================
                        ÉLÈVE
                    ================================================== */}

                    <InfoSection
                        title="Élève"
                    >

                        <Info
                            icon={User}
                            label="Nom"
                            value={
                                request.student_name
                            }
                        />

                        <Info
                            icon={
                                CalendarDays
                            }
                            label="Date de naissance"
                            value={
                                formatDate(
                                    request.birth_date
                                ) ||
                                "Non renseignée"
                            }
                        />

                        <Info
                            icon={
                                GraduationCap
                            }
                            label="Cycle"
                            value={
                                formatCycle(
                                    request.cycle
                                )
                            }
                        />

                        <Info
                            icon={
                                Baby
                            }
                            label="Classe souhaitée"
                            value={
                                request.class_level ||
                                "Non renseignée"
                            }
                        />

                    </InfoSection>


                    {/* =================================================
                        RESPONSABLE
                    ================================================== */}

                    <InfoSection
                        title="Responsable"
                    >

                        <Info
                            icon={Users}
                            label="Nom"
                            value={
                                request.parent_name
                            }
                        />

                        <Info
                            icon={Phone}
                            label="Téléphone"
                            value={
                                request.phone
                            }
                        />

                        <Info
                            icon={Mail}
                            label="E-mail"
                            value={
                                request.email ||
                                "Non renseigné"
                            }
                        />

                    </InfoSection>


                    {/* =================================================
                        DATE DE LA DEMANDE
                    ================================================== */}

                    <InfoSection
                        title="Demande"
                    >

                        <Info
                            icon={
                                CalendarDays
                            }
                            label="Date de réception"
                            value={
                                formatDateTimeFull(
                                    request.created_at
                                )
                            }
                        />

                    </InfoSection>


                    {/* =================================================
                        MESSAGE
                    ================================================== */}

                    {request.message && (

                        <InfoSection
                            title="Message"
                        >

                            <div className="col-span-full flex gap-3 rounded-xl bg-slate-50 p-4">

                                <MessageSquare
                                    size={18}
                                    className="mt-0.5 shrink-0 text-blue-500"
                                />

                                <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                                    {
                                        request.message
                                    }
                                </p>

                            </div>

                        </InfoSection>

                    )}


                    {/* =================================================
                        TRAITEMENT ADMINISTRATIF
                    ================================================== */}

                    <div className="border-t border-slate-200 pt-6">

                        <h3 className="mb-4 font-bold text-slate-900">
                            Traitement administratif
                        </h3>


                        <label className="block">

                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                Statut
                            </span>

                            <select
                                value={
                                    status
                                }
                                onChange={(
                                    e
                                ) =>
                                    setStatus(
                                        e.target.value
                                    )
                                }
                                className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-blue-500"
                            >

                                <option value="pending">
                                    En attente
                                </option>

                                <option value="contacted">
                                    Contactée
                                </option>

                                <option value="accepted">
                                    Acceptée
                                </option>

                                <option value="rejected">
                                    Refusée
                                </option>

                            </select>

                        </label>


                        <label className="mt-5 block">

                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                Note interne
                            </span>

                            <textarea
                                rows={4}
                                value={
                                    note
                                }
                                onChange={(
                                    e
                                ) =>
                                    setNote(
                                        e.target.value
                                    )
                                }
                                placeholder="Note réservée à l'administration..."
                                className="w-full resize-none rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
                            />

                        </label>

                    </div>


                    {/* =================================================
                        ACTIONS
                    ================================================== */}

                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

                        <button
                            type="button"
                            onClick={() =>
                                onDelete(
                                    request
                                )
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 font-semibold text-red-600 transition hover:bg-red-50"
                        >
                            <Trash2
                                size={17}
                            />

                            Supprimer
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                onSave(
                                    request,
                                    status,
                                    note
                                )
                            }
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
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
    icon: Icon =
        ClipboardList,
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

                    <Icon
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
| BADGE STATUT
|--------------------------------------------------------------------------
*/

function StatusBadge({
    status,
}) {
    const styles = {
        pending:
            "bg-amber-50 text-amber-700",

        contacted:
            "bg-blue-50 text-blue-700",

        accepted:
            "bg-green-50 text-green-700",

        rejected:
            "bg-red-50 text-red-700",
    };


    const labels = {
        pending:
            "En attente",

        contacted:
            "Contactée",

        accepted:
            "Acceptée",

        rejected:
            "Refusée",
    };


    return (
        <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                styles[status] ??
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
| BADGE CYCLE
|--------------------------------------------------------------------------
*/

function CycleBadge({
    cycle,
}) {
    return (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">

            {
                formatCycle(
                    cycle
                )
            }

        </span>
    );
}


/*
|--------------------------------------------------------------------------
| SECTION INFORMATION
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
| FORMAT DU CYCLE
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

    return labels[cycle] ??
        cycle ??
        "—";
}


/*
|--------------------------------------------------------------------------
| DATE SIMPLE
|--------------------------------------------------------------------------
*/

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


/*
|--------------------------------------------------------------------------
| DATE DU TABLEAU
|--------------------------------------------------------------------------
*/

function formatDateTime(
    value
) {
    if (!value) {
        return "—";
    }

    return new Date(
        value.replace(
            " ",
            "T"
        )
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );
}


/*
|--------------------------------------------------------------------------
| DATE COMPLÈTE DU MODAL
|--------------------------------------------------------------------------
*/

function formatDateTimeFull(
    value
) {
    if (!value) {
        return "—";
    }

    return new Date(
        value.replace(
            " ",
            "T"
        )
    ).toLocaleString(
        "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }
    );
}