import { useEffect, useRef, useState } from "react";
import { Check, Copy, ExternalLink, Mail, MessageCircle, Phone } from "lucide-react";

import { t } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Liens de contact (e-mail, téléphone, adresse)
|--------------------------------------------------------------------------
| Sur téléphone, « tel: » et « mailto: » ouvrent directement l'application.
| Sur ordinateur, ils ne font souvent rien (pas de logiciel de messagerie ou
| de téléphonie configuré) : un clic ouvre alors un petit menu avec Gmail,
| Outlook, WhatsApp et la copie de l'adresse ou du numéro.
*/

export const normalizePhone = (phone) => (phone ? String(phone).replace(/[^\d+]/g, "") : "");

export const mapsUrl = (address) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const isTouchDevice = () => window.matchMedia?.("(pointer: coarse)").matches ?? false;

function emailOptions(email) {
    const to = encodeURIComponent(email);
    return [
        { label: t("Écrire avec Gmail"), href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}`, icon: ExternalLink, external: true },
        { label: t("Écrire avec Outlook"), href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}`, icon: ExternalLink, external: true },
        { label: t("Application de messagerie"), href: `mailto:${email}`, icon: Mail },
    ];
}

function phoneOptions(phone) {
    const number = normalizePhone(phone);
    const digits = number.replace(/\D/g, "");
    return [
        { label: t("Appeler"), href: `tel:${number}`, icon: Phone },
        // WhatsApp exige l'indicatif du pays : proposé seulement si le numéro le contient.
        number.startsWith("+") && digits && {
            label: t("Écrire sur WhatsApp"),
            href: `https://wa.me/${digits}`,
            icon: MessageCircle,
            external: true,
        },
    ].filter(Boolean);
}

/**
 * Lien de contact : type "email" ou "phone".
 * `value` est l'adresse ou le numéro tel qu'affiché.
 */
export default function ContactAction({ type, value, className = "", children }) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        if (!open) {
            return;
        }
        const close = (e) => {
            if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("mousedown", close);
            document.removeEventListener("keydown", close);
        };
    }, [open]);

    const href = type === "email" ? `mailto:${value}` : `tel:${normalizePhone(value)}`;
    const options = type === "email" ? emailOptions(value) : phoneOptions(value);

    const onClick = (e) => {
        if (isTouchDevice()) {
            return; // le lien natif ouvre directement l'application
        }
        e.preventDefault();
        setOpen((current) => !current);
    };

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Presse-papiers indisponible : l'utilisateur peut toujours sélectionner le texte.
        }
    };

    return (
        <span ref={ref} className="relative inline-block max-w-full">
            <a href={href} onClick={onClick} aria-haspopup="menu" aria-expanded={open} className={className}>
                {children ?? value}
            </a>

            {open && (
                <span
                    role="menu"
                    className="absolute left-0 top-full z-50 mt-2 block w-64 overflow-hidden rounded-xl bg-white py-1.5 text-left text-sm text-slate-700 shadow-xl ring-1 ring-slate-200"
                >
                    {options.map(({ label, href: optionHref, icon: Icon, external }) => (
                        <a
                            key={label}
                            role="menuitem"
                            href={optionHref}
                            onClick={() => setOpen(false)}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="flex items-center gap-3 px-4 py-2.5 font-medium transition-colors hover:bg-blue-50 hover:text-blue-700"
                        >
                            <Icon size={16} className="shrink-0 text-blue-600" />
                            {label}
                        </a>
                    ))}
                    <button
                        type="button"
                        role="menuitem"
                        onClick={copy}
                        className="flex w-full items-center gap-3 border-t border-slate-100 px-4 py-2.5 font-medium transition-colors hover:bg-blue-50 hover:text-blue-700"
                    >
                        {copied ? (
                            <Check size={16} className="shrink-0 text-green-600" />
                        ) : (
                            <Copy size={16} className="shrink-0 text-blue-600" />
                        )}
                        {copied
                            ? t("Copié")
                            : type === "email"
                              ? t("Copier l'adresse e-mail")
                              : t("Copier le numéro")}
                    </button>
                </span>
            )}
        </span>
    );
}
