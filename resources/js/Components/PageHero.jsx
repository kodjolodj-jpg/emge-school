import { ChevronRight } from "lucide-react";
import { Link } from "@inertiajs/react";
import { t, lp } from "../lib/i18n";

/**
 * En-tête commun des pages intérieures du site public.
 *
 * <PageHero
 *     title="Nos cycles"
 *     description="..."
 *     crumbs={[{ label: "Admissions", href: "/admissions" }]}
 * />
 */
export default function PageHero({ title, description, crumbs = [], children }) {
    const trail = [{ label: t("Accueil"), href: lp("/") }, ...crumbs, { label: title }];

    return (
        <section className="relative overflow-hidden bg-paper">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[48px] border-green-500/10"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 right-1/3 h-56 w-56 rounded-full bg-sun-300/20 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
                <nav aria-label={t("Fil d'Ariane")}>
                    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                        {trail.map((item, i) => (
                            <li key={item.label} className="flex items-center gap-1.5">
                                {i > 0 && <ChevronRight size={14} className="text-slate-400" />}
                                {item.href ? (
                                    <Link href={item.href} className="transition-colors hover:text-blue-700">
                                        {item.label}
                                    </Link>
                                ) : (
                                    <span aria-current="page" className="font-medium text-blue-900">
                                        {item.label}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </nav>

                <div className="mt-8 max-w-3xl animate-rise">
                    <h1 className="text-4xl leading-[1.08] text-blue-950 sm:text-5xl lg:text-6xl">{title}</h1>

                    {description && (
                        <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">{description}</p>
                    )}

                    {children && <div className="mt-8">{children}</div>}
                </div>
            </div>

            <div className="brand-stripe h-1 w-full opacity-90" />
        </section>
    );
}
