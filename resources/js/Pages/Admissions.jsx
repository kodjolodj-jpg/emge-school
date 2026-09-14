import {
    Baby,
    BookOpen,
    GraduationCap,
    ArrowRight,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function Admissions() {
    const cycles = [
        {
            title: "Maternelle",
            age: "3 - 6 ans",
            description:
                "Découvrez les frais, les documents requis et les modalités d'admission pour la maternelle.",
            icon: Baby,
            href: "/admissions/maternelle",
        },
        {
            title: "Primaire",
            age: "6 - 11 ans",
            description:
                "Retrouvez toutes les informations nécessaires pour une admission au primaire.",
            icon: BookOpen,
            href: "/admissions/primaire",
        },
        {
            title: "Collège",
            age: "11 - 15 ans",
            description:
                "Consultez les conditions d'admission, les frais et les pièces à fournir pour le collège.",
            icon: GraduationCap,
            href: "/admissions/college",
        },
    ];

    return (
        <div className="bg-white">
            <section className="bg-blue-600 py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl">
                        <p className="mb-3 font-semibold uppercase tracking-wide text-blue-100">
                            Rejoindre le CSB EMGE
                        </p>

                        <h1 className="mb-6 text-5xl font-bold">
                            Admissions
                        </h1>

                        <p className="text-xl leading-relaxed text-blue-100">
                            Sélectionnez le cycle concerné pour consulter les
                            modalités d'admission, les frais et les documents requis.
                        </p>
                    </div>
                </div>
            </section>

            <section className="py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="mb-12 text-center">
                        <h2 className="mb-4 text-4xl font-bold text-gray-900">
                            Choisissez un cycle
                        </h2>

                        <p className="mx-auto max-w-2xl text-lg text-gray-600">
                            Chaque cycle dispose de ses propres conditions et informations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {cycles.map((cycle) => {
                            const Icon = cycle.icon;

                            return (
                                <div
                                    key={cycle.title}
                                    className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl"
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
                                        Voir les admissions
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