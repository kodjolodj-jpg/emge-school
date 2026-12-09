import {
    Baby,
    BookOpen,
    GraduationCap,
    ArrowRight,
} from "lucide-react";

import { Link } from "@inertiajs/react";
import PageHero from "../Components/PageHero";
import { t, lp } from "../lib/i18n";

export default function Admissions() {
    const cycles = [
        {
            title: t("Maternelle"),
            age: "3 - 6 ans",
            description:
                t(
                    "Découvrez les frais, les documents requis et les modalités d'admission pour la maternelle."
                ),
            icon: Baby,
            href: lp("/admissions/maternelle"),
        },
        {
            title: t("Primaire"),
            age: "6 - 11 ans",
            description:
                t(
                    "Retrouvez toutes les informations nécessaires pour une admission au primaire."
                ),
            icon: BookOpen,
            href: lp("/admissions/primaire"),
        },
        {
            title: t("Collège"),
            age: "11 - 15 ans",
            description:
                t(
                    "Consultez les conditions d'admission, les frais et les pièces à fournir pour le collège."
                ),
            icon: GraduationCap,
            href: lp("/admissions/college"),
        },
    ];

    return (
        <div className="bg-white">
            <PageHero
                title={t("Admissions")}
                description={t(
                    "Sélectionnez le cycle concerné pour consulter les modalités d'admission, les frais et les documents requis."
                )}
            />

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-4xl text-blue-950">
                            {t("Choisissez un cycle")}
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            {t("Chaque cycle dispose de ses propres conditions et informations.")}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {cycles.map((cycle) => {
                            const Icon = cycle.icon;

                            return (
                                <div
                                    key={cycle.title}
                                    className="card-lift overflow-hidden [--accent:var(--color-green-500)] rounded-2xl border border-gray-200 bg-white p-8"
                                >
                                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                                        <Icon
                                            className="text-blue-600"
                                            size={30}
                                        />
                                    </div>

                                    <p className="mb-2 text-sm font-semibold text-blue-600">
                                        {cycle.age}
                                    </p>

                                    <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                        {cycle.title}
                                    </h3>

                                    <p className="mb-6 leading-relaxed text-gray-600">
                                        {cycle.description}
                                    </p>

                                    <Link
                                        href={cycle.href}
                                        className="inline-flex items-center gap-2 font-semibold text-blue-600 transition-all hover:gap-3"
                                    >
                                        {t("Voir les admissions")}
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}