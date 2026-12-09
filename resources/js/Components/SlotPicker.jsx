import { CalendarCheck, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import { t, dateLocale } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Choix d'un créneau de visite : un jour, puis une heure
|--------------------------------------------------------------------------
*/

const day = (iso, options) => new Date(`${iso}T12:00:00`).toLocaleDateString(dateLocale, options);

export default function SlotPicker({ slots, value, onChange, error }) {
    const days = useMemo(() => {
        const grouped = new Map();
        slots.forEach((slot) => grouped.set(slot.date, [...(grouped.get(slot.date) ?? []), slot]));
        return [...grouped.entries()];
    }, [slots]);

    const selectedSlot = slots.find((s) => s.id === value);
    const [activeDay, setActiveDay] = useState(selectedSlot?.date ?? days[0]?.[0]);
    const times = days.find(([date]) => date === activeDay)?.[1] ?? [];

    return (
        <div className="space-y-5">
            <div>
                <p className="mb-3 text-sm font-bold text-slate-700">{t("Jour")}</p>
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="tablist" aria-label={t("Jours disponibles")}>
                    {days.map(([date, list]) => {
                        const active = date === activeDay;
                        return (
                            <button
                                key={date}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setActiveDay(date)}
                                className={`flex w-20 shrink-0 flex-col items-center rounded-2xl border-2 px-2 py-3 transition ${
                                    active
                                        ? "border-blue-700 bg-blue-700 text-white shadow-lg shadow-blue-700/20"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                                }`}
                            >
                                <span className={`text-xs font-semibold capitalize ${active ? "text-blue-100" : "text-slate-500"}`}>
                                    {day(date, { weekday: "short" })}
                                </span>
                                <span className="text-2xl font-bold leading-tight">{day(date, { day: "numeric" })}</span>
                                <span className={`text-xs capitalize ${active ? "text-blue-100" : "text-slate-500"}`}>
                                    {day(date, { month: "short" })}
                                </span>
                                <span className={`mt-1 h-1.5 w-1.5 rounded-full ${active ? "bg-sun-400" : "bg-green-500"}`} title={t("{v0} horaire(s)", {
                                    v0: list.length
                                })} />
                            </button>
                        );
                    })}
                </div>
            </div>

            <div>
                <p className="mb-3 text-sm font-bold text-slate-700 first-letter:uppercase">{activeDay && day(activeDay, { weekday: "long", day: "numeric", month: "long" })}</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {times.map((slot) => {
                        const active = slot.id === value;
                        return (
                            <button
                                key={slot.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => onChange(active ? null : slot.id)}
                                className={`flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 px-2 py-3 text-sm font-semibold transition sm:text-base ${
                                    active
                                        ? "border-green-600 bg-green-50 text-green-800"
                                        : "border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                                }`}
                            >
                                <Clock size={16} className={`hidden sm:block ${active ? "text-green-600" : "text-slate-400"}`} />
                                {slot.start} - {slot.end}
                            </button>
                        );
                    })}
                </div>
            </div>

            {selectedSlot && (
                <p className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
                    <CalendarCheck size={19} className="shrink-0" />
                    <span>
                        {t("Visite le")}{" "}<strong>{day(selectedSlot.date, { weekday: "long", day: "numeric", month: "long" })}</strong>{" "}
                        {t("de {start} à {end}", { start: selectedSlot.start, end: selectedSlot.end })}
                    </span>
                </p>
            )}
            {error && <p className="text-sm font-medium text-red-600">{error}</p>}
        </div>
    );
}
