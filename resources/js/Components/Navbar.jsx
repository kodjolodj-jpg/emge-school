import {
    ArrowRight,
    Baby,
    BookOpen,
    Calendar,
    ChevronDown,
    Compass,
    GraduationCap,
    Menu,
    Phone,
    UserPlus,
    X,
    FileSearch,
} from "lucide-react";

import { Link, router, usePage } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import LanguageSwitch from "./LanguageSwitch";
import { t, lp } from "../lib/i18n";

/* =========================================================
   STRUCTURE DE LA NAVIGATION
   ========================================================= */

const ADMISSIONS = [
    {
        label: t("Maternelle"),
        href: lp("/admissions/maternelle"),
        description: t("Premiers apprentissages et éveil"),
        icon: Baby,
    },
    {
        label: t("Primaire"),
        href: lp("/admissions/primaire"),
        description: t("Les fondamentaux, en français et en anglais"),
        icon: BookOpen,
    },
    {
        label: t("Collège"),
        href: lp("/admissions/college"),
        description: t("Vers le BEPC avec méthode et rigueur"),
        icon: GraduationCap,
    },
    {
        label: t("Visite virtuelle"),
        href: lp("/visite-virtuelle"),
        description: t("Découvrez l'école espace par espace"),
        icon: Compass,
        tourOnly: true,
    },
];

const LINKS = [
    { label: t("Accueil"), href: lp("/") },
    { label: t("Nos cycles"), href: lp("/cycles") },
    { label: t("Admissions"), children: ADMISSIONS },
    { label: t("Actualités"), href: lp("/actualites") },
    { label: t("Événements"), href: lp("/evenements") },
    { label: t("Médias"), href: lp("/medias") },
    { label: t("Contact"), href: lp("/contact") },
];

export default function Navbar() {
    const { url, props } = usePage();
    const settings = props.settings ?? {};
    const links = LINKS.map((item) =>
        item.children ? { ...item, children: item.children.filter((child) => !child.tourOnly || props.has_tour) } : item
    );

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isAdmissionsOpen, setIsAdmissionsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const dropdownRef = useRef(null);

    const closeMenus = () => {
        setIsMenuOpen(false);
        setIsAdmissionsOpen(false);
    };

    /* Ombre et header compact après défilement */
    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setScrolled(window.scrollY > 12);
            setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    /* Échap, clic extérieur et changement de page ferment les menus */
    useEffect(() => {
        const onKeyDown = (e) => e.key === "Escape" && closeMenus();
        const onClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsAdmissionsOpen(false);
            }
        };
        const off = router.on("navigate", closeMenus);

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("mousedown", onClick);

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("mousedown", onClick);
            off?.();
        };
    }, []);

    /* Pas de défilement de la page derrière le menu mobile */
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    // Les liens anglais commencent par /en : on compare les adresses sans ce préfixe.
    const withoutLocale = (u) => u.replace(/^\/en(?=\/|$)/, "") || "/";
    const path = withoutLocale(url.split("?")[0]);
    const isActive = (href) => {
        const target = withoutLocale(href);
        return target === "/" ? path === "/" : path.startsWith(target);
    };
    const admissionsActive = path.startsWith("/admissions");

    const logo = settings.logo ? `/storage/${settings.logo}` : "/images/logo-emge.svg";
    const shortName = settings.school_short_name || "E.M.G.E.";

    return (
        <header
            className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
                scrolled ? "shadow-[0_8px_30px_-12px_rgba(18,23,58,0.25)]" : ""
            }`}
        >
            <div className="relative h-1 w-full">
                <div className="brand-stripe absolute inset-0 opacity-45" />
                <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 overflow-hidden transition-[width] duration-150"
                    style={{ width: `${progress * 100}%` }}
                >
                    <div className="brand-stripe h-full w-screen" />
                </div>
            </div>

            {/* BANDEAU D'INFORMATIONS (grand écran) */}
            <div
                className={`hidden overflow-hidden border-b border-slate-100 bg-paper text-xs text-slate-600 transition-all duration-300 lg:block ${
                    scrolled ? "max-h-0 border-transparent" : "max-h-10"
                }`}
            >
                <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-8">
                    <p className="font-medium italic text-green-700">{t("Le choix de la différence")}</p>

                    <div className="flex items-center gap-6">
                        {settings.phone && (
                            <a
                                href={`tel:${String(settings.phone).replace(/[^\d+]/g, "")}`}
                                className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700"
                            >
                                <Phone size={13} />
                                {settings.phone}
                            </a>
                        )}
                        <Link href={lp("/visite")} className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700">
                            <Calendar size={13} />
                            {t("Visiter l'établissement")}
                        </Link>
                        <Link href={lp("/suivi")} className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-700">
                            <FileSearch size={13} />
                            {t("Suivre mon dossier")}
                        </Link>
                    </div>
                </div>
            </div>

            <div
                className={`mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
                    scrolled ? "py-2" : "py-3"
                }`}
            >
                {/* LOGO */}
                <Link href={lp("/")} onClick={closeMenus} aria-label={t("Accueil")} className="group flex min-w-0 items-center gap-3 xl:shrink-0">
                    <img
                        src={logo}
                        alt=""
                        width="64"
                        height="64"
                        className={`w-auto shrink-0 object-contain transition-all duration-300 ${
                            scrolled ? "h-11" : "h-14"
                        }`}
                    />

                    <span className="min-w-0 leading-tight">
                        <span className="block truncate font-display text-lg font-semibold text-blue-900 sm:text-xl">
                            {shortName}
                        </span>
                        <span className="mt-0.5 block truncate text-xs font-medium text-slate-500 xl:overflow-visible">
                            {t("Complexe Scolaire Bilingue")}
                        </span>
                    </span>
                </Link>

                {/* NAVIGATION GRAND ÉCRAN */}
                <nav aria-label={t("Navigation principale")} className="hidden items-center gap-1 xl:flex">
                    {links.map((item) =>
                        item.children ? (
                            <div key={item.label} className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    aria-expanded={isAdmissionsOpen}
                                    aria-haspopup="true"
                                    onClick={() => setIsAdmissionsOpen((v) => !v)}
                                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                                        admissionsActive
                                            ? "bg-blue-700 text-white shadow-md shadow-blue-700/25"
                                            : isAdmissionsOpen
                                              ? "bg-blue-50 text-blue-800"
                                              : "text-slate-600 hover:bg-blue-50 hover:text-blue-800"
                                    }`}
                                >
                                    {item.label}
                                    <ChevronDown
                                        size={15}
                                        className={`transition-transform duration-200 ${isAdmissionsOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                <div
                                    className={`absolute left-1/2 top-full z-50 mt-3 w-80 -translate-x-1/2 rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_24px_60px_-20px_rgba(18,23,58,0.35)] transition-all duration-200 ${
                                        isAdmissionsOpen
                                            ? "visible translate-y-0 opacity-100"
                                            : "invisible -translate-y-1 opacity-0"
                                    }`}
                                >
                                    {item.children.map((child) => {
                                        const Icon = child.icon;
                                        return (
                                            <Link
                                                key={child.href}
                                                href={child.href}
                                                onClick={closeMenus}
                                                className={`group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-blue-50 ${
                                                    isActive(child.href) ? "bg-blue-50 ring-1 ring-inset ring-blue-200" : ""
                                                }`}
                                            >
                                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white transition-colors group-hover/item:bg-green-600">
                                                    <Icon size={18} />
                                                </span>
                                                <span>
                                                    <span className="block text-sm font-semibold text-slate-900">
                                                        {child.label}
                                                    </span>
                                                    <span className="mt-0.5 block text-xs leading-snug text-slate-500">
                                                        {child.description}
                                                    </span>
                                                </span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <Link
                                key={item.href}
                                href={item.href}
                                aria-current={isActive(item.href) ? "page" : undefined}
                                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-all duration-200 active:scale-95 ${
                                    isActive(item.href)
                                        ? "bg-blue-700 text-white shadow-md shadow-blue-700/25"
                                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-800"
                                }`}
                            >
                                {item.label}
                            </Link>
                        )
                    )}
                </nav>

                {/* APPELS À L'ACTION */}
                <div className="hidden shrink-0 items-center gap-2 xl:flex">
                    <LanguageSwitch />
                    <Link
                        href={lp("/visite")}
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-blue-800 ring-1 ring-inset ring-blue-200 transition-all hover:bg-blue-50 hover:ring-blue-300"
                    >
                        <Calendar size={16} />
                        {t("Prendre RDV")}
                    </Link>
                    <Link
                        href={lp("/preinscription")}
                        className="group inline-flex items-center gap-2 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-800"
                    >
                        {t("Préinscription")}
                        <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>

                {/* LANGUE ET MENU MOBILE */}
                <LanguageSwitch className="ml-auto xl:hidden" />
                <button
                    type="button"
                    onClick={() => setIsMenuOpen((v) => !v)}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-blue-900 ring-1 ring-inset ring-slate-200 transition-colors hover:bg-slate-50 xl:hidden"
                    aria-expanded={isMenuOpen}
                    aria-controls="menu-mobile"
                    aria-label={isMenuOpen ? t("Fermer le menu") : t("Ouvrir le menu")}
                >
                    {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {/* MENU MOBILE */}
            <div
                id="menu-mobile"
                className={`fixed inset-x-0 bottom-0 top-[var(--header-h,4.75rem)] z-40 overflow-y-auto bg-white transition-all duration-300 xl:hidden ${
                    isMenuOpen ? "visible opacity-100" : "invisible opacity-0"
                }`}
                style={{ "--header-h": scrolled ? "4.25rem" : "5.25rem" }}
            >
                <nav aria-label={t("Navigation mobile")} className="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-6">
                    <ul>
                        {links.map((item) =>
                            item.children ? (
                                <li key={item.label}>
                                    <button
                                        type="button"
                                        onClick={() => setIsAdmissionsOpen((v) => !v)}
                                        aria-expanded={isAdmissionsOpen}
                                        className={`my-1 flex w-full items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl transition-colors ${
                                            admissionsActive ? "bg-blue-700 text-white" : "text-slate-900 hover:bg-blue-50"
                                        }`}
                                    >
                                        {item.label}
                                        <ChevronDown
                                            size={22}
                                            className={`transition-transform ${admissionsActive ? "text-white/80" : "text-slate-400"} ${isAdmissionsOpen ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    <div
                                        className={`grid transition-all duration-300 ${
                                            isAdmissionsOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            {item.children.map((child) => {
                                                const Icon = child.icon;
                                                return (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        onClick={closeMenus}
                                                        className={`ml-4 flex items-center gap-3 rounded-xl px-4 py-3 ${
                                                            isActive(child.href) ? "bg-green-50 font-semibold text-green-800" : "text-slate-700"
                                                        }`}
                                                    >
                                                        <Icon size={18} className="text-green-600" />
                                                        <span className="font-semibold">{child.label}</span>
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </li>
                            ) : (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={closeMenus}
                                        aria-current={isActive(item.href) ? "page" : undefined}
                                        className={`my-1 flex items-center justify-between rounded-2xl px-4 py-3 font-display text-2xl transition-colors active:scale-[0.98] ${
                                            isActive(item.href) ? "bg-blue-700 text-white" : "text-slate-900 hover:bg-blue-50"
                                        }`}
                                    >
                                        {item.label}
                                        {isActive(item.href) && <span className="h-2 w-2 rounded-full bg-sun-400" />}
                                    </Link>
                                </li>
                            )
                        )}
                    </ul>

                    <div className="mt-8 grid gap-3 sm:grid-cols-2">
                        <Link
                            href={lp("/visite")}
                            onClick={closeMenus}
                            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold text-blue-800 ring-1 ring-inset ring-blue-200"
                        >
                            <Calendar size={18} />
                            {t("Prendre RDV")}
                        </Link>
                        <Link
                            href={lp("/preinscription")}
                            onClick={closeMenus}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3.5 font-semibold text-white"
                        >
                            <UserPlus size={18} />
                            {t("Préinscription")}
                        </Link>
                    </div>

                    <Link
                        href={lp("/suivi")}
                        onClick={closeMenus}
                        className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-blue-800"
                    >
                        <FileSearch size={17} />
                        {t("Suivre mon dossier")}
                    </Link>

                    {settings.phone && (
                        <a
                            href={`tel:${String(settings.phone).replace(/[^\d+]/g, "")}`}
                            className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-slate-500"
                        >
                            <Phone size={15} />
                            {settings.phone}
                        </a>
                    )}
                </nav>
            </div>
        </header>
    );
}
