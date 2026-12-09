import {
    ArrowRight,
    CalendarDays,
    ShieldCheck,
    BadgeCheck,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import FeesGrid from "../Components/FeesGrid";
import { AdmissionDetails } from "../Components/AdmissionSections";
import { t, lp } from "../lib/i18n";

export default function AdmissionsMaternelle() {


    return (
        <div className="bg-white">

            {/* HERO */}
            <section className="relative overflow-hidden bg-linear-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
                <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-blue-300/20 blur-3xl" />

                <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                        <div>

                            <h1 className="mb-6 text-4xl leading-tight sm:text-5xl lg:text-6xl">
                                {t("Offrez à votre enfant")}
                                <span className="block text-blue-100">
                                    {t("un excellent départ")}
                                </span>
                            </h1>

                            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-blue-50 sm:text-xl">
                                {t(
                                    "Découvrez toutes les informations utiles pour préparer l'entrée de votre enfant en maternelle : frais, documents, services et étapes d'admission."
                                )}
                            </p>

                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Link
                                    href={lp("/preinscription")}
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-blue-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-blue-50"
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

                        <div className="grid grid-cols-2 gap-4">
                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-2xl font-bold">{t("S1 : Au moins 3 ans")}</p>
                                <p className="mb-2 text-2xl font-bold">{t("S2 : 4 ans")}</p>
                                <p className="text-blue-100">{t("Âge d'accueil")}</p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <p className="mb-2 text-4xl font-bold">2</p>
                                <p className="text-blue-100">
                                    {t("Sections de la maternelle")}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <ShieldCheck className="mb-3" size={34} />
                                <p className="font-bold">{t("Cadre sécurisé")}</p>
                            </div>

                            <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                                <BadgeCheck className="mb-3" size={34} />
                                <p className="font-bold">
                                    {t("Suivi personnalisé")}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* FRAIS */}
            <section className="bg-white py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">

                        <h2 className="mb-4 text-4xl text-blue-950">
                            {t("Frais et services")}
                        </h2>
                    </div>

                    <FeesGrid cycle="maternelle" theme="blue" />

                </div>
            </section>

            <AdmissionDetails cycle="maternelle" />

        </div>
    );
}