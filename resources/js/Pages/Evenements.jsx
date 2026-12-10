import { useState } from "react";
import PageHero from "../Components/PageHero";

import { CalendarDays, History } from "lucide-react";

import EventCard from "../Components/EventCard";
import { t } from "../lib/i18n";

export default function Evenements({
    evenementsAVenir = [],
    evenementsPasses = [],
}) {
    // On ouvre l'onglet « À venir » s'il y a des événements, sinon « Passés ».
    const [tab, setTab] = useState(
        evenementsAVenir.length > 0 || evenementsPasses.length === 0
            ? "upcoming"
            : "past",
    );

    const tabs = [
        {
            id: "upcoming",
            label: t("À venir"),
            icon: CalendarDays,
            count: evenementsAVenir.length,
        },
        {
            id: "past",
            label: t("Passés"),
            icon: History,
            count: evenementsPasses.length,
        },
    ];

    const events = tab === "upcoming" ? evenementsAVenir : evenementsPasses;

    return (
        <div className="bg-paper">
            {/* HERO */}
            <PageHero
                title={t("Événements")}
                description={t(
                    "Fêtes, cérémonies, sorties et rencontres : retrouvez les prochains rendez-vous de l'établissement et revivez les moments forts passés."
                )}
            />

            <section className="py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* ONGLETS */}
                    <div
                        role="tablist"
                        aria-label={t("Filtrer les événements")}
                        className="mb-10 inline-flex rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm"
                    >
                        {tabs.map(({ id, label, icon: Icon, count }) => {
                            const active = tab === id;

                            return (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    id={`tab-${id}`}
                                    aria-selected={active}
                                    aria-controls="evenements-panel"
                                    onClick={() => setTab(id)}
                                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                                        active
                                            ? "bg-blue-700 text-white shadow"
                                            : "text-slate-600 hover:bg-slate-100"
                                    }`}
                                >
                                    <Icon size={17} />
                                    {label}
                                    <span
                                        className={`rounded-full px-2 py-0.5 text-xs ${
                                            active
                                                ? "bg-white/20"
                                                : "bg-slate-100 text-slate-500"
                                        }`}
                                    >
                                        {count}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* LISTE */}
                    <div
                        id="evenements-panel"
                        role="tabpanel"
                        aria-labelledby={`tab-${tab}`}
                    >
                        {events.length === 0 ? (
                            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                                <CalendarDays
                                    size={42}
                                    className="mx-auto mb-4 text-slate-300"
                                />

                                <h2 className="text-lg text-blue-900">
                                    {tab === "upcoming"
                                        ? t("Aucun événement programmé pour le moment")
                                        : t("Aucun événement passé à afficher")}
                                </h2>

                                <p className="mt-2 text-slate-500">
                                    {tab === "upcoming"
                                        ? t("Les prochains rendez-vous de l'établissement apparaîtront ici.")
                                        : t("Les souvenirs des événements organisés apparaîtront ici.")}
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
                                {events.map((event) => (
                                    <EventCard
                                        key={event.id}
                                        event={event}
                                        upcoming={tab === "upcoming"}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
