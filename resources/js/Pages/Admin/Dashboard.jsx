import {
    ArrowRight,
    CalendarCheck,
    CalendarDays,
    ClipboardList,
    Clock,
    Images,
    Newspaper,
} from "lucide-react";

import {
    Link,
} from "@inertiajs/react";


export default function Dashboard({
    stats = {},
    latestPreinscriptions = [],
    latestVisites = [],
}) {
    const cards = [
        {
            title: "Actualités",
            value: stats.actualites ?? 0,
            subtitle: `${stats.actualites_publiees ?? 0} publiée(s)`,
            icon: Newspaper,
            href: "/admin/actualites",
        },

        {
            title: "Événements",
            value: stats.evenements ?? 0,
            subtitle: `${stats.evenements_a_venir ?? 0} à venir`,
            icon: CalendarDays,
            href: "/admin/evenements",
        },

        {
            title: "Galerie",
            value: stats.medias ?? 0,
            subtitle: "Photos générales",
            icon: Images,
            href: "/admin/galerie",
        },

        {
            title: "Préinscriptions",
            value: stats.preinscriptions ?? 0,
            subtitle: `${stats.preinscriptions_pending ?? 0} en attente`,
            icon: ClipboardList,
            href: "/admin/preinscriptions",
        },

        {
            title: "Visites",
            value: stats.visites ?? 0,
            subtitle: `${stats.visites_pending ?? 0} en attente`,
            icon: CalendarCheck,
            href: "/admin/visites",
        },
    ];


    return (
        <div className="space-y-10">

            {/* HEADER */}

            <div>

                <p className="text-sm font-semibold text-blue-600">
                    Administration
                </p>

                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                    Tableau de bord
                </h1>

                <p className="mt-2 max-w-2xl text-slate-500">
                    Vue d'ensemble des contenus du site,
                    des admissions et des rendez-vous.
                </p>

            </div>


            {/* STATISTIQUES */}

            <section>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">

                    {cards.map((card) => {

                        const Icon = card.icon;

                        return (

                            <Link
                                key={card.title}
                                href={card.href}
                                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                            >

                                <div className="flex items-start justify-between">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">

                                        <Icon
                                            size={21}
                                            className="text-blue-600"
                                        />

                                    </div>


                                    <ArrowRight
                                        size={18}
                                        className="text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
                                    />

                                </div>


                                <p className="mt-5 text-sm font-semibold text-slate-500">
                                    {card.title}
                                </p>


                                <p className="mt-1 text-3xl font-bold text-slate-900">
                                    {card.value}
                                </p>


                                <p className="mt-2 text-xs text-slate-500">
                                    {card.subtitle}
                                </p>

                            </Link>

                        );
                    })}

                </div>

            </section>


            {/* DEMANDES RÉCENTES */}

            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* PRÉINSCRIPTIONS */}

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-slate-100 p-6">

                        <div>

                            <h2 className="font-bold text-slate-900">
                                Dernières préinscriptions
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Demandes récemment reçues
                            </p>

                        </div>


                        <Link
                            href="/admin/preinscriptions"
                            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Voir tout
                        </Link>

                    </div>


                    {latestPreinscriptions.length === 0 ? (

                        <EmptyState
                            icon={ClipboardList}
                            text="Aucune préinscription reçue."
                        />

                    ) : (

                        <div className="divide-y divide-slate-100">

                            {latestPreinscriptions.map(
                                (item) => (

                                    <Link
                                        key={item.id}
                                        href={`/admin/preinscriptions?open=${item.id}`}
                                        className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50"
                                    >

                                        <div>

                                            <p className="font-semibold text-slate-900">
                                                {item.student_name}
                                            </p>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Responsable : {item.parent_name}
                                            </p>

                                        </div>


                                        <div className="text-right">

                                            <CycleBadge
                                                cycle={item.cycle}
                                            />

                                            <div className="mt-2">
                                                <PreinscriptionStatus
                                                    status={item.status}
                                                />
                                            </div>

                                        </div>

                                    </Link>

                                )
                            )}

                        </div>

                    )}

                </div>


                {/* VISITES */}

                <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-slate-100 p-6">

                        <div>

                            <h2 className="font-bold text-slate-900">
                                Dernières demandes de visite
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Rendez-vous récemment demandés
                            </p>

                        </div>


                        <Link
                            href="/admin/visites"
                            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            Voir tout
                        </Link>

                    </div>


                    {latestVisites.length === 0 ? (

                        <EmptyState
                            icon={CalendarCheck}
                            text="Aucune demande de visite reçue."
                        />

                    ) : (

                        <div className="divide-y divide-slate-100">

                            {latestVisites.map(
                                (item) => (

                                    <Link
                                        key={item.id}
                                         href={`/admin/visites?open=${item.id}`}
                                        className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50"
                                    >

                                        <div>

                                            <p className="font-semibold text-slate-900">
                                                {item.name}
                                            </p>

                                            <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">

                                                <Clock
                                                    size={14}
                                                />

                                                <span>
                                                    {formatDate(
                                                        item.preferred_date
                                                    )}
                                                </span>

                                            </div>

                                        </div>


                                        <div className="text-right">

                                            <CycleBadge
                                                cycle={item.cycle}
                                            />

                                            <div className="mt-2">
                                                <VisitStatus
                                                    status={item.status}
                                                />
                                            </div>

                                        </div>

                                    </Link>

                                )
                            )}

                        </div>

                    )}

                </div>

            </section>

        </div>
    );
}


function EmptyState({
    icon: Icon,
    text,
}) {
    return (
        <div className="px-6 py-12 text-center">

            <Icon
                size={34}
                className="mx-auto text-slate-300"
            />

            <p className="mt-3 text-sm text-slate-500">
                {text}
            </p>

        </div>
    );
}


function CycleBadge({
    cycle,
}) {
    const labels = {
        maternelle: "Maternelle",
        primaire: "Primaire",
        college: "Collège",
    };

    return (
        <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {labels[cycle] ?? cycle ?? "—"}
        </span>
    );
}


function PreinscriptionStatus({
    status,
}) {
    const labels = {
        pending: "En attente",
        contacted: "Contactée",
        accepted: "Acceptée",
        rejected: "Refusée",
    };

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

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                styles[status] ??
                "bg-slate-100 text-slate-600"
            }`}
        >
            {labels[status] ?? status}
        </span>
    );
}


function VisitStatus({
    status,
}) {
    const labels = {
        pending: "En attente",
        confirmed: "Confirmée",
        completed: "Effectuée",
        cancelled: "Annulée",
    };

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

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                styles[status] ??
                "bg-slate-100 text-slate-600"
            }`}
        >
            {labels[status] ?? status}
        </span>
    );
}


function formatDate(date) {
    if (!date) {
        return "Date non renseignée";
    }

    return new Date(
        `${String(date).slice(0, 10)}T00:00:00`
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "short",
            year: "numeric",
        }
    );
}