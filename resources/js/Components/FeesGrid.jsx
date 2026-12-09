import { CalendarClock } from "lucide-react";

import Reveal from "./Reveal";
import { displayFees, formatAmount, useCycleTarifs } from "../lib/tarifs";
import { themeStyle } from "../lib/theme";
import { t } from "../lib/i18n";


/**
 * Frais d'un cycle et échéancier de paiement, lus depuis Admin > Tarifs.
 */
export default function FeesGrid({ cycle, theme = "blue" }) {
    const { fees, installments = [], schoolYear } = useCycleTarifs(cycle);
    const items = displayFees(fees);

    return (
        <div style={themeStyle(theme)}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((fee, i) => {
                    const Icon = fee.icon;

                    return (
                        <Reveal key={`${fee.title}-${i}`} delay={(i % 3) * 110} className="h-full">
                            <article
                                className="card-lift group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7"
                            >
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 bg-(--c-100) text-(--c-700) group-hover:bg-(--c-600) group-hover:text-white`}
                                >
                                    <Icon size={26} />
                                </span>

                                <h3 className="mt-6 text-lg font-bold text-blue-950">{t(fee.title)}</h3>
                                <p className={`mt-2 font-display text-3xl font-semibold text-(--c-700)`}>{fee.amountLabel}</p>
                                {fee.description && (
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(fee.description)}</p>
                                )}
                            </article>
                        </Reveal>
                    );
                })}
            </div>

            {installments.length > 0 && (
                <Reveal className="mt-10 rounded-3xl bg-paper p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="flex items-center gap-2 text-lg font-bold text-blue-950">
                            <CalendarClock size={20} className="text-green-600" />
                            {t("Échéancier de la scolarité")}
                        </h3>
                        {schoolYear && (
                            <p className="text-sm font-medium text-slate-500">{t("Année scolaire")}{" "}{schoolYear}</p>
                        )}
                    </div>

                    <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                        {installments.map((row, i) => (
                            <li
                                key={`${row.label}-${i}`}
                                className="relative flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                            >
                                <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold text-white bg-(--c-600)`}
                                >
                                    {i + 1}
                                </span>
                                <div>
                                    <p className="font-semibold text-blue-950">{t(row.label)}</p>
                                    {row.due && <p className="text-sm text-slate-500">{t(row.due)}</p>}
                                    <p className={`mt-1 font-bold text-(--c-700)`}>{formatAmount(row.amount)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            )}
        </div>
    );
}
