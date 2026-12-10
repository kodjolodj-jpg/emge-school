import { usePage } from "@inertiajs/react";

import { logoUrl } from "../lib/logo";

/** Logo de l'école (celui des Paramètres, sinon le logo officiel) dans un disque blanc. */
export default function SchoolLogo({ className = "h-11 w-11" }) {
    const { settings = {} } = usePage().props;
    const src = logoUrl(settings);

    return (
        <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm ring-1 ring-black/5 ${className}`}>
            <img src={src} alt="" className="h-full w-full rounded-full object-contain" />
        </span>
    );
}
