import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Link, usePage } from "@inertiajs/react";

const NAV = [
    { label: "Accueil", href: "/" },
    { label: "Nos cycles", href: "/cycles" },
    { label: "Actualités", href: "/actualites" },
    { label: "Événements", href: "/evenements" },
    { label: "Médias", href: "/medias" },
    { label: "Contact", href: "/contact" },
];

const ADMISSIONS = [
    { label: "Maternelle", href: "/admissions/maternelle" },
    { label: "Primaire", href: "/admissions/primaire" },
    { label: "Collège", href: "/admissions/college" },
    { label: "Prendre rendez-vous", href: "/visite" },
    { label: "Visite virtuelle", href: "/visite-virtuelle", tourOnly: true },
    { label: "Préinscription", href: "/preinscription" },
    { label: "Suivre mon dossier", href: "/suivi" },
];

const PAGES_WITH_CTA = ["Home", "AdmissionMaternelle", "AdmissionPrimaire", "AdmissionCollege", "VisiteVirtuelle"];

export default function Footer() {
    const { props, component } = usePage();

    // Pages qui ont déjà leur propre appel final : pas de bandeau en double.
    const showCallout = !PAGES_WITH_CTA.includes(component);
    const settings = props.settings ?? {};

    const currentYear = new Date().getFullYear();
    const schoolName = settings.school_name || "Complexe Scolaire Bilingue E.M.G.E.";
    const whatsappUrl = buildWhatsappUrl(settings.whatsapp);
    const logo = settings.logo ? `/storage/${settings.logo}` : "/images/logo-emge.webp";

    const socials = [
        settings.facebook && { label: "Facebook", href: settings.facebook },
        settings.instagram && { label: "Instagram", href: settings.instagram },
        settings.youtube && { label: "YouTube", href: settings.youtube },
        whatsappUrl && { label: "WhatsApp", href: whatsappUrl },
    ].filter(Boolean);

    const fullAddress = [settings.address, settings.city, settings.country].filter(Boolean).join(", ");

    return (
        <footer className="relative overflow-hidden bg-blue-950 text-blue-100">
            <div className="brand-stripe h-1.5 w-full" />

            {/* BANDEAU D'APPEL (l'accueil a déjà le sien) */}
            {showCallout && (
            <div className="border-b border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <p className="max-w-2xl font-display text-3xl leading-tight text-white sm:text-4xl">
                        Votre enfant mérite le choix de la{" "}
                        <span className="italic text-sun-300">différence</span>.
                    </p>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/preinscription"
                            className="group inline-flex items-center justify-center gap-2 rounded-full bg-sun-400 px-6 py-3.5 font-semibold text-blue-950 transition-colors hover:bg-sun-300"
                        >
                            Préinscription
                            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                        </Link>
                        <Link
                            href="/visite"
                            className="inline-flex items-center justify-center rounded-full px-6 py-3.5 font-semibold text-white ring-1 ring-inset ring-white/25 transition-colors hover:bg-white/10"
                        >
                            Planifier une visite
                        </Link>
                    </div>
                </div>
            </div>
            )}

            {/* CONTENU PRINCIPAL */}
            <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:px-8">
                {/* ÉTABLISSEMENT */}
                <div>
                    <div className="flex items-center gap-4">
                        <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                            <img src={logo} alt="" width="64" height="64" loading="lazy" className="h-full w-full object-contain p-1" />
                        </span>
                        <div>
                            <p className="font-display text-lg font-semibold leading-tight text-white">{schoolName}</p>
                            <p className="mt-1 text-xs tracking-wide text-blue-300">
                                {settings.slogan || "Discipline · Travail · Réussite"}
                            </p>
                        </div>
                    </div>

                    <p className="mt-6 max-w-sm text-sm leading-7 text-blue-200">
                        {settings.footer_description ||
                            "Un environnement éducatif bilingue consacré à l'épanouissement et à la réussite de chaque élève."}
                    </p>

                    {socials.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-2">
                            {socials.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white hover:text-blue-950"
                                >
                                    {s.label === "WhatsApp" ? <MessageCircle size={14} /> : <ArrowUpRight size={14} />}
                                    {s.label}
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                {/* LIENS */}
                <FooterColumn title="L'école" links={NAV} />
                <FooterColumn title="Admissions" links={ADMISSIONS.filter((l) => !l.tourOnly || props.has_tour)} />

                {/* CONTACT */}
                <div>
                    <h2 className="font-sans text-sm font-semibold tracking-normal text-white">Nous trouver</h2>
                    <ul className="mt-5 space-y-4 text-sm">
                        {settings.address && (
                            <ContactItem icon={MapPin}>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-white"
                                >
                                    {settings.address}
                                    {(settings.city || settings.country) && (
                                        <>
                                            <br />
                                            {[settings.city, settings.country].filter(Boolean).join(", ")}
                                        </>
                                    )}
                                </a>
                            </ContactItem>
                        )}

                        {[settings.phone, settings.phone_secondary].filter(Boolean).map((phone) => (
                            <ContactItem key={phone} icon={Phone}>
                                <a href={`tel:${normalizePhone(phone)}`} className="transition-colors hover:text-white">
                                    {phone}
                                </a>
                            </ContactItem>
                        ))}

                        {settings.email && (
                            <ContactItem icon={Mail}>
                                <a href={`mailto:${settings.email}`} className="break-all transition-colors hover:text-white">
                                    {settings.email}
                                </a>
                            </ContactItem>
                        )}

                        {settings.opening_hours && (
                            <ContactItem icon={Clock}>
                                <span className="whitespace-pre-line">{settings.opening_hours}</span>
                            </ContactItem>
                        )}
                    </ul>
                </div>
            </div>

            {/* COPYRIGHT */}
            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-blue-300 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
                    <p>
                        © {currentYear} {schoolName.replace(/\.$/, "")}. Tous droits réservés.
                    </p>
                    <p className="italic">Le choix de la différence</p>
                </div>
            </div>
        </footer>
    );
}

function FooterColumn({ title, links }) {
    return (
        <div>
            <h2 className="font-sans text-sm font-semibold tracking-normal text-white">{title}</h2>
            <ul className="mt-5 space-y-3">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-sm text-blue-200 transition-colors hover:text-sun-300"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function ContactItem({ icon: Icon, children }) {
    return (
        <li className="flex items-start gap-3 text-blue-200">
            <Icon size={17} className="mt-0.5 shrink-0 text-sun-300" />
            <div>{children}</div>
        </li>
    );
}

function normalizePhone(phone) {
    return phone ? phone.replace(/[^\d+]/g, "") : "";
}

function buildWhatsappUrl(phone) {
    if (!phone) {
        return null;
    }
    const normalized = phone.replace(/\D/g, "");
    return normalized ? `https://wa.me/${normalized}` : null;
}
