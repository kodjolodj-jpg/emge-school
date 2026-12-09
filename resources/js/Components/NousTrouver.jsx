import { ArrowRight, Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";

import Reveal from "./Reveal";
import { t, lp } from "../lib/i18n";

/**
 * Bande d'accès rapide de la page d'accueil : où nous trouver et comment
 * nous joindre. Le formulaire complet reste sur la page Contact.
 */
const actionClass =
    "mt-auto inline-flex items-center gap-2 self-start pt-6 font-semibold text-blue-700 transition-colors hover:text-blue-900";

export default function NousTrouver() {
    const { settings = {} } = usePage().props;

    const fullAddress = [settings.address, settings.city, settings.country].filter(Boolean).join(", ");
    const mapsUrl = fullAddress
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`
        : null;
    const phone = settings.phone ? String(settings.phone) : null;
    const whatsapp = settings.whatsapp ? String(settings.whatsapp).replace(/\D/g, "") : null;

    const items = [
        {
            icon: MapPin,
            title: t("Adresse"),
            text: fullAddress || t("Lomé, Togo"),
            action: mapsUrl && { label: t("Itinéraire"), href: mapsUrl, icon: Navigation, external: true },
            accent: "var(--color-blue-600)",
            tone: "bg-blue-700 text-white",
        },
        {
            icon: Phone,
            title: t("Téléphone"),
            text: phone || t("Contactez le secrétariat"),
            action: whatsapp
                ? { label: t("WhatsApp"), href: `https://wa.me/${whatsapp}`, icon: MessageCircle, external: true }
                : phone && { label: t("Appeler"), href: `tel:${phone.replace(/[^\d+]/g, "")}`, icon: Phone },
            accent: "var(--color-green-500)",
            tone: "bg-green-500 text-white",
        },
        {
            icon: Clock,
            title: t("Horaires"),
            text: settings.opening_hours || t("Du lundi au vendredi"),
            action: { label: t("Prendre RDV"), href: lp("/visite"), icon: ArrowRight },
            accent: "var(--color-sun-400)",
            tone: "bg-sun-400 text-blue-950",
        },
    ];

    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <h2 className="text-4xl leading-tight text-blue-950 sm:text-5xl">{t("Venez nous rencontrer")}</h2>
                        <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600">
                            {t(
                                "Notre équipe vous accueille pour répondre à vos questions et vous faire découvrir l'établissement."
                            )}
                        </p>
                    </div>
                    <Link
                        href={lp("/contact")}
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-blue-50 px-6 py-3 font-semibold text-blue-800 transition-all hover:bg-blue-700 hover:text-white active:scale-95 lg:self-auto"
                    >
                        {t("Écrire à l'école")}
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                </Reveal>

                <div className="mt-12 grid gap-5 md:grid-cols-3">
                    {items.map((item, i) => {
                        const Icon = item.icon;
                        const ActionIcon = item.action?.icon;

                        return (
                            <Reveal key={item.title} delay={i * 120} className="h-full">
                                <article
                                    style={{ "--accent": item.accent }}
                                    className="card-lift group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-paper p-7"
                                >
                                    <span
                                        className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110 ${item.tone}`}
                                    >
                                        <Icon size={22} />
                                    </span>
                                    <h3 className="mt-6 text-sm font-semibold text-slate-500">{item.title}</h3>
                                    <p className="mt-1 whitespace-pre-line text-lg font-semibold leading-snug text-blue-950">
                                        {item.text}
                                    </p>

                                    {item.action &&
                                        (item.action.external ? (
                                            <a
                                                href={item.action.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={actionClass}
                                            >
                                                <ActionIcon size={17} />
                                                {item.action.label}
                                            </a>
                                        ) : (
                                            <Link href={item.action.href} className={actionClass}>
                                                <ActionIcon size={17} />
                                                {item.action.label}
                                            </Link>
                                        ))}
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
