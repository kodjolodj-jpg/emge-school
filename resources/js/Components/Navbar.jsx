import {
    Calendar,
    ChevronDown,
    GraduationCap,
    Menu,
    UserPlus,
    X,
} from "lucide-react";

import {
    Link,
    usePage,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";


export default function Navbar() {

    const {
        url,
        props,
    } = usePage();


    const settings =
        props.settings ?? {};


    const [
        isMenuOpen,
        setIsMenuOpen,
    ] = useState(false);


    const [
        isAdmissionsOpen,
        setIsAdmissionsOpen,
    ] = useState(false);


    /* =========================================================
       FERMETURE DES MENUS
       ========================================================= */

    useEffect(() => {
        const onKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
                setIsAdmissionsOpen(false);
            }
        };

        document.addEventListener("keydown", onKeyDown);

        return () =>
            document.removeEventListener("keydown", onKeyDown);
    }, []);


    const closeMenus = () => {

        setIsMenuOpen(false);

        setIsAdmissionsOpen(false);
    };


    /* =========================================================
       ADMISSIONS
       ========================================================= */

    const admissions = [
        {
            label: "Maternelle",
            href: "/admissions/maternelle",
        },
        {
            label: "Primaire",
            href: "/admissions/primaire",
        },
        {
            label: "Collège",
            href: "/admissions/college",
        },
    ];


    /* =========================================================
       DÉTECTION DE LA PAGE ACTIVE
       ========================================================= */

    const isActive = (
        href
    ) => {

        if (href === "/") {

            return url === "/";
        }


        return url.startsWith(
            href
        );
    };


    return (

        <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-md backdrop-blur-xl">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">


                {/* =====================================================
                    LOGO / IDENTITÉ
                    ===================================================== */}

                <Link
                    href="/"
                    onClick={closeMenus}
                    className="group flex min-w-0 items-center gap-2 sm:gap-3"
                >

                    {settings.logo ? (

                        <img
                            src={`/storage/${settings.logo}`}
                            alt={settings.school_name}
                            className="
                h-16
                w-auto
                max-w-65
                object-contain
                object-left
                sm:h-20
                sm:max-w-[320px]
                lg:h-22.5
                lg:max-w-400px
            "
                        />

                    ) : (

                        <span className="text-xl font-bold text-blue-900">
                            {settings?.school_short_name}
                        </span>

                    )}


                    {/* IDENTITÉ DE L'ÉCOLE */}

                    <div className="min-w-0">

                        <p
                            className="
                                max-w-220px
                                truncate
                                text-sm
                                font-extrabold
                                leading-tight
                                text-blue-700
                                transition-colors
                                duration-200
                                group-hover:text-blue-800
                                sm:max-w-280px
                                sm:text-base
                                lg:max-w-310px
                            "
                        >
                            {
                                settings.school_name ||
                                "Complexe Scolaire Bilingue EMGE"
                            }
                        </p>


                        <p
                            className="
                                mt-0.5
                                hidden
                                max-w-70
                                truncate
                                text-xs
                                font-medium
                                text-slate-500
                                sm:block
                            "
                        >
                            {
                                settings.slogan ||
                                "Discipline - Travail - Réussite"
                            }
                        </p>

                    </div>

                </Link>


                {/* =====================================================
                    NAVIGATION DESKTOP
                    ===================================================== */}

                <nav className="hidden items-center gap-1 lg:flex">


                    {/* ACCUEIL */}

                    <NavLink
                        href="/"
                        active={
                            isActive("/")
                        }
                    >

                        Accueil

                    </NavLink>


                    {/* NOS CYCLES */}

                    <NavLink
                        href="/cycles"
                        active={
                            isActive(
                                "/cycles"
                            )
                        }
                    >

                        Nos Cycles

                    </NavLink>


                    {/* =================================================
                        ADMISSIONS
                        ================================================= */}

                    <div className="relative">

                        <button
                            type="button"
                            aria-expanded={isAdmissionsOpen}
                            aria-haspopup="true"
                            onClick={() =>
                                setIsAdmissionsOpen(
                                    !isAdmissionsOpen
                                )
                            }
                            className={`flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200 ${url.startsWith(
                                "/admissions"
                            )
                                ? "bg-blue-600 text-white shadow-sm"
                                : "text-slate-700 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700"
                                }`}
                        >

                            Admissions


                            <ChevronDown
                                size={15}
                                className={`transition-transform duration-200 ${isAdmissionsOpen
                                    ? "rotate-180"
                                    : ""
                                    }`}
                            />

                        </button>


                        {isAdmissionsOpen && (

                            <Dropdown>

                                {admissions.map(
                                    (item) => (

                                        <Link
                                            key={
                                                item.label
                                            }
                                            href={
                                                item.href
                                            }
                                            onClick={
                                                closeMenus
                                            }
                                            className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-blue-50 hover:pl-5 hover:text-blue-700"
                                        >

                                            {
                                                item.label
                                            }

                                        </Link>

                                    )
                                )}

                            </Dropdown>

                        )}

                    </div>


                    {/* ACTUALITÉS */}

                    <NavLink
                        href="/actualites"
                        active={
                            isActive(
                                "/actualites"
                            )
                        }
                    >

                        Actualités

                    </NavLink>


                    <NavLink
                        href="/evenements"
                        active={
                            isActive(
                                "/evenements"
                            )
                        }
                    >

                        Événements

                    </NavLink>


                    {/* MÉDIAS */}

                    <NavLink
                        href="/medias"
                        active={
                            isActive(
                                "/medias"
                            )
                        }
                    >

                        Médias

                    </NavLink>


                    <NavLink
                        href="/contact"
                        active={
                            isActive(
                                "/contact"
                            )
                        }
                    >

                        Contact

                    </NavLink>

                </nav>


                {/* =====================================================
                    CTA DESKTOP
                    ===================================================== */}

                <div className="hidden items-center gap-2 lg:flex">


                    {/* PRENDRE RDV — VERT */}

                    <Link
                        href="/visite"
                        onClick={
                            closeMenus
                        }
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-linear-to-r
                            from-emerald-500
                            to-green-600
                            px-4
                            py-2.5
                            text-sm
                            font-bold
                            text-white
                            shadow-md
                            transition-all
                            duration-200
                            hover:-translate-y-0.5
                            hover:from-emerald-600
                            hover:to-green-700
                            hover:shadow-lg
                            active:translate-y-0
                        "
                    >

                        <Calendar
                            size={17}
                        />

                        Prendre RDV

                    </Link>


                    {/* PRÉINSCRIPTION — BLEU */}

                    <Link
                        href="/preinscription"
                        onClick={
                            closeMenus
                        }
                        className="
                            inline-flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-linear-to-r
                            from-blue-600
                            to-blue-700
                            px-4
                            py-2.5
                            text-sm
                            font-bold
                            text-white
                            shadow-md
                            transition-all
                            duration-200
                            hover:-translate-y-0.5
                            hover:from-blue-700
                            hover:to-blue-800
                            hover:shadow-lg
                            active:translate-y-0
                        "
                    >

                        <UserPlus
                            size={17}
                        />

                        Préinscription

                    </Link>

                </div>


                {/* =====================================================
                    BOUTON MENU MOBILE
                    ===================================================== */}

                <button
                    type="button"
                    onClick={() =>
                        setIsMenuOpen(
                            !isMenuOpen
                        )
                    }
                    className="rounded-xl bg-blue-50 p-2.5 text-blue-700 transition-all duration-200 hover:bg-blue-100 hover:text-blue-800 lg:hidden"
                    aria-expanded={isMenuOpen}
                    aria-label={
                        isMenuOpen
                            ? "Fermer le menu"
                            : "Ouvrir le menu"
                    }
                >

                    {isMenuOpen ? (

                        <X
                            size={24}
                        />

                    ) : (

                        <Menu
                            size={24}
                        />

                    )}

                </button>

            </div>


            {/* =========================================================
                MENU MOBILE
                ========================================================= */}

            {isMenuOpen && (

                <div className="border-t border-blue-100 bg-white shadow-lg lg:hidden">

                    <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">


                        {/* ACCUEIL */}

                        <MobileLink
                            href="/"
                            active={
                                isActive("/")
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Accueil

                        </MobileLink>


                        {/* NOS CYCLES */}

                        <MobileLink
                            href="/cycles"
                            active={
                                isActive(
                                    "/cycles"
                                )
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Nos Cycles

                        </MobileLink>


                        {/* =================================================
                            ADMISSIONS MOBILE
                            ================================================= */}

                        <div
                            className={`overflow-hidden rounded-2xl border transition-colors ${url.startsWith(
                                "/admissions"
                            )
                                ? "border-blue-200 bg-blue-50"
                                : "border-blue-100 bg-blue-50/30"
                                }`}
                        >

                            <button
                                type="button"
                                onClick={() =>
                                    setIsAdmissionsOpen(
                                        !isAdmissionsOpen
                                    )
                                }
                                className={`flex w-full items-center justify-between px-4 py-3 font-semibold transition-colors ${url.startsWith(
                                    "/admissions"
                                )
                                    ? "text-blue-700"
                                    : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                                    }`}
                            >

                                Admissions


                                <ChevronDown
                                    size={16}
                                    className={`transition-transform duration-200 ${isAdmissionsOpen
                                        ? "rotate-180"
                                        : ""
                                        }`}
                                />

                            </button>


                            {isAdmissionsOpen && (

                                <div className="border-t border-blue-100 bg-white p-2">

                                    {admissions.map(
                                        (item) => (

                                            <Link
                                                key={
                                                    item.label
                                                }
                                                href={
                                                    item.href
                                                }
                                                onClick={
                                                    closeMenus
                                                }
                                                className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${url.startsWith(
                                                    item.href
                                                )
                                                    ? "bg-blue-50 text-blue-700"
                                                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                                                    }`}
                                            >

                                                {
                                                    item.label
                                                }

                                            </Link>

                                        )
                                    )}

                                </div>

                            )}

                        </div>


                        {/* ACTUALITÉS */}

                        <MobileLink
                            href="/actualites"
                            active={
                                isActive(
                                    "/actualites"
                                )
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Actualités

                        </MobileLink>


                        <MobileLink
                            href="/evenements"
                            active={
                                isActive(
                                    "/evenements"
                                )
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Événements

                        </MobileLink>


                        {/* MÉDIAS */}

                        <MobileLink
                            href="/medias"
                            active={
                                isActive(
                                    "/medias"
                                )
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Médias

                        </MobileLink>


                        <MobileLink
                            href="/contact"
                            active={
                                isActive(
                                    "/contact"
                                )
                            }
                            onClick={
                                closeMenus
                            }
                        >

                            Contact

                        </MobileLink>


                        {/* =================================================
                            CTA MOBILE
                            ================================================= */}

                        <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">


                            {/* PRENDRE RDV — VERT */}

                            <Link
                                href="/visite"
                                onClick={
                                    closeMenus
                                }
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-linear-to-r
                                    from-emerald-500
                                    to-green-600
                                    px-4
                                    py-3
                                    font-bold
                                    text-white
                                    shadow-md
                                    transition-all
                                    duration-200
                                    hover:from-emerald-600
                                    hover:to-green-700
                                    hover:shadow-lg
                                "
                            >

                                <Calendar
                                    size={17}
                                />

                                Prendre RDV

                            </Link>


                            {/* PRÉINSCRIPTION — BLEU */}

                            <Link
                                href="/preinscription"
                                onClick={
                                    closeMenus
                                }
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-linear-to-r
                                    from-blue-600
                                    to-blue-700
                                    px-4
                                    py-3
                                    font-bold
                                    text-white
                                    shadow-md
                                    transition-all
                                    duration-200
                                    hover:from-blue-700
                                    hover:to-blue-800
                                    hover:shadow-lg
                                "
                            >

                                <UserPlus
                                    size={17}
                                />

                                Préinscription

                            </Link>

                        </div>

                    </div>

                </div>

            )}

        </header>
    );
}


/* =============================================================
   LIEN NAVIGATION DESKTOP
   ============================================================= */

function NavLink({
    href,
    active,
    children,
}) {

    return (

        <Link
            href={href}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-200 ${active
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-700 hover:-translate-y-0.5 hover:bg-blue-50 hover:text-blue-700"
                }`}
        >

            {children}

        </Link>

    );
}


/* =============================================================
   LIEN NAVIGATION MOBILE
   ============================================================= */

function MobileLink({
    href,
    active,
    onClick,
    children,
}) {

    return (

        <Link
            href={href}
            onClick={onClick}
            className={`block rounded-xl px-4 py-3 font-semibold transition-all duration-200 ${active
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
        >

            {children}

        </Link>

    );
}


/* =============================================================
   MENU DÉROULANT
   ============================================================= */

function Dropdown({
    children,
}) {

    return (

        <div className="absolute left-0 top-full z-50 mt-3 w-56 rounded-2xl border border-blue-100 bg-white p-2 shadow-2xl">

            <div className="absolute -top-2 left-6 h-4 w-4 rotate-45 border-l border-t border-blue-100 bg-white" />


            <div className="relative">

                {children}

            </div>

        </div>

    );
}