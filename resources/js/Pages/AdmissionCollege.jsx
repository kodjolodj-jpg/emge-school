import {
    GraduationCap,
    CheckCircle,
    ArrowRight,
    CalendarDays,
    ShieldCheck,
    Trophy,
    BadgeCheck,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import FeesGrid from "../Components/FeesGrid";

import { AdmissionDetails } from "../Components/AdmissionSections";
import { t, lp } from "../lib/i18n";

export default function AdmissionsCollege() {


    return (
        <div className="bg-white">

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-linear-to-br from-indigo-900 via-indigo-800 to-blue-800 text-white">

                {/* Décorations */}
                <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

                <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        {/* TEXTE HERO */}
                        <div>


                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">

                                {t("Grandir, apprendre")}

                                <span className="block text-indigo-200">
                                    {t("et préparer son avenir")}
                                </span>

                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-indigo-100 sm:text-xl">

                                {t(
                                    "Découvrez les conditions d'admission, les frais, les documents requis et toutes les informations nécessaires pour intégrer le cycle collège du Complexe Scolaire Bilingue E.M.G.E."
                                )}

                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">

                                <Link
                                    href={lp("/preinscription")}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-indigo-50"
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


                        {/* CARTES HERO */}
                        <div className="grid grid-cols-2 gap-4">

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <p className="mb-2 text-4xl font-bold">
                                    11-15
                                </p>

                                <p className="text-indigo-100">
                                    {t("Âge indicatif")}
                                </p>

                            </div>


                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">

                                <p className="mb-2 text-4xl font-bold">
                                    4
                                </p>

                                <p className="text-indigo-100">
                                    {t("Niveaux du collège")}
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
                                    {t("Suivi personnalisé")}
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= NIVEAUX ================= */}
            <section className="bg-indigo-50 py-10 sm:py-12">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

                        {["6ème", "5ème", "4ème", "3ème"].map((level) => (

                            <div
                                key={level}
                                className="card-lift overflow-hidden [--accent:var(--color-indigo-500)] group rounded-2xl border border-indigo-100 bg-white p-6 text-center"
                            >

                                <GraduationCap
                                    className="mx-auto mb-3 text-indigo-600 transition-transform group-hover:scale-110"
                                    size={30}
                                />

                                <p className="text-xl font-bold text-gray-900">
                                    {level}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= INTRODUCTION ================= */}
            <section className="bg-white py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        <div>


                            <h2 className="mb-6 text-4xl text-blue-950">
                                {t("Une étape importante dans le parcours scolaire")}
                            </h2>

                            <p className="mb-5 text-lg leading-relaxed text-gray-600">

                                {t(
                                    "Le collège accompagne progressivement l'élève vers davantage d'autonomie, de responsabilité et de rigueur dans son travail."
                                )}

                            </p>

                            <p className="leading-relaxed text-gray-600">

                                {t(
                                    "Notre objectif est de permettre à chaque élève de consolider ses acquis, développer de nouvelles compétences et construire progressivement son projet académique."
                                )}

                            </p>

                        </div>


                        <div className="rounded-3xl bg-linear-to-br from-indigo-50 to-indigo-100 p-8 lg:p-10">

                            <Trophy
                                className="mb-5 text-indigo-600"
                                size={45}
                            />

                            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                {t("Vers la réussite")}
                            </h3>

                            <p className="mb-6 leading-relaxed text-gray-700">

                                {t(
                                    "L'accompagnement pédagogique ne se limite pas aux résultats scolaires. Nous encourageons également l'autonomie, la curiosité, la responsabilité et l'esprit d'initiative."
                                )}

                            </p>

                            <div className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">

                                <CheckCircle
                                    className="shrink-0 text-indigo-600"
                                    size={22}
                                />

                                <span className="font-medium text-gray-700">
                                    {t("Accompagnement académique et personnel")}
                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= FRAIS ================= */}
            <section className="bg-paper py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">


                        <h2 className="mb-4 text-4xl text-blue-950">
                            {t("Frais et services")}
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">

                            {t(
                                "Retrouvez les principaux frais associés à l'inscription et à la scolarité au collège."
                            )}

                        </p>

                    </div>


                    <FeesGrid cycle="college" theme="indigo" />

                </div>

            </section>

            <AdmissionDetails cycle="college" />

        </div>
    );
}