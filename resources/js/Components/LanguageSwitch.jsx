import { Languages } from "lucide-react";

import { alternateUrl, isEnglish } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Bouton FR / EN : ouvre la même page dans l'autre langue
|--------------------------------------------------------------------------
| Lien classique (et non Inertia) : la page se recharge pour que tous les
| textes passent dans la nouvelle langue. Le choix est mémorisé pour la
| prochaine visite de l'accueil.
*/

export default function LanguageSwitch({ className = "", iconClassName = "" }) {
    const target = isEnglish ? "fr" : "en";

    const remember = () => {
        document.cookie = `locale=${target}; path=/; max-age=31536000; SameSite=Lax`;
    };

    return (
        <a
            href={alternateUrl(target)}
            hrefLang={target}
            lang={target}
            onClick={remember}
            title={isEnglish ? "Version française" : "English version"}
            aria-label={isEnglish ? "Version française" : "English version"}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2.5 text-sm font-bold text-blue-800 ring-1 ring-inset ring-slate-200 transition-colors hover:bg-blue-50 hover:ring-blue-300 ${className}`}
        >
            <Languages size={16} className={iconClassName} />
            {target.toUpperCase()}
        </a>
    );
}
