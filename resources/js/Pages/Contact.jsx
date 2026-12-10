import { Clock } from "lucide-react";
import { Link } from "@inertiajs/react";

import PageHero from "../Components/PageHero";
import ContactSection from "../Components/ContactSection";
import { t, lp } from "../lib/i18n";

export default function Contact() {
    return (
        <div className="bg-white">

            {/* HERO */}

            <PageHero

                title={t("Restons en contact")}

                description={t(
                    "Notre équipe est disponible pour répondre à vos questions concernant les inscriptions, les programmes et la vie scolaire."
                )}

            />

            <ContactSection />

            {/* VISITE */}

            <section className="bg-paper py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-10">

                        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

                            <div>

                                <p className="font-semibold text-blue-600">
                                    {t("Vous souhaitez nous rencontrer ?")}
                                </p>

                                <h2 className="mt-2 text-3xl text-blue-900">
                                    {t("Visitez notre établissement")}
                                </h2>

                                <p className="mt-4 max-w-2xl leading-7 text-slate-600">
                                    {t(
                                        "Une visite vous permettra de découvrir notre cadre, d'échanger avec notre équipe et d'obtenir les informations nécessaires pour votre enfant."
                                    )}
                                </p>

                            </div>

                            <div className="space-y-3">

                                <Link
                                    href={lp("/visite")}
                                    className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
                                >
                                    <Clock size={18} />

                                    {t("Planifier une visite")}
                                </Link>

                                <Link
                                    href={lp("/preinscription")}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-blue-600 px-6 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
                                >
                                    {t("Préinscrire mon enfant")}
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* CTA */}

            <section className=" py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-3xl bg-blue-600 px-6 py-10 text-center text-white sm:px-10 lg:p-12">

                        <h2 className="text-3xl">
                            {t("Une question sur les admissions ?")}
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-blue-100">
                            {t(
                                "Consultez nos cycles ou commencez directement une demande de préinscription."
                            )}
                        </p>

                        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

                            <Link
                                href={lp("/cycles")}
                                className="rounded-xl bg-white px-7 py-3.5 font-bold text-blue-700 transition hover:bg-blue-50"
                            >
                                {t("Découvrir nos cycles")}
                            </Link>

                            <Link
                                href={lp("/preinscription")}
                                className="rounded-xl border-2 border-white px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
                            >
                                {t("Se préinscrire")}
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| CARTE DE CONTACT
|--------------------------------------------------------------------------
*/
