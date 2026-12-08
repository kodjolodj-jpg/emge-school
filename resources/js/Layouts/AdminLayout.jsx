import {
    LayoutDashboard,
    Newspaper,
    CalendarDays,
    Images,
    ClipboardList,
    UserRoundCheck,
    Users,
    Settings,
    LogOut,
    Menu,
    X,
    School,
    Bell,
    MessageSquare,
    Trash2,
    Banknote,
    Compass,
} from "lucide-react";

import { useState } from "react";

import {
    Link,
    router,
    usePage,
} from "@inertiajs/react";

import FlashMessages from "../Components/FlashMessages";


export default function AdminLayout({ children }) {

    const [sidebarOpen, setSidebarOpen] =
        useState(false);

    const [notificationsOpen, setNotificationsOpen] =
        useState(false);


    const { url, props } = usePage();


    const user =
        props.auth?.user;


    const notifications =
        props.notifications?.items ?? [];


    const unreadCount =
        props.notifications?.unread_count ?? 0;


    const isSuperAdmin =
        user?.role === "super_admin";


    /*
    |--------------------------------------------------------------------------
    | Menu principal
    |--------------------------------------------------------------------------
    */

    const menuItems = [
        {
            label: "Tableau de bord",
            href: "/admin",
            icon: LayoutDashboard,
        },
        {
            label: "Actualités",
            href: "/admin/actualites",
            icon: Newspaper,
        },
        {
            label: "Événements",
            href: "/admin/evenements",
            icon: CalendarDays,
        },
        {
            label: "Galerie",
            href: "/admin/galerie",
            icon: Images,
        },
        {
            label: "Visites",
            href: "/admin/visites",
            icon: UserRoundCheck,
        },
        {
            label: "Visite virtuelle",
            href: "/admin/visite-virtuelle",
            icon: Compass,
        },
        {
            label: "Préinscriptions",
            href: "/admin/preinscriptions",
            icon: ClipboardList,
        },
        {
            label: "Messages",
            href: "/admin/messages",
            icon: MessageSquare,
        },
        {
            label: "Tarifs et infos",
            href: "/admin/tarifs",
            icon: Banknote,
        },
        {
            label: "Paramètres",
            href: "/admin/parametres",
            icon: Settings,
        },
    ];


    /*
    |--------------------------------------------------------------------------
    | Menu réservé au super administrateur
    |--------------------------------------------------------------------------
    */

    const superAdminItems = [
        {
            label: "Utilisateurs",
            href: "/admin/utilisateurs",
            icon: Users,
        },
    ];


    /*
    |--------------------------------------------------------------------------
    | Déterminer la page active
    |--------------------------------------------------------------------------
    */

    const isActive = (href) => {

        if (href === "/admin") {
            return url === "/admin";
        }

        return url.startsWith(href);
    };


    /*
    |--------------------------------------------------------------------------
    | Déconnexion
    |--------------------------------------------------------------------------
    */

    const handleLogout = () => {

        router.post(
            "/admin/logout"
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Ouverture d'une notification
    |--------------------------------------------------------------------------
    */

    const handleNotificationClick = (
        notification
    ) => {

        /*
         * Si elle n'est pas encore lue,
         * on la marque comme lue.
         */

        if (!notification.read_at) {

            router.patch(
                `/admin/notifications/${notification.id}/read`,
                {},
                {
                    preserveScroll: true,

                    onSuccess: () => {

                        setNotificationsOpen(
                            false
                        );

                        if (
                            notification.url
                        ) {

                            router.visit(
                                notification.url
                            );
                        }
                    },
                }
            );

            return;
        }


        /*
         * Notification déjà lue :
         * simple navigation.
         */

        setNotificationsOpen(
            false
        );


        if (notification.url) {

            router.visit(
                notification.url
            );
        }
    };

    /*
|--------------------------------------------------------------------------
| Suppression d'une notification
|--------------------------------------------------------------------------
*/

    const handleDeleteNotification = (
        notification,
        event
    ) => {
        /*
         * Empêche le clic sur la poubelle
         * d'ouvrir également la notification.
         */
        event.stopPropagation();

        if (
            !window.confirm(
                "Voulez-vous vraiment supprimer cette notification ?"
            )
        ) {
            return;
        }

        router.delete(
            `/admin/notifications/${notification.id}`,
            {
                preserveScroll: true,
                preserveState: true,
            }
        );
    };


    return (

        <div className="min-h-screen bg-slate-50">


            {/* ========================================================= */}
            {/* SIDEBAR DESKTOP */}
            {/* ========================================================= */}

            <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-slate-200 bg-slate-950 text-white lg:flex lg:flex-col">


                {/* LOGO */}

                <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">

                        <School size={24} />

                    </div>


                    <div>

                        <p className="font-bold">
                            CSB E.M.G.E.
                        </p>

                        <p className="text-xs text-slate-400">
                            Administration
                        </p>

                    </div>

                </div>


                {/* NAVIGATION */}

                <nav className="flex-1 overflow-y-auto px-4 py-6">

                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Gestion
                    </p>


                    <div className="space-y-1">

                        {menuItems.map(
                            (item) => {

                                const Icon =
                                    item.icon;

                                const active =
                                    isActive(
                                        item.href
                                    );


                                return (

                                    <Link
                                        key={
                                            item.href
                                        }
                                        href={
                                            item.href
                                        }
                                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${active
                                            ? "bg-blue-600 text-white shadow-lg shadow-blue-950/20"
                                            : "text-slate-300 hover:bg-white/10 hover:text-white"
                                            }`}
                                    >

                                        <Icon
                                            size={
                                                20
                                            }
                                        />

                                        {
                                            item.label
                                        }

                                    </Link>
                                );
                            }
                        )}

                    </div>


                    {/* ADMINISTRATION */}

                    {isSuperAdmin && (

                        <>

                            <p className="mb-3 mt-8 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Administration
                            </p>


                            <div className="space-y-1">

                                {superAdminItems.map(
                                    (
                                        item
                                    ) => {

                                        const Icon =
                                            item.icon;

                                        const active =
                                            isActive(
                                                item.href
                                            );


                                        return (

                                            <Link
                                                key={
                                                    item.href
                                                }
                                                href={
                                                    item.href
                                                }
                                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${active
                                                    ? "bg-blue-600 text-white"
                                                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                                                    }`}
                                            >

                                                <Icon
                                                    size={
                                                        20
                                                    }
                                                />

                                                {
                                                    item.label
                                                }

                                            </Link>
                                        );
                                    }
                                )}

                            </div>

                        </>

                    )}

                </nav>


                {/* UTILISATEUR */}

                <div className="border-t border-white/10 p-4">

                    <div className="mb-3 rounded-xl bg-white/5 p-4">

                        <p className="font-semibold">
                            {user?.name ??
                                "Utilisateur"}
                        </p>


                        <p className="mt-1 text-xs text-slate-400">
                            {user?.email}
                        </p>


                        <span className="mt-3 inline-block rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">

                            {user?.role ===
                                "super_admin"
                                ? "Super administrateur"
                                : "Secrétariat"}

                        </span>

                    </div>


                    <button
                        type="button"
                        onClick={
                            handleLogout
                        }
                        className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:bg-red-500/10 hover:text-red-300"
                    >

                        <LogOut
                            size={20}
                        />

                        Déconnexion

                    </button>

                </div>

            </aside>



            {/* ========================================================= */}
            {/* SIDEBAR MOBILE */}
            {/* ========================================================= */}

            {sidebarOpen && (

                <>

                    <div
                        aria-hidden="true"
                        className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                        onClick={() =>
                            setSidebarOpen(
                                false
                            )
                        }
                    />


                    <aside className="fixed inset-y-0 left-0 z-50 w-72 bg-slate-950 text-white lg:hidden">


                        <div className="flex h-20 items-center justify-between border-b border-white/10 px-5">


                            <div className="flex items-center gap-3">

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">

                                    <School
                                        size={
                                            22
                                        }
                                    />

                                </div>


                                <div>

                                    <p className="font-bold">
                                        CSB E.M.G.E.
                                    </p>

                                    <p className="text-xs text-slate-400">
                                        Administration
                                    </p>

                                </div>

                            </div>


                            <button
                                type="button"
                                onClick={() =>
                                    setSidebarOpen(
                                        false
                                    )
                                }
                                className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
                            >

                                <X
                                    size={
                                        22
                                    }
                                />

                            </button>

                        </div>


                        <nav className="h-[calc(100vh-80px)] overflow-y-auto px-4 py-6">


                            <div className="space-y-1">

                                {menuItems.map(
                                    (
                                        item
                                    ) => {

                                        const Icon =
                                            item.icon;


                                        return (

                                            <Link
                                                key={
                                                    item.href
                                                }
                                                href={
                                                    item.href
                                                }
                                                onClick={() =>
                                                    setSidebarOpen(
                                                        false
                                                    )
                                                }
                                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${isActive(
                                                    item.href
                                                )
                                                    ? "bg-blue-600 text-white"
                                                    : "text-slate-300 hover:bg-white/10"
                                                    }`}
                                            >

                                                <Icon
                                                    size={
                                                        20
                                                    }
                                                />

                                                {
                                                    item.label
                                                }

                                            </Link>
                                        );
                                    }
                                )}

                            </div>


                            {isSuperAdmin && (

                                <div className="mt-7 space-y-1">

                                    {superAdminItems.map(
                                        (
                                            item
                                        ) => {

                                            const Icon =
                                                item.icon;


                                            return (

                                                <Link
                                                    key={
                                                        item.href
                                                    }
                                                    href={
                                                        item.href
                                                    }
                                                    onClick={() =>
                                                        setSidebarOpen(
                                                            false
                                                        )
                                                    }
                                                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${isActive(
                                                        item.href
                                                    )
                                                        ? "bg-blue-600 text-white"
                                                        : "text-slate-300 hover:bg-white/10"
                                                        }`}
                                                >

                                                    <Icon
                                                        size={
                                                            20
                                                        }
                                                    />

                                                    {
                                                        item.label
                                                    }

                                                </Link>
                                            );
                                        }
                                    )}

                                </div>

                            )}

                        </nav>

                    </aside>

                </>

            )}



            {/* ========================================================= */}
            {/* CONTENU */}
            {/* ========================================================= */}

            <div className="lg:pl-72">


                {/* TOPBAR */}

                <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">


                    <div className="flex items-center gap-4">


                        {/* MENU MOBILE */}

                        <button
                            type="button"
                            className="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden"
                            onClick={() =>
                                setSidebarOpen(
                                    true
                                )
                            }
                        >

                            <Menu
                                size={22}
                            />

                        </button>


                        <div>

                            <p className="text-sm text-slate-500">
                                Espace administratif
                            </p>

                            <h1 className="font-bold text-slate-900">
                                Complexe Scolaire
                                Bilingue E.M.G.E.
                            </h1>

                        </div>

                    </div>



                    {/* DROITE TOPBAR */}

                    <div className="flex items-center gap-3">


                        {/* ================= CLOCHETTE ================= */}

                        <div className="relative">


                            <button
                                type="button"
                                onClick={() =>
                                    setNotificationsOpen(
                                        (
                                            current
                                        ) =>
                                            !current
                                    )
                                }
                                className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 transition-colors hover:bg-slate-50"
                                aria-label="Notifications"
                            >

                                <Bell
                                    size={20}
                                />


                                {unreadCount >
                                    0 && (

                                        <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">

                                            {unreadCount >
                                                9
                                                ? "9+"
                                                : unreadCount}

                                        </span>

                                    )}

                            </button>



                            {/* MENU DES NOTIFICATIONS */}

                            {notificationsOpen && (

                                <div className="absolute right-0 top-14 z-50 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl sm:w-96">


                                    {/* ENTÊTE */}

                                    <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4">

                                        <div>

                                            <h3 className="font-bold text-slate-900">
                                                Notifications
                                            </h3>

                                            <p className="text-xs text-slate-500">

                                                {unreadCount > 0
                                                    ? `${unreadCount} non lue${unreadCount > 1 ? "s" : ""}`
                                                    : "Aucune nouvelle notification"}

                                            </p>

                                        </div>


                                        {unreadCount > 0 && (

                                            <button
                                                type="button"
                                                onClick={() => {

                                                    router.patch(
                                                        "/admin/notifications/read-all",
                                                        {},
                                                        {
                                                            preserveScroll: true,

                                                            onSuccess: () => {
                                                                setNotificationsOpen(
                                                                    true
                                                                );
                                                            },
                                                        }
                                                    );

                                                }}
                                                className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                                            >
                                                Tout marquer comme lu
                                            </button>

                                        )}

                                    </div>


                                    {/* LISTE */}

                                    <div className="max-h-96 overflow-y-auto">


                                        {notifications.length ===
                                            0 ? (

                                            <div className="px-5 py-10 text-center">

                                                <Bell
                                                    size={
                                                        28
                                                    }
                                                    className="mx-auto mb-3 text-slate-300"
                                                />


                                                <p className="text-sm font-medium text-slate-600">
                                                    Aucune notification
                                                </p>


                                                <p className="mt-1 text-xs text-slate-400">
                                                    Les nouvelles notifications apparaîtront ici.
                                                </p>

                                            </div>

                                        ) : (

                                            notifications.map(
                                                (
                                                    notification
                                                ) => (

                                                    <div
                                                        key={
                                                            notification.id
                                                        }
                                                        className={`flex w-full items-start border-b border-slate-100 transition hover:bg-slate-50 ${notification.read_at
                                                                ? "bg-white"
                                                                : "bg-blue-50/60"
                                                            }`}
                                                    >

                                                        {/* CONTENU CLIQUABLE */}

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleNotificationClick(
                                                                    notification
                                                                )
                                                            }
                                                            className="min-w-0 flex-1 px-5 py-4 text-left"
                                                        >

                                                            <div className="flex gap-3">

                                                                <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">

                                                                    <Bell
                                                                        size={17}
                                                                    />

                                                                </div>


                                                                <div className="min-w-0 flex-1">

                                                                    <div className="flex items-start justify-between gap-2">

                                                                        <p className="text-sm font-semibold text-slate-900">

                                                                            {
                                                                                notification.title
                                                                            }

                                                                        </p>


                                                                        {!notification.read_at && (

                                                                            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />

                                                                        )}

                                                                    </div>


                                                                    <p className="mt-1 text-sm leading-5 text-slate-600">

                                                                        {
                                                                            notification.message
                                                                        }

                                                                    </p>


                                                                    <p className="mt-2 text-xs text-slate-400">

                                                                        {
                                                                            notification.created_at
                                                                        }

                                                                    </p>

                                                                </div>

                                                            </div>

                                                        </button>


                                                        {/* SUPPRIMER */}

                                                        <button
                                                            type="button"
                                                            onClick={(event) =>
                                                                handleDeleteNotification(
                                                                    notification,
                                                                    event
                                                                )
                                                            }
                                                            aria-label="Supprimer la notification"
                                                            title="Supprimer"
                                                            className="mr-3 mt-4 shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                                                        >

                                                            <Trash2
                                                                size={16}
                                                            />

                                                        </button>

                                                    </div>

                                                )
                                            )

                                        )}

                                    </div>

                                </div>

                            )}

                        </div>



                        {/* AVATAR */}

                        <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700 sm:flex">

                            {user?.name
                                ?.charAt(0)
                                ?.toUpperCase() ??
                                "A"}

                        </div>

                    </div>

                </header>



                {/* PAGE */}

                <main className="p-4 sm:p-6 lg:p-8">

                    <FlashMessages />


                    {children}

                </main>

            </div>

        </div>
    );
}