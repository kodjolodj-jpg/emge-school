import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";
import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { t } from "../lib/i18n";

/**
 * Affiche les messages flash « success » et « error » envoyés par
 * les contrôleurs (->with('success', ...)) sous forme de notification.
 */
export default function FlashMessages() {
    const { props } = usePage();
    const flash = props.flash ?? {};

    const [message, setMessage] = useState(null);

    // props.flash est un nouvel objet à chaque réponse Inertia :
    // le même message peut donc réapparaître après une nouvelle action.
    useEffect(() => {
        if (flash.error) {
            setMessage({ type: "error", text: flash.error });
        } else if (flash.success) {
            setMessage({ type: "success", text: flash.success });
        } else {
            return;
        }

        const timer = setTimeout(
            () => setMessage(null),
            flash.error ? 10000 : 5000,
        );

        return () => clearTimeout(timer);
    }, [props.flash]);

    if (!message) {
        return null;
    }

    const isError = message.type === "error";
    const Icon = isError ? AlertTriangle : CheckCircle2;

    return (
        <div
            role={isError ? "alert" : "status"}
            aria-live={isError ? "assertive" : "polite"}
            className={`fixed right-4 top-4 z-[100] flex max-w-md items-start gap-3 rounded-2xl border p-4 text-sm shadow-lg ${
                isError
                    ? "border-red-200 bg-red-50 text-red-800"
                    : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
        >
            <Icon size={20} className="mt-0.5 shrink-0" />

            <p className="flex-1 leading-relaxed">{message.text}</p>

            <button
                type="button"
                onClick={() => setMessage(null)}
                className="shrink-0 rounded-lg p-1 hover:bg-black/5"
                aria-label={t("Fermer le message")}
            >
                <X size={16} />
            </button>
        </div>
    );
}
