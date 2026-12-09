import { router } from "@inertiajs/react";
import { t } from "../lib/i18n";

/**
 * Pagination Laravel (objet `links` d'un paginate()).
 * Les libellés « &laquo; Previous » / « Next &raquo; » sont remplacés
 * par du texte français : plus aucun HTML injecté.
 */
function cleanLabel(label) {
    if (/previous/i.test(label)) return t("Précédent");
    if (/next/i.test(label)) return t("Suivant");
    return label;
}

export default function Pagination({ links = [], preserveScroll = false }) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav
            aria-label={t("Pagination")}
            className="flex flex-wrap justify-center gap-2"
        >
            {links.map((link, index) => (
                <button
                    key={index}
                    type="button"
                    disabled={!link.url}
                    aria-current={link.active ? "page" : undefined}
                    onClick={() =>
                        link.url && router.visit(link.url, { preserveScroll })
                    }
                    className={`rounded-lg border px-3 py-2 text-sm transition ${
                        link.active
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    } disabled:opacity-40`}
                >
                    {cleanLabel(link.label)}
                </button>
            ))}
        </nav>
    );
}
