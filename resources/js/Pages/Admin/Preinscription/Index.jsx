import {
    Download,
    FileText,
    Inbox,
    KanbanSquare,
    List,
    Mail,
    MessageCircle,
    Paperclip,
    Phone,
    Search,
    Trash2,
    X,
} from "lucide-react";
import { router, useForm } from "@inertiajs/react";
import { useEffect, useMemo, useState } from "react";

/*
|--------------------------------------------------------------------------
| Admin > Préinscriptions : pipeline des dossiers
|--------------------------------------------------------------------------
| Une colonne par statut. On fait glisser une carte pour changer son statut,
| ou on l'ouvre pour voir les pièces, l'historique et écrire à la famille.
*/

const CYCLES = { maternelle: "Maternelle", primaire: "Primaire", college: "Collège" };

const TONES = {
    pending: { dot: "bg-slate-400", head: "bg-slate-100 text-slate-700", ring: "ring-slate-300" },
    contacted: { dot: "bg-blue-600", head: "bg-blue-50 text-blue-800", ring: "ring-blue-300" },
    incomplete: { dot: "bg-amber-500", head: "bg-amber-50 text-amber-800", ring: "ring-amber-300" },
    accepted: { dot: "bg-green-500", head: "bg-green-50 text-green-800", ring: "ring-green-300" },
    rejected: { dot: "bg-red-400", head: "bg-red-50 text-red-700", ring: "ring-red-300" },
};

const shortDate = (value) =>
    value ? new Date(value).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) : "";
const longDate = (value) =>
    value
        ? new Date(value).toLocaleString("fr-FR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })
        : "";

export default function Index({ dossiers = [], statuses = {}, filters = {}, selected = null, stats = {} }) {
    const [view, setView] = useState("pipeline");
    const [search, setSearch] = useState(filters.search ?? "");
    const [dragging, setDragging] = useState(null);
    const [pendingMove, setPendingMove] = useState(null);

    /* Recherche avec un léger délai */
    useEffect(() => {
        if (search === (filters.search ?? "")) return undefined;
        const id = setTimeout(() => reload({ search: search || undefined }), 350);
        return () => clearTimeout(id);
    }, [search]);

    const reload = (changes) =>
        router.get("/admin/preinscriptions", { ...filters, ...changes }, { preserveState: true, preserveScroll: true, replace: true });

    const open = (id) => reload({ open: id });
    const close = () => reload({ open: undefined });

    const columns = useMemo(() => {
        const grouped = Object.fromEntries(Object.keys(statuses).map((s) => [s, []]));
        dossiers.forEach((d) => grouped[d.status]?.push(d));
        return grouped;
    }, [dossiers, statuses]);

    const move = (dossier, status) => {
        if (!dossier || dossier.status === status) return;
        // « Pièces manquantes » demande un message à la famille : on ouvre la fiche.
        if (status === "incomplete") {
            setPendingMove({ id: dossier.id, status });
            open(dossier.id);
            return;
        }
        router.patch(`/admin/preinscriptions/${dossier.id}/status`, { status }, { preserveScroll: true, preserveState: true });
    };

    return (
        <div className="space-y-6">
            {/* EN-TÊTE */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Préinscriptions</h1>
                    <p className="mt-2 text-slate-500">
                        {stats.total ?? 0} dossier{(stats.total ?? 0) > 1 ? "s" : ""} au total, dont {stats.this_week ?? 0} cette
                        semaine. Faites glisser une carte pour changer son statut.
                    </p>
                </div>
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                    <ViewButton active={view === "pipeline"} onClick={() => setView("pipeline")} icon={KanbanSquare} label="Pipeline" />
                    <ViewButton active={view === "list"} onClick={() => setView("list")} icon={List} label="Liste" />
                </div>
            </div>

            {/* FILTRES */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher un numéro, un élève, un parent, un téléphone..."
                        className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 outline-none transition-colors focus:border-blue-500 pl-11 pr-4"
                    />
                </div>
                <select
                    value={filters.cycle ?? ""}
                    onChange={(e) => reload({ cycle: e.target.value || undefined })}
                    className="w-full rounded-xl border-2 border-slate-200 bg-white py-3 outline-none transition-colors focus:border-blue-500 px-4 sm:w-56"
                >
                    <option value="">Tous les cycles</option>
                    {Object.entries(CYCLES).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
            </div>

            {dossiers.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 p-16 text-center text-slate-500">
                    <Inbox size={36} className="mx-auto mb-3 text-slate-400" />
                    Aucun dossier ne correspond à votre recherche.
                </div>
            ) : view === "pipeline" ? (
                <div className="-mx-2 flex gap-4 overflow-x-auto px-2 pb-4">
                    {Object.entries(statuses).map(([status, label]) => (
                        <section
                            key={status}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => {
                                move(dragging, status);
                                setDragging(null);
                            }}
                            className={`flex w-72 shrink-0 flex-col rounded-2xl bg-slate-50 p-3 transition ${
                                dragging && dragging.status !== status ? `ring-2 ring-dashed ${TONES[status].ring}` : ""
                            }`}
                        >
                            <header className={`mb-3 flex items-center justify-between rounded-xl px-3 py-2 ${TONES[status].head}`}>
                                <span className="flex items-center gap-2 text-sm font-bold">
                                    <span className={`h-2.5 w-2.5 rounded-full ${TONES[status].dot}`} />
                                    {label}
                                </span>
                                <span className="text-sm font-semibold">{columns[status].length}</span>
                            </header>

                            <div className="flex min-h-24 flex-col gap-3">
                                {columns[status].map((dossier) => (
                                    <DossierCard
                                        key={dossier.id}
                                        dossier={dossier}
                                        onOpen={() => open(dossier.id)}
                                        onDragStart={() => setDragging(dossier)}
                                        onDragEnd={() => setDragging(null)}
                                    />
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            ) : (
                <ListView dossiers={dossiers} statuses={statuses} onOpen={open} />
            )}

            {selected && (
                <DossierPanel
                    key={selected.id}
                    dossier={selected}
                    statuses={statuses}
                    presetStatus={pendingMove?.id === selected.id ? pendingMove.status : null}
                    onClose={() => {
                        setPendingMove(null);
                        close();
                    }}
                />
            )}
        </div>
    );
}

function ViewButton({ active, onClick, icon: Icon, label }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                active ? "bg-white text-blue-800 shadow-sm" : "text-slate-600 hover:text-slate-900"
            }`}
        >
            <Icon size={16} />
            {label}
        </button>
    );
}

function DossierCard({ dossier, onOpen, onDragStart, onDragEnd }) {
    return (
        <button
            type="button"
            draggable
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
            onClick={onOpen}
            className="group cursor-grab rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md active:cursor-grabbing"
        >
            <p className="text-xs font-semibold text-slate-400">{dossier.reference}</p>
            <p className="mt-1 font-bold text-slate-900 group-hover:text-blue-800">{dossier.student_name}</p>
            <p className="text-sm text-slate-500">
                {CYCLES[dossier.cycle]} · {dossier.class_level}
            </p>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                <span className="truncate">{dossier.parent_name}</span>
                <span className="flex shrink-0 items-center gap-2">
                    {dossier.documents_count > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5">
                            <Paperclip size={12} />
                            {dossier.documents_count}
                        </span>
                    )}
                    {shortDate(dossier.created_at)}
                </span>
            </div>
        </button>
    );
}

function ListView({ dossiers, statuses, onOpen }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <tr>
                        {["Dossier", "Élève", "Classe", "Responsable", "Statut", "Reçu le"].map((h) => (
                            <th key={h} className="px-4 py-3">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {dossiers.map((d) => (
                        <tr key={d.id} onClick={() => onOpen(d.id)} className="cursor-pointer transition hover:bg-blue-50/50">
                            <td className="px-4 py-3 font-semibold text-slate-500">{d.reference}</td>
                            <td className="px-4 py-3 font-bold text-slate-900">{d.student_name}</td>
                            <td className="px-4 py-3 text-slate-600">
                                {CYCLES[d.cycle]} · {d.class_level}
                            </td>
                            <td className="px-4 py-3 text-slate-600">
                                {d.parent_name}
                                <span className="block text-xs text-slate-400">{d.phone}</span>
                            </td>
                            <td className="px-4 py-3">
                                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${TONES[d.status]?.head}`}>
                                    <span className={`h-2 w-2 rounded-full ${TONES[d.status]?.dot}`} />
                                    {statuses[d.status]}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-slate-500">{shortDate(d.created_at)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

/*
|--------------------------------------------------------------------------
| Fiche d'un dossier (panneau latéral)
|--------------------------------------------------------------------------
*/

function DossierPanel({ dossier, statuses, presetStatus, onClose }) {
    const form = useForm({
        status: presetStatus ?? dossier.status,
        parent_message: dossier.parent_message ?? "",
        admin_note: dossier.admin_note ?? "",
    });

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, []);

    const save = (e) => {
        e.preventDefault();
        form.patch(`/admin/preinscriptions/${dossier.id}/status`, { preserveScroll: true, preserveState: true });
    };

    const destroy = () => {
        if (window.confirm(`Supprimer définitivement le dossier ${dossier.reference} et ses pièces ?`)) {
            router.delete(`/admin/preinscriptions/${dossier.id}`);
        }
    };

    const phoneDigits = String(dossier.phone ?? "").replace(/\D/g, "");

    return (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={`Dossier ${dossier.reference}`}>
            <button type="button" aria-label="Fermer" onClick={onClose} className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" />

            <div className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white shadow-2xl">
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white px-6 py-5">
                    <div>
                        <p className="text-sm font-semibold text-slate-400">{dossier.reference}</p>
                        <h2 className="text-2xl font-bold text-slate-900">{dossier.student_name}</h2>
                        <p className="text-slate-500">
                            {CYCLES[dossier.cycle]} · {dossier.class_level}
                            {dossier.birth_date && ` · né(e) le ${new Date(dossier.birth_date).toLocaleDateString("fr-FR")}`}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fermer la fiche"
                        className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-8 px-6 py-6">
                    {/* RESPONSABLE */}
                    <section>
                        <h3 className="text-sm font-semibold text-slate-500">Responsable</h3>
                        <p className="mt-1 text-lg font-bold text-slate-900">{dossier.parent_name}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <ContactLink href={`tel:${phoneDigits}`} icon={Phone} label={dossier.phone} />
                            {phoneDigits && (
                                <ContactLink href={`https://wa.me/${phoneDigits}`} icon={MessageCircle} label="WhatsApp" external />
                            )}
                            {dossier.email && <ContactLink href={`mailto:${dossier.email}`} icon={Mail} label={dossier.email} />}
                        </div>
                        {dossier.message && (
                            <blockquote className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
                                {dossier.message}
                            </blockquote>
                        )}
                    </section>

                    {/* PIÈCES */}
                    <section>
                        <h3 className="text-sm font-semibold text-slate-500">Pièces du dossier</h3>
                        {dossier.documents.length ? (
                            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
                                {dossier.documents.map((doc) => (
                                    <li key={doc.id} className="flex items-center gap-3 px-4 py-3">
                                        <FileText size={18} className="shrink-0 text-blue-600" />
                                        <div className="min-w-0 flex-1">
                                            <p className="font-semibold text-slate-900">{doc.label}</p>
                                            <p className="truncate text-xs text-slate-500">
                                                {doc.name} · {Math.max(1, Math.round(doc.size / 1024))} Ko · {shortDate(doc.uploaded_at)}
                                            </p>
                                        </div>
                                        <a
                                            href={doc.url}
                                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                                        >
                                            <Download size={15} />
                                            Télécharger
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-2 text-sm text-slate-500">Aucune pièce jointe pour le moment.</p>
                        )}
                    </section>

                    {/* DÉCISION */}
                    <form onSubmit={save} className="space-y-5 rounded-2xl border border-slate-200 p-5">
                        <div>
                            <span className="text-sm font-semibold text-slate-700">Statut</span>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {Object.entries(statuses).map(([value, label]) => (
                                    <button
                                        key={value}
                                        type="button"
                                        onClick={() => form.setData("status", value)}
                                        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-inset transition ${
                                            form.data.status === value
                                                ? `${TONES[value].head} ${TONES[value].ring} ring-2`
                                                : "text-slate-600 ring-slate-200 hover:bg-slate-50"
                                        }`}
                                    >
                                        <span className={`h-2 w-2 rounded-full ${TONES[value].dot}`} />
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <label className="block">
                            <span className="text-sm font-semibold text-slate-700">
                                Message à la famille {form.data.status === "incomplete" && <span className="text-amber-600">(obligatoire)</span>}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                                Visible sur sa page de suivi et repris dans l'e-mail envoyé.
                            </span>
                            <textarea
                                rows={3}
                                value={form.data.parent_message}
                                onChange={(e) => form.setData("parent_message", e.target.value)}
                                placeholder={
                                    form.data.status === "incomplete"
                                        ? "Ex. Merci d'envoyer l'acte de naissance et le dernier bulletin."
                                        : "Facultatif"
                                }
                                className="admin-input mt-2 resize-y"
                            />
                            {form.errors.parent_message && <span className="mt-1 block text-sm text-red-600">{form.errors.parent_message}</span>}
                        </label>

                        <label className="block">
                            <span className="text-sm font-semibold text-slate-700">Note interne</span>
                            <span className="mt-0.5 block text-xs text-slate-500">Visible uniquement par l'administration.</span>
                            <textarea
                                rows={3}
                                value={form.data.admin_note}
                                onChange={(e) => form.setData("admin_note", e.target.value)}
                                className="admin-input mt-2 resize-y"
                            />
                        </label>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                                type="button"
                                onClick={destroy}
                                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                            >
                                <Trash2 size={16} />
                                Supprimer
                            </button>
                            <button
                                type="submit"
                                disabled={form.processing || !form.isDirty}
                                className="rounded-full bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-40"
                            >
                                {form.processing ? "Enregistrement..." : "Enregistrer"}
                            </button>
                        </div>
                    </form>

                    {/* HISTORIQUE */}
                    <section>
                        <h3 className="text-sm font-semibold text-slate-500">Historique</h3>
                        <ol className="mt-4 space-y-4 border-l-2 border-slate-100 pl-5">
                            {dossier.events.map((event, i) => (
                                <li key={i} className="relative">
                                    <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-white" />
                                    <p className="text-sm font-semibold text-slate-900">{historyTitle(event)}</p>
                                    <p className="text-xs text-slate-400">
                                        {longDate(event.date)}
                                        {event.user && ` · ${event.user}`}
                                    </p>
                                    {event.message && <p className="mt-1 text-sm text-slate-600">{event.message}</p>}
                                </li>
                            ))}
                        </ol>
                    </section>

                </div>
            </div>
        </div>
    );
}

function historyTitle(event) {
    if (event.type === "created") return "Demande reçue";
    if (event.type === "documents") return "Pièces ajoutées par la famille";
    if (event.type === "message") return "Message à la famille modifié";
    return event.from ? `${event.from} → ${event.to}` : `Statut : ${event.to}`;
}

function ContactLink({ href, icon: Icon, label, external }) {
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-800"
        >
            <Icon size={15} />
            {label}
        </a>
    );
}
