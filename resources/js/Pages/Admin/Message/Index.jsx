import {
    Eye,
    Mail,
    MailOpen,
    MessageSquare,
    Reply,
    Search,
    Trash2,
    X,
} from "lucide-react";

import {
    router,
    useForm,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";

import Pagination from "../../../Components/Pagination";
export default function Index({
    messages,
    selectedMessage = null,
    filters = {},
    stats = {},
}) {

    const [search, setSearch] =
        useState(filters.search ?? "");

    const [status, setStatus] =
        useState(filters.status ?? "");

    const [selected, setSelected] =
        useState(selectedMessage);

    /*
    |--------------------------------------------------------------------------
    | RECHERCHE
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        const timer = setTimeout(() => {

            router.get(
                "/admin/messages",
                {
                    search,
                    status,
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

    }, [search, status]);

    /*
    |--------------------------------------------------------------------------
    | OUVERTURE DIRECTE VIA NOTIFICATION
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        if (!selectedMessage) {
            return;
        }

        setSelected(selectedMessage);

        if (selectedMessage.status === "new") {
            router.patch(
                `/admin/messages/${selectedMessage.id}/read`,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                }
            );
        }
    }, [selectedMessage]);

    /*
    |--------------------------------------------------------------------------
    | OUVRIR UN MESSAGE
    |--------------------------------------------------------------------------
    */

    const openMessage = (message) => {

        setSelected(message);

        if (message.status === "new") {

            router.patch(
                `/admin/messages/${message.id}/read`,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                }
            );
        }
    };

    /*
    |--------------------------------------------------------------------------
    | SUPPRESSION
    |--------------------------------------------------------------------------
    */

    const deleteMessage = (message) => {

        if (
            !confirm(
                "Voulez-vous vraiment supprimer ce message ?"
            )
        ) {
            return;
        }

        router.delete(
            `/admin/messages/${message.id}`,
            {
                preserveScroll: true,

                onSuccess: () => {

                    if (
                        selected?.id ===
                        message.id
                    ) {
                        setSelected(null);
                    }
                },
            }
        );
    };

    return (
        <div className="space-y-8">

            {/* TITRE */}

            <div>

                <h1 className="text-3xl font-bold text-slate-900">
                    Messages
                </h1>

                <p className="mt-2 text-slate-600">
                    Consultez et répondez aux
                    messages envoyés depuis le site.
                </p>

            </div>

            {/* STATISTIQUES */}

            <div className="grid gap-4 md:grid-cols-3">

                <StatCard
                    title="Total"
                    value={stats.total ?? 0}
                    icon={MessageSquare}
                />

                <StatCard
                    title="Nouveaux"
                    value={stats.new ?? 0}
                    icon={Mail}
                />

                <StatCard
                    title="Répondus"
                    value={stats.replied ?? 0}
                    icon={MailOpen}
                />

            </div>

            {/* FILTRES */}

            <div
                className="
                    flex
                    flex-col
                    gap-4
                    rounded-2xl
                    bg-white
                    p-5
                    shadow-sm
                    md:flex-row
                "
            >

                <div className="relative flex-1">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-3
                            top-1/2
                            -translate-y-1/2
                            text-slate-400
                        "
                    />

                    <input
                        type="text"
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                        placeholder="Rechercher un message..."
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-200
                            py-2.5
                            pl-10
                            pr-4
                            outline-none
                            transition
                            focus:border-blue-500
                            focus:ring-2
                            focus:ring-blue-100
                        "
                    />

                </div>

                <select
                    value={status}
                    onChange={(e) =>
                        setStatus(
                            e.target.value
                        )
                    }
                    className="
                        rounded-xl
                        border
                        border-slate-200
                        px-4
                        py-2.5
                        outline-none
                        focus:border-blue-500
                    "
                >
                    <option value="">
                        Tous les statuts
                    </option>

                    <option value="new">
                        Nouveau
                    </option>

                    <option value="read">
                        Lu
                    </option>

                    <option value="replied">
                        Répondu
                    </option>

                </select>

            </div>

            {/* TABLEAU */}

            <div
                className="
                    overflow-hidden
                    rounded-2xl
                    bg-white
                    shadow-sm
                "
            >

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-slate-50">

                            <tr>

                                <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                                    Expéditeur
                                </th>

                                <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                                    Sujet
                                </th>

                                <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                                    Statut
                                </th>

                                <th className="px-5 py-4 text-left text-sm font-semibold text-slate-600">
                                    Date
                                </th>

                                <th className="px-5 py-4 text-right text-sm font-semibold text-slate-600">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody className="divide-y">

                            {messages.data.map(
                                (message) => (

                                    <tr
                                        key={message.id}
                                        className="
                                            transition
                                            hover:bg-slate-50
                                        "
                                    >

                                        <td className="px-5 py-4">

                                            <p className="font-semibold text-slate-900">
                                                {message.name}
                                            </p>

                                            <p className="text-sm text-slate-500">
                                                {message.email}
                                            </p>

                                        </td>

                                        <td className="px-5 py-4 text-slate-700">

                                            {message.subject ||
                                                "Sans sujet"}

                                        </td>

                                        <td className="px-5 py-4">

                                            <StatusBadge
                                                status={
                                                    message.status
                                                }
                                            />

                                        </td>

                                        <td className="px-5 py-4 text-sm text-slate-500">

                                            {message.created_at}

                                        </td>

                                        <td className="px-5 py-4">

                                            <div className="flex justify-end gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openMessage(
                                                            message
                                                        )
                                                    }
                                                    className="
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        rounded-lg
                                                        bg-blue-600
                                                        px-3
                                                        py-2
                                                        text-sm
                                                        font-semibold
                                                        text-white
                                                        transition
                                                        hover:bg-blue-700
                                                    "
                                                >
                                                    <Eye size={16} />

                                                    Consulter
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label="Supprimer le message"
                                                    onClick={() =>
                                                        deleteMessage(
                                                            message
                                                        )
                                                    }
                                                    className="
                                                        rounded-lg
                                                        border
                                                        border-red-200
                                                        p-2
                                                        text-red-600
                                                        transition
                                                        hover:bg-red-50
                                                    "
                                                >
                                                    <Trash2
                                                        size={17}
                                                    />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )}

                            {messages.data.length === 0 && (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="
                                            px-6
                                            py-12
                                            text-center
                                            text-slate-500
                                        "
                                    >
                                        Aucun message trouvé.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                <div className="border-t p-4">
                    <Pagination links={messages.links} />
                </div>

            </div>

            {/* MODAL */}

            {selected && (
                <MessageModal
                    message={selected}
                    onClose={() => {

                        setSelected(null);

                        const params =
                            new URLSearchParams(
                                window.location.search
                            );

                        if (
                            params.has(
                                "message"
                            )
                        ) {
                            router.visit(
                                "/admin/messages",
                                {
                                    preserveScroll: true,
                                    replace: true,
                                }
                            );
                        }
                    }}
                />
            )}

        </div>
    );
}

/*
|--------------------------------------------------------------------------
| CARTE STATISTIQUE
|--------------------------------------------------------------------------
*/

function StatCard({
    title,
    value,
    icon: Icon,
}) {
    return (
        <div
            className="
                flex
                items-center
                justify-between
                rounded-2xl
                bg-white
                p-6
                shadow-sm
            "
        >

            <div>

                <p className="text-sm text-slate-500">
                    {title}
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                    {value}
                </p>

            </div>

            <div
                className="
                    rounded-xl
                    bg-blue-50
                    p-3
                    text-blue-600
                "
            >
                <Icon size={24} />
            </div>

        </div>
    );
}

/*
|--------------------------------------------------------------------------
| BADGE STATUT
|--------------------------------------------------------------------------
*/

function StatusBadge({ status }) {

    const styles = {

        new: {
            label: "Nouveau",
            className:
                "bg-blue-100 text-blue-700",
        },

        read: {
            label: "Lu",
            className:
                "bg-amber-100 text-amber-700",
        },

        replied: {
            label: "Répondu",
            className:
                "bg-green-100 text-green-700",
        },
    };

    const current =
        styles[status] ??
        styles.new;

    return (
        <span
            className={`
                inline-flex
                rounded-full
                px-3
                py-1
                text-xs
                font-semibold
                ${current.className}
            `}
        >
            {current.label}
        </span>
    );
}

/*
|--------------------------------------------------------------------------
| MODAL MESSAGE
|--------------------------------------------------------------------------
*/

function MessageModal({
    message,
    onClose,
}) {

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        reply: "",
    });

    useEffect(() => {

        reset();

    }, [message.id]);

    const submitReply = (e) => {

        e.preventDefault();

        post(
            `/admin/messages/${message.id}/reply`,
            {
                preserveScroll: true,

                onSuccess: () => {
                    reset();
                },
            }
        );
    };

    return (
        <div
            className="
                fixed
                inset-0
                z-100
                flex
                items-center
                justify-center
                bg-black/50
                p-4
            "
        >

            <div
                className="
                    max-h-[90vh]
                    w-full
                    max-w-2xl
                    overflow-y-auto
                    rounded-2xl
                    bg-white
                    shadow-xl
                "
            >

                {/* HEADER */}

                <div
                    className="
                        flex
                        items-center
                        justify-between
                        border-b
                        p-6
                    "
                >

                    <div>

                        <h2 className="text-xl font-bold text-slate-900">
                            Message #{message.id}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {message.created_at}
                        </p>

                    </div>

                    <button
                        type="button"
                        aria-label="Fermer"
                        onClick={onClose}
                        className="
                            rounded-lg
                            p-2
                            text-slate-500
                            hover:bg-slate-100
                        "
                    >
                        <X size={22} />
                    </button>

                </div>

                <div className="space-y-6 p-6">

                    {/* INFORMATIONS */}

                    <div
                        className="
                            grid
                            gap-4
                            rounded-xl
                            bg-slate-50
                            p-5
                            sm:grid-cols-2
                        "
                    >

                        <Info
                            label="Nom"
                            value={message.name}
                        />

                        <Info
                            label="Email"
                            value={message.email}
                        />

                        <Info
                            label="Téléphone"
                            value={
                                message.phone ||
                                "Non renseigné"
                            }
                        />

                        <Info
                            label="Sujet"
                            value={
                                message.subject ||
                                "Sans sujet"
                            }
                        />

                    </div>

                    {/* MESSAGE */}

                    <div>

                        <h3 className="mb-3 font-semibold text-slate-900">
                            Message
                        </h3>

                        <div
                            className="
                                whitespace-pre-wrap
                                rounded-xl
                                border
                                border-slate-200
                                p-5
                                leading-relaxed
                                text-slate-700
                            "
                        >
                            {message.message}
                        </div>

                    </div>

                    {/* RÉPONSE EXISTANTE */}

                    {message.admin_reply && (

                        <div>

                            <h3 className="mb-3 font-semibold text-slate-900">
                                Réponse envoyée
                            </h3>

                            <div
                                className="
                                    whitespace-pre-wrap
                                    rounded-xl
                                    border
                                    border-green-200
                                    bg-green-50
                                    p-5
                                    text-slate-700
                                "
                            >
                                {
                                    message.admin_reply
                                }

                                {message.replied_at && (

                                    <p className="mt-4 text-xs text-green-700">
                                        Envoyée le{" "}
                                        {
                                            message.replied_at
                                        }
                                    </p>

                                )}

                            </div>

                        </div>

                    )}

                    {/* FORMULAIRE RÉPONSE */}

                    <form
                        onSubmit={submitReply}
                        className="space-y-4"
                    >

                        <div>

                            <label className="mb-2 block font-semibold text-slate-900">
                                {message.admin_reply
                                    ? "Envoyer une nouvelle réponse"
                                    : "Répondre au parent"}
                            </label>

                            <textarea
                                rows="6"
                                value={data.reply}
                                onChange={(e) =>
                                    setData(
                                        "reply",
                                        e.target.value
                                    )
                                }
                                placeholder="Écrivez votre réponse ici..."
                                className="
                                    w-full
                                    resize-none
                                    rounded-xl
                                    border
                                    border-slate-200
                                    p-4
                                    outline-none
                                    transition
                                    focus:border-blue-500
                                    focus:ring-2
                                    focus:ring-blue-100
                                "
                            />

                            {errors.reply && (

                                <p className="mt-2 text-sm text-red-600">
                                    {errors.reply}
                                </p>

                            )}

                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-blue-600
                                px-5
                                py-3
                                font-semibold
                                text-white
                                transition
                                hover:bg-blue-700
                                disabled:cursor-not-allowed
                                disabled:opacity-60
                            "
                        >
                            <Reply size={18} />

                            {processing
                                ? "Envoi..."
                                : "Envoyer la réponse"}
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

function Info({
    label,
    value,
}) {
    return (
        <div>

            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {label}
            </p>

            <p className="mt-1 font-medium text-slate-700">
                {value}
            </p>

        </div>
    );
}