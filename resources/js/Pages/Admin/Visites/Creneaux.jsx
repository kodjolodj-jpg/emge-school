import { CalendarPlus, CalendarX2, Lock, LockOpen, Minus, Plus, Trash2, Users } from "lucide-react";
import { router, useForm } from "@inertiajs/react";
import { useMemo } from "react";

import { AdminFormHeader, Field, inputClass } from "../../../Components/admin/FormKit";

/*
|--------------------------------------------------------------------------
| Admin > Visites > Créneaux
|--------------------------------------------------------------------------
| L'école ouvre des créneaux, les familles les réservent depuis /visite.
*/

const WEEKDAYS = [
    [1, "Lun"],
    [2, "Mar"],
    [3, "Mer"],
    [4, "Jeu"],
    [5, "Ven"],
    [6, "Sam"],
    [7, "Dim"],
];

const CYCLES = { maternelle: "Maternelle", primaire: "Primaire", college: "Collège" };

const timeClass =
    "w-full min-w-0 rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 text-sm outline-none transition-colors focus:border-blue-500";

const isoDay = (offset) => {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toISOString().slice(0, 10);
};

const longDay = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Creneaux({ slots = [], stats = {} }) {
    const byDay = useMemo(() => {
        const grouped = new Map();
        slots.forEach((s) => grouped.set(s.date, [...(grouped.get(s.date) ?? []), s]));
        return [...grouped.entries()];
    }, [slots]);

    return (
        <div>
            <AdminFormHeader
                backHref="/admin/visites"
                backLabel="Retour aux visites"
                section="Visites"
                title="Créneaux de visite"
                description="Ouvrez des créneaux : les familles les réservent en ligne et la visite est confirmée automatiquement."
            />

            <div className="mb-8 grid grid-cols-3 gap-4">
                <Stat label="Créneaux à venir" value={stats.slots ?? 0} />
                <Stat label="Places réservées" value={stats.booked ?? 0} />
                <Stat label="Places libres" value={stats.free ?? 0} />
            </div>

            <div className="grid gap-8 xl:grid-cols-[380px_1fr]">
                <BatchForm />

                <section className="space-y-6">
                    {byDay.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 p-14 text-center text-slate-500">
                            <CalendarX2 size={36} className="mx-auto mb-3 text-slate-400" />
                            Aucun créneau à venir. Tant qu'il n'y en a pas, les familles proposent une date libre.
                        </div>
                    ) : (
                        byDay.map(([date, list]) => (
                            <div key={date} className="rounded-2xl border border-slate-200 bg-white">
                                <h2 className="border-b border-slate-100 px-5 py-3 font-bold capitalize text-slate-900">{longDay(date)}</h2>
                                <ul className="divide-y divide-slate-100">
                                    {list.map((slot) => (
                                        <SlotRow key={slot.id} slot={slot} />
                                    ))}
                                </ul>
                            </div>
                        ))
                    )}
                </section>
            </div>
        </div>
    );
}

function Stat({ label, value }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
        </div>
    );
}

/* Création groupée : période, jours, horaires et capacité */
function BatchForm() {
    const form = useForm({
        from: isoDay(1),
        to: isoDay(28),
        weekdays: [1, 2, 3, 4, 5],
        times: [
            { start: "09:00", end: "10:00" },
            { start: "15:00", end: "16:00" },
        ],
        capacity: 2,
    });

    const toggleDay = (n) =>
        form.setData("weekdays", form.data.weekdays.includes(n) ? form.data.weekdays.filter((d) => d !== n) : [...form.data.weekdays, n]);

    const setTime = (i, key, value) =>
        form.setData(
            "times",
            form.data.times.map((t, j) => (j === i ? { ...t, [key]: value } : t))
        );

    const submit = (e) => {
        e.preventDefault();
        form.post("/admin/visites/creneaux", { preserveScroll: true });
    };

    return (
        <form onSubmit={submit} className="space-y-5 self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:sticky xl:top-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <CalendarPlus size={20} className="text-blue-600" />
                Ouvrir des créneaux
            </h2>

            <div className="grid grid-cols-2 gap-3">
                <Field label="Du" error={form.errors.from}>
                    <input type="date" value={form.data.from} min={isoDay(0)} onChange={(e) => form.setData("from", e.target.value)} className={inputClass} required />
                </Field>
                <Field label="Au" error={form.errors.to}>
                    <input type="date" value={form.data.to} min={form.data.from} onChange={(e) => form.setData("to", e.target.value)} className={inputClass} required />
                </Field>
            </div>

            <Field label="Jours" error={form.errors.weekdays}>
                <div className="flex flex-wrap gap-2">
                    {WEEKDAYS.map(([n, label]) => (
                        <button
                            key={n}
                            type="button"
                            aria-pressed={form.data.weekdays.includes(n)}
                            onClick={() => toggleDay(n)}
                            className={`h-10 w-12 rounded-lg text-sm font-semibold transition ${
                                form.data.weekdays.includes(n) ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </Field>

            <Field label="Horaires" error={form.errors.times}>
                <div className="space-y-2">
                    {form.data.times.map((t, i) => (
                        <div key={i}>
                            <div className="flex items-center gap-2">
                                <input type="time" value={t.start} onChange={(e) => setTime(i, "start", e.target.value)} className={timeClass} required aria-label="Début" />
                                <span className="shrink-0 text-slate-400">à</span>
                                <input type="time" value={t.end} onChange={(e) => setTime(i, "end", e.target.value)} className={timeClass} required aria-label="Fin" />
                                <button
                                    type="button"
                                    aria-label="Retirer cet horaire"
                                    disabled={form.data.times.length === 1}
                                    onClick={() => form.setData("times", form.data.times.filter((_, j) => j !== i))}
                                    className="flex h-10 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                            {form.errors[`times.${i}.end`] && <p className="mt-1 text-sm text-red-600">{form.errors[`times.${i}.end`]}</p>}
                        </div>
                    ))}
                </div>
                {form.data.times.length < 12 && (
                    <button
                        type="button"
                        onClick={() => form.setData("times", [...form.data.times, { start: "", end: "" }])}
                        className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                        <Plus size={16} />
                        Ajouter un horaire
                    </button>
                )}
            </Field>

            <Field label="Familles par créneau" error={form.errors.capacity}>
                <input
                    type="number"
                    min={1}
                    max={20}
                    value={form.data.capacity}
                    onChange={(e) => form.setData("capacity", Number(e.target.value))}
                    className={inputClass}
                    required
                />
            </Field>

            <button
                type="submit"
                disabled={form.processing}
                className="w-full rounded-xl bg-blue-700 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
            >
                {form.processing ? "Création..." : "Créer les créneaux"}
            </button>
            <p className="text-xs leading-relaxed text-slate-500">Les créneaux qui existent déjà sont ignorés.</p>
        </form>
    );
}

function SlotRow({ slot }) {
    const booked = slot.bookings.length;
    const full = booked >= slot.capacity;

    const patch = (data) => router.patch(`/admin/visites/creneaux/${slot.id}`, data, { preserveScroll: true });
    const remove = () => {
        if (window.confirm(`Supprimer le créneau de ${slot.start} ?`)) {
            router.delete(`/admin/visites/creneaux/${slot.id}`, { preserveScroll: true });
        }
    };

    return (
        <li className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center ${slot.is_open ? "" : "bg-slate-50"}`}>
            <div className="w-32 shrink-0">
                <p className="font-bold text-slate-900">
                    {slot.start} - {slot.end}
                </p>
                <p className={`text-xs font-semibold ${!slot.is_open ? "text-slate-400" : full ? "text-amber-600" : "text-green-600"}`}>
                    {!slot.is_open ? "Fermé" : full ? "Complet" : `${slot.capacity - booked} place${slot.capacity - booked > 1 ? "s" : ""} libre${slot.capacity - booked > 1 ? "s" : ""}`}
                </p>
            </div>

            <div className="min-w-0 flex-1">
                {booked ? (
                    <ul className="flex flex-wrap gap-2">
                        {slot.bookings.map((b) => (
                            <li key={b.id}>
                                <a
                                    href={`/admin/visites?open=${b.id}`}
                                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-800 hover:bg-blue-100"
                                    title={b.phone}
                                >
                                    <Users size={13} />
                                    {b.name}
                                    <span className="text-blue-500">· {CYCLES[b.cycle]}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-sm text-slate-400">Aucune réservation</p>
                )}
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <div className="mr-2 flex items-center rounded-lg border border-slate-200" title="Familles par créneau">
                    <button
                        type="button"
                        aria-label="Réduire la capacité"
                        disabled={slot.capacity <= Math.max(1, booked)}
                        onClick={() => patch({ capacity: slot.capacity - 1 })}
                        className="flex h-9 w-8 items-center justify-center text-slate-500 hover:text-slate-900 disabled:opacity-30"
                    >
                        <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold text-slate-900">{slot.capacity}</span>
                    <button
                        type="button"
                        aria-label="Augmenter la capacité"
                        disabled={slot.capacity >= 20}
                        onClick={() => patch({ capacity: slot.capacity + 1 })}
                        className="flex h-9 w-8 items-center justify-center text-slate-500 hover:text-slate-900 disabled:opacity-30"
                    >
                        <Plus size={14} />
                    </button>
                </div>
                <button
                    type="button"
                    onClick={() => patch({ is_open: !slot.is_open })}
                    title={slot.is_open ? "Fermer aux réservations" : "Rouvrir aux réservations"}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                    {slot.is_open ? <LockOpen size={17} /> : <Lock size={17} />}
                </button>
                <button
                    type="button"
                    onClick={remove}
                    disabled={booked > 0}
                    title={booked ? "Des familles ont réservé ce créneau" : "Supprimer"}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </li>
    );
}
