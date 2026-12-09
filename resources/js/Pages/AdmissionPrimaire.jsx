import {
    ArrowRight,
    CalendarDays,
    ShieldCheck,
    GraduationCap,
    BadgeCheck,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import FeesGrid from "../Components/FeesGrid";

import { AdmissionDetails } from "../Components/AdmissionSections";
import { t, lp } from "../lib/i18n";

export default function AdmissionsPrimaire() {


    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-linear-to-br from-green-900 via-green-800 to-green-700 text-white">

                {/* Décoration arrière-plan */}
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-green-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* Texte */}
                        <div>


                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                                {t("Construire aujourd'hui")}

                                <span className="block text-green-100">
                                    {t("les bases de demain")}
                                </span>
                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-green-50 sm:text-xl">
                                {t(
                                    "Découvrez toutes les informations nécessaires pour préparer l'admission de votre enfant au cycle primaire du Complexe Scolaire Bilingue E.M.G.E."
                                )}
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">

                                <Link
                                    href={lp("/preinscription")}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-green-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50"
                                >
                                    {t("Se préinscrire")}
                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    href={lp("/visite")}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-6 py-3 font-bold text-white transition-all hover:bg-white/10"
                                >
                                    <CalendarDays size={18} />
                                    {t("Planifier une visite")}
                                </Link>

                            </div>
                        </div>

                        {/* Cartes statistiques */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">
                                    6-11
                                </p>

                                <p className="text-green-100">
                                    {t("Âge indicatif")}
                                </p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">
                                    6
                                </p>

                                <p className="text-green-100">
                                    {t("Niveaux du primaire")}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <ShieldCheck
                                    className="mb-3"
                                    size={34}
                                />

                                <p className="font-bold">
                                    {t("Cadre structuré")}
                                </p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <BadgeCheck
                                    className="mb-3"
                                    size={34}
                                />

                                <p className="font-bold">
                                    {t("Suivi pédagogique")}
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* ================= NIVEAUX ================= */}
            <section className="bg-green-50 py-10 sm:py-12">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                        {["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"].map(
                            (level) => (
                                <div
                                    key={level}
                                    className="card-lift overflow-hidden [--accent:var(--color-green-500)] rounded-xl border border-green-100 bg-white p-5 text-center"
                                >
                                    <GraduationCap
                                        className="mx-auto mb-2 text-green-600"
                                        size={25}
                                    />

                                    <p className="font-bold text-gray-900">
                                        {level}
                                    </p>
                                </div>
                            )
                        )}

                    </div>

                </div>
            </section>

            {/* ================= FRAIS ================= */}
            <section className="bg-white py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">


                        <h2 className="mb-4 text-4xl text-blue-950">
                            {t("Frais et services")}
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            {t(
                                "Une présentation claire des principaux frais liés à la scolarisation au cycle primaire."
                            )}
                        </p>

                    </div>

                    <FeesGrid cycle="primaire" theme="green" />

                </div>
            </section>

            <AdmissionDetails cycle="primaire" />

        </div>
    );
}