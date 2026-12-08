import {
    AlertTriangle,
    CalendarClock,
    CheckCircle2,
    Clock,
    Eye,
    Globe,
    Plus,
    Receipt,
    RotateCcw,
    Save,
    Trash2,
    X,
} from "lucide-react";

import { Link, router, useForm } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";

import { CYCLE_KEYS, displayFees, formatAmount, scolarite } from "../../../lib/tarifs";

const UNIT_OPTIONS = {
    "": "Unique",
    jour: "/ jour",
    mois: "/ mois",
    trimestre: "/ trimestre",
    an: "/ an",
};

const clone = (value) => JSON.parse(JSON.stringify(value ?? {}));

export default function Index({ schedules = [], selected = null, units = [], nextYear = "" }) {
    const [data, setData] = useState(() => clone(selected?.data));
    const [cycle, setCycle] = useState("maternelle");
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState({});
    const [showNewYear, setShowNewYear] = useState(false);

    /* Recharger le formulaire quand on change d'année */
    useEffect(() => {
        setData(clone(selected?.data));
        setErrors({});
    }, [selected?.id]);

    const dirty = useMemo(
        () => JSON.stringify(data) !== JSON.stringify(selected?.data ?? {}),
        [data, selected]
    );

    /* Prévenir avant de quitter la page avec des changements non enregistrés */
    useEffect(() => {
        const onBeforeUnload = (e) => {
            if (dirty) {
                e.preventDefault();
                e.returnValue = "";
            }
        };
        window.addEventListener("beforeunload", onBeforeUnload);
        return () => window.removeEventListener("beforeunload", onBeforeUnload);
    }, [dirty]);

    if (!selected) {
        return <p className="text-slate-500">Aucune année scolaire.</p>;
    }

    const current = data.cycles?.[cycle] ?? { fees: [], installments: [], schedule: [] };

    const update = (field, value) =>
        setData((prev) => ({
            ...prev,
            cycles: { ...prev.cycles, [cycle]: { ...prev.cycles[cycle], [field]: value } },
        }));

    const updateRow = (field, index, key, value) =>
        update(
            field,
            current[field].map((row, i) => (i === index ? { ...row, [key]: value } : row))
        );

    const removeRow = (field, index) => update(field, current[field].filter((_, i) => i !== index));

    const save = () => {
        setSaving(true);
        router.put(
            `/admin/tarifs/${selected.id}`,
            { data },
            {
                preserveScroll: true,
                onError: (e) => setErrors(e),
                onSuccess: () => setErrors({}),
                onFinish: () => setSaving(false),
            }
        );
    };

    const publish = () => {
        if (dirty) {
            window.alert("Enregistrez d'abord vos modifications avant de publier.");
            return;
        }
        if (
            window.confirm(
                `Publier les tarifs ${selected.school_year} ? Ils remplaceront immédiatement ceux affichés sur le site.`
            )
        ) {
            router.patch(`/admin/tarifs/${selected.id}/publier`, {}, { preserveScroll: true });
        }
    };

    const destroy = () => {
        if (window.confirm(`Supprimer le brouillon ${selected.school_year} ? Cette action est définitive.`)) {
            router.delete(`/admin/tarifs/${selected.id}`);
        }
    };

    const err = (path) => errors[`data.cycles.${cycle}.${path}`];
    const cycleHasError = (key) => Object.keys(errors).some((k) => k.startsWith(`data.cycles.${key}.`));

    return (
        <div className="space-y-8 pb-28">
            {/* EN-TÊTE */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Tarifs et infos pratiques</h1>
                    <p className="mt-2 max-w-3xl text-slate-500">
                        Les montants, l'échéancier et les horaires saisis ici s'affichent automatiquement sur les
                        pages d'admission, la page Cycles et la FAQ de l'accueil.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowNewYear((v) => !v)}
                    className="inline-flex items-center gap-2 self-start rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                    <Plus size={17} />
                    Préparer une nouvelle année
                </button>
            </div>

            {showNewYear && <NewYearForm nextYear={nextYear} onClose={() => setShowNewYear(false)} />}

            {/* ANNÉES SCOLAIRES */}
            <div className="flex flex-wrap gap-2">
                {schedules.map((s) => (
                    <Link
                        key={s.id}
                        href={`/admin/tarifs?annee=${s.id}`}
                        preserveScroll
                        onBefore={() => !dirty || window.confirm("Des modifications ne sont pas enregistrées. Changer d'année quand même ?")}
                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                            s.id === selected.id
                                ? "bg-blue-700 text-white shadow-md shadow-blue-700/20"
                                : "bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50"
                        }`}
                    >
                        <span
                            className={`h-2 w-2 rounded-full ${s.is_published ? "bg-green-400" : "bg-slate-300"}`}
                        />
                        {s.school_year}
                        <span className={`text-xs font-medium ${s.id === selected.id ? "text-white/75" : "text-slate-400"}`}>
                            {s.is_published ? "En ligne" : "Brouillon"}
                        </span>
                    </Link>
                ))}
            </div>

            {/* STATUT DE L'ANNÉE */}
            {selected.is_published ? (
                <div className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-800">
                    <Globe size={20} className="mt-0.5 shrink-0" />
                    <p className="text-sm">
                        <strong>Année {selected.school_year} en ligne.</strong> Chaque enregistrement met le site à jour
                        immédiatement.
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-start gap-3 text-sm">
                        <Eye size={20} className="mt-0.5 shrink-0" />
                        <span>
                            <strong>Brouillon {selected.school_year} :</strong> pas encore visible sur le site.
                            Préparez les montants, enregistrez, puis publiez au moment voulu.
                        </span>
                    </p>
                    <div className="flex gap-2">
                        <button
                            type="button"
                            onClick={destroy}
                            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                        >
                            <Trash2 size={16} />
                            Supprimer
                        </button>
                        <button
                            type="button"
                            onClick={publish}
                            className="inline-flex items-center gap-1.5 rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            <Globe size={16} />
                            Publier sur le site
                        </button>
                    </div>
                </div>
            )}

            {/* ONGLETS DES CYCLES */}
            <div className="inline-flex rounded-2xl bg-slate-100 p-1.5">
                {CYCLE_KEYS.map((key) => (
                    <button
                        key={key}
                        type="button"
                        onClick={() => setCycle(key)}
                        className={`relative rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                            cycle === key ? "bg-white text-blue-800 shadow-sm" : "text-slate-600 hover:text-slate-900"
                        }`}
                    >
                        {data.cycles?.[key]?.label ?? key}
                        {cycleHasError(key) && (
                            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
                        )}
                    </button>
                ))}
            </div>

            <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
                {/* ÉDITION */}
                <div className="space-y-6">
                    {/* FRAIS */}
                    <Panel
                        icon={Receipt}
                        title="Frais et services"
                        action={
                            <AddButton
                                onClick={() =>
                                    update("fees", [
                                        ...current.fees,
                                        { key: "", title: "", amount: 0, unit: "", description: "" },
                                    ])
                                }
                            >
                                Ajouter un frais
                            </AddButton>
                        }
                    >
                        <div className="space-y-4">
                            {current.fees.map((fee, i) => (
                                <div key={i} className="rounded-2xl border border-slate-200 p-4">
                                    <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_0.9fr_auto]">
                                        <Input
                                            label="Intitulé"
                                            value={fee.title}
                                            error={err(`fees.${i}.title`)}
                                            onChange={(v) => updateRow("fees", i, "title", v)}
                                        />
                                        <AmountInput
                                            label="Montant"
                                            value={fee.amount}
                                            error={err(`fees.${i}.amount`)}
                                            onChange={(v) => updateRow("fees", i, "amount", v)}
                                        />
                                        <label className="block">
                                            <span className="mb-1.5 block text-xs font-semibold text-slate-600">Unité</span>
                                            <select
                                                value={fee.unit ?? ""}
                                                onChange={(e) => updateRow("fees", i, "unit", e.target.value)}
                                                className="admin-input py-2.5"
                                            >
                                                {units.map((u) => (
                                                    <option key={u} value={u}>
                                                        {UNIT_OPTIONS[u] ?? u}
                                                    </option>
                                                ))}
                                            </select>
                                        </label>
                                        <RemoveButton
                                            label={`Retirer ${fee.title || "ce frais"}`}
                                            disabled={fee.key === "scolarite"}
                                            onClick={() => removeRow("fees", i)}
                                        />
                                    </div>
                                    <div className="mt-3">
                                        <Input
                                            label="Description (facultatif)"
                                            value={fee.description}
                                            error={err(`fees.${i}.description`)}
                                            onChange={(v) => updateRow("fees", i, "description", v)}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Panel>

                    {/* ÉCHÉANCIER */}
                    <Panel
                        icon={CalendarClock}
                        title="Échéancier de la scolarité"
                        action={
                            current.installments.length < 6 && (
                                <AddButton
                                    onClick={() =>
                                        update("installments", [
                                            ...current.installments,
                                            { label: `Tranche ${current.installments.length + 1}`, due: "", amount: 0 },
                                        ])
                                    }
                                >
                                    Ajouter une tranche
                                </AddButton>
                            )
                        }
                    >
                        <div className="space-y-3">
                            {current.installments.map((row, i) => (
                                <div key={i} className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
                                    <Input
                                        label="Nom"
                                        value={row.label}
                                        error={err(`installments.${i}.label`)}
                                        onChange={(v) => updateRow("installments", i, "label", v)}
                                    />
                                    <Input
                                        label="Échéance"
                                        placeholder="Fin novembre"
                                        value={row.due}
                                        error={err(`installments.${i}.due`)}
                                        onChange={(v) => updateRow("installments", i, "due", v)}
                                    />
                                    <AmountInput
                                        label="Montant"
                                        value={row.amount}
                                        error={err(`installments.${i}.amount`)}
                                        onChange={(v) => updateRow("installments", i, "amount", v)}
                                    />
                                    <RemoveButton label={`Retirer ${row.label}`} onClick={() => removeRow("installments", i)} />
                                </div>
                            ))}
                        </div>

                        <InstallmentsCheck fees={current.fees} installments={current.installments} />
                    </Panel>

                    {/* HORAIRES */}
                    <Panel
                        icon={Clock}
                        title="Horaires"
                        action={
                            current.schedule.length < 8 && (
                                <AddButton onClick={() => update("schedule", [...current.schedule, ""])}>
                                    Ajouter une ligne
                                </AddButton>
                            )
                        }
                    >
                        <div className="space-y-3">
                            {current.schedule.map((line, i) => (
                                <div key={i} className="flex items-end gap-3">
                                    <div className="flex-1">
                                        <Input
                                            label={`Ligne ${i + 1}`}
                                            placeholder="Lundi au jeudi : 7h30 à 14h00"
                                            value={line}
                                            error={err(`schedule.${i}`)}
                                            onChange={(v) =>
                                                update(
                                                    "schedule",
                                                    current.schedule.map((l, j) => (j === i ? v : l))
                                                )
                                            }
                                        />
                                    </div>
                                    <RemoveButton
                                        label={`Retirer la ligne ${i + 1}`}
                                        onClick={() => update("schedule", current.schedule.filter((_, j) => j !== i))}
                                    />
                                </div>
                            ))}
                        </div>
                    </Panel>
                </div>

                {/* APERÇU */}
                <aside className="xl:sticky xl:top-6 xl:self-start">
                    <Preview cycle={current} schoolYear={selected.school_year} />
                </aside>
            </div>

            {/* BARRE D'ENREGISTREMENT */}
            <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur lg:left-72">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
                    <p className={`flex items-center gap-2 text-sm ${dirty ? "font-semibold text-amber-700" : "text-slate-500"}`}>
                        {dirty ? <AlertTriangle size={17} /> : <CheckCircle2 size={17} className="text-green-600" />}
                        {dirty ? "Modifications non enregistrées" : "Tout est enregistré"}
                    </p>

                    <div className="flex gap-2">
                        {dirty && (
                            <button
                                type="button"
                                onClick={() => {
                                    setData(clone(selected.data));
                                    setErrors({});
                                }}
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                            >
                                <RotateCcw size={16} />
                                Annuler
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={save}
                            disabled={!dirty || saving}
                            className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Save size={16} />
                            {saving ? "Enregistrement..." : selected.is_published ? "Enregistrer et mettre en ligne" : "Enregistrer le brouillon"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/*
|--------------------------------------------------------------------------
| Aperçu en direct, tel que les parents le verront
|--------------------------------------------------------------------------
*/

function Preview({ cycle, schoolYear }) {
    const fees = displayFees(cycle.fees.filter((f) => f.title));

    return (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Eye size={16} />
                    Aperçu sur le site
                </p>
                <span className="text-xs text-slate-400">{cycle.label} · {schoolYear}</span>
            </div>

            <div className="space-y-5 bg-slate-50/60 p-5">
                <div className="grid grid-cols-2 gap-3">
                    {fees.map((fee, i) => {
                        const Icon = fee.icon;
                        return (
                            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4">
                                <Icon size={18} className="text-blue-700" />
                                <p className="mt-2 text-xs font-semibold text-slate-600">{fee.title}</p>
                                <p className="mt-0.5 text-sm font-bold text-blue-800">{fee.amountLabel}</p>
                            </div>
                        );
                    })}
                </div>

                {cycle.installments.length > 0 && (
                    <div>
                        <p className="text-xs font-semibold text-slate-500">Échéancier</p>
                        <ul className="mt-2 space-y-1.5 text-sm">
                            {cycle.installments.map((row, i) => (
                                <li key={i} className="flex justify-between gap-3">
                                    <span className="text-slate-700">
                                        {row.label}
                                        {row.due && <span className="text-slate-400"> · {row.due}</span>}
                                    </span>
                                    <span className="font-semibold text-slate-900">{formatAmount(row.amount)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {cycle.schedule.filter(Boolean).length > 0 && (
                    <div>
                        <p className="text-xs font-semibold text-slate-500">Horaires</p>
                        <ul className="mt-2 space-y-1 text-sm text-slate-700">
                            {cycle.schedule.filter(Boolean).map((line, i) => (
                                <li key={i}>{line}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

/* Vérifie que la somme des tranches correspond à la scolarité annuelle */
function InstallmentsCheck({ fees, installments }) {
    if (!installments.length) {
        return null;
    }

    const total = installments.reduce((sum, row) => sum + (Number(row.amount) || 0), 0);
    const expected = Number(scolarite(fees)?.amount) || 0;
    const ok = total === expected;

    return (
        <p
            className={`mt-5 flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                ok ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-900"
            }`}
        >
            {ok ? <CheckCircle2 size={17} className="mt-0.5 shrink-0" /> : <AlertTriangle size={17} className="mt-0.5 shrink-0" />}
            {ok
                ? `Le total des tranches (${formatAmount(total)}) correspond à la scolarité annuelle.`
                : `Le total des tranches (${formatAmount(total)}) ne correspond pas à la scolarité annuelle (${formatAmount(expected)}).`}
        </p>
    );
}

function NewYearForm({ nextYear, onClose }) {
    const { data, setData, post, processing, errors } = useForm({ school_year: nextYear });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                post("/admin/tarifs", { onSuccess: onClose });
            }}
            className="flex flex-col gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:flex-row sm:items-end"
        >
            <div className="flex-1">
                <Input
                    label="Année scolaire à préparer"
                    value={data.school_year}
                    placeholder="2027-2028"
                    error={errors.school_year}
                    onChange={(v) => setData("school_year", v)}
                />
                <p className="mt-2 text-xs text-slate-500">
                    Elle est créée en brouillon, en copiant les tarifs actuellement en ligne.
                </p>
            </div>
            <div className="flex gap-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-white"
                >
                    <X size={16} />
                    Annuler
                </button>
                <button
                    type="submit"
                    disabled={processing}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
                >
                    <Plus size={16} />
                    Créer le brouillon
                </button>
            </div>
        </form>
    );
}

/*
|--------------------------------------------------------------------------
| Petits composants de formulaire
|--------------------------------------------------------------------------
*/

function Panel({ icon: Icon, title, action, children }) {
    return (
        <section className="rounded-3xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                    <Icon size={20} className="text-blue-700" />
                    {title}
                </h2>
                {action}
            </div>
            {children}
        </section>
    );
}

function Input({ label, value, onChange, error, placeholder }) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}</span>
            <input
                type="text"
                value={value ?? ""}
                placeholder={placeholder}
                onChange={(e) => onChange(e.target.value)}
                className={`admin-input py-2.5 ${error ? "border-red-400" : ""}`}
            />
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}

function AmountInput({ label, value, onChange, error }) {
    return (
        <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-slate-600">{label}</span>
            <div className="relative">
                <input
                    type="text"
                    inputMode="numeric"
                    value={value === 0 || value ? new Intl.NumberFormat("fr-FR").format(Number(value)) : ""}
                    onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, "");
                        onChange(digits === "" ? 0 : Number(digits));
                    }}
                    className={`admin-input py-2.5 pr-16 ${error ? "border-red-400" : ""}`}
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-slate-400">
                    FCFA
                </span>
            </div>
            {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
        </label>
    );
}

function AddButton({ onClick, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
        >
            <Plus size={16} />
            {children}
        </button>
    );
}

function RemoveButton({ label, onClick, disabled }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            title={disabled ? "La scolarité annuelle ne peut pas être retirée" : label}
            className="flex h-11 w-11 items-center justify-center self-end rounded-xl text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-slate-400"
        >
            <Trash2 size={18} />
        </button>
    );
}
