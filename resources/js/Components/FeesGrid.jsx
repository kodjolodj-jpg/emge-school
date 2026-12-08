import { CalendarClock } from "lucide-react";

import Reveal from "./Reveal";
import { displayFees, formatAmount, useCycleTarifs } from "../lib/tarifs";

const THEMES = {
    blue: {
        accent: "var(--color-blue-600)",
        icon: "bg-blue-100 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
        amount: "text-blue-700",
        step: "bg-blue-700",
    },
    green: {
        accent: "var(--color-green-500)",
        icon: "bg-green-100 text-green-700 group-hover:bg-green-600 group-hover:text-white",
        amount: "text-green-700",
        step: "bg-green-600",
    },
    indigo: {
        accent: "var(--color-indigo-500)",
        icon: "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white",
        amount: "text-indigo-700",
        step: "bg-indigo-600",
    },
};

/**
 * Frais d'un cycle et échéancier de paiement, lus depuis Admin > Tarifs.
 */
export default function FeesGrid({ cycle, theme = "blue" }) {
    const { fees, installments = [], schoolYear } = useCycleTarifs(cycle);
    const t = THEMES[theme] ?? THEMES.blue;
    const items = displayFees(fees);

    return (
        <>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((fee, i) => {
                    const Icon = fee.icon;

                    return (
                        <Reveal key={`${fee.title}-${i}`} delay={(i % 3) * 110} className="h-full">
                            <article
                                style={{ "--accent": t.accent }}
                                className="card-lift group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-7"
                            >
                                <span
                                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:-rotate-6 group-hover:scale-110 ${t.icon}`}
                                >
                                    <Icon size={26} />
                                </span>

                                <h3 className="mt-6 text-lg font-bold text-blue-950">{fee.title}</h3>
                                <p className={`mt-2 font-display text-3xl font-semibold ${t.amount}`}>{fee.amountLabel}</p>
                                {fee.description && (
                                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{fee.description}</p>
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
                            Échéancier de la scolarité
                        </h3>
                        {schoolYear && (
                            <p className="text-sm font-medium text-slate-500">Année scolaire {schoolYear}</p>
                        )}
                    </div>

                    <ol className="mt-6 grid gap-4 sm:grid-cols-3">
                        {installments.map((row, i) => (
                            <li
                                key={`${row.label}-${i}`}
                                className="relative flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm transition-transform duration-300 hover:-translate-y-1"
                            >
                                <span
                                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-lg font-semibold text-white ${t.step}`}
                                >
                                    {i + 1}
                                </span>
                                <div>
                                    <p className="font-semibold text-blue-950">{row.label}</p>
                                    {row.due && <p className="text-sm text-slate-500">{row.due}</p>}
                                    <p className={`mt-1 font-bold ${t.amount}`}>{formatAmount(row.amount)}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Reveal>
            )}
        </>
    );
}
