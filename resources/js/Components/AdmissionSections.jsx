import { ArrowRight, CalendarDays, CheckCircle } from "lucide-react";
import { Link } from "@inertiajs/react";

import Reveal from "./Reveal";
import { ADMISSIONS } from "../data/admissions";

/*
|--------------------------------------------------------------------------
| Sections communes aux pages d'admission (maternelle, primaire, collège)
|--------------------------------------------------------------------------
| Une seule mise en page pour les trois cycles, seule la couleur change.
*/

const THEMES = {
    blue: {
        accent: "var(--color-blue-600)",
        number: "text-blue-200",
        line: "bg-blue-200",
        check: "text-blue-600",
        iconBox: "bg-blue-100 text-blue-700",
        tint: "bg-blue-50",
        border: "border-blue-600",
        dot: "bg-blue-600",
        cta: "from-blue-900 via-blue-800 to-blue-700",
        ctaText: "text-blue-100",
        ctaButton: "text-blue-800 hover:bg-blue-50",
    },
    green: {
        accent: "var(--color-green-500)",
        number: "text-green-200",
        line: "bg-green-200",
        check: "text-green-600",
        iconBox: "bg-green-100 text-green-700",
        tint: "bg-green-50",
        border: "border-green-600",
        dot: "bg-green-600",
        cta: "from-green-900 via-green-800 to-green-700",
        ctaText: "text-green-100",
        ctaButton: "text-green-800 hover:bg-green-50",
    },
    indigo: {
        accent: "var(--color-indigo-500)",
        number: "text-indigo-200",
        line: "bg-indigo-200",
        check: "text-indigo-600",
        iconBox: "bg-indigo-100 text-indigo-700",
        tint: "bg-indigo-50",
        border: "border-indigo-600",
        dot: "bg-indigo-600",
        cta: "from-indigo-900 via-indigo-800 to-blue-800",
        ctaText: "text-indigo-100",
        ctaButton: "text-indigo-800 hover:bg-indigo-50",
    },
};

const themeOf = (name) => THEMES[name] ?? THEMES.blue;

function SectionHeading({ title, intro }) {
    return (
        <Reveal className="mb-12 text-center">
            <h2 className="mb-4 text-4xl text-blue-950">{title}</h2>
            {intro && <p className="mx-auto max-w-2xl text-lg text-slate-600">{intro}</p>}
        </Reveal>
    );
}

/* Étapes de l'admission */
export function StepsSection({ title, intro, steps, theme }) {
    const t = themeOf(theme);

    return (
        <section className="bg-paper py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading title={title} intro={intro} />

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {steps.map((step, index) => (
                        <Reveal key={step.number} delay={index * 120} className="relative h-full">
                            <article
                                style={{ "--accent": t.accent }}
                                className="card-lift h-full overflow-hidden rounded-3xl border border-slate-200 bg-white p-6"
                            >
                                <p className={`mb-5 font-display text-5xl font-semibold ${t.number}`}>{step.number}</p>
                                <h3 className="mb-3 text-xl font-bold text-blue-950">{step.title}</h3>
                                <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                            </article>
                            {index < steps.length - 1 && (
                                <div className={`absolute -right-4 top-1/2 hidden h-1 w-6 rounded-full lg:block ${t.line}`} />
                            )}
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* Documents requis et ce que comprend la scolarité */
export function DocumentsSection({ documents, extrasTitle, extras, theme }) {
    const t = themeOf(theme);

    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                <Reveal from="left">
                    <h2 className="mb-6 text-3xl text-blue-950">Documents requis</h2>
                    <ul className={`space-y-4 rounded-3xl p-8 ${t.tint}`}>
                        {documents.map((document) => (
                            <li key={document} className="flex items-start gap-3">
                                <CheckCircle className={`mt-0.5 shrink-0 ${t.check}`} size={21} />
                                <span className="text-slate-700">{document}</span>
                            </li>
                        ))}
                    </ul>
                </Reveal>

                <Reveal from="right">
                    <h2 className="mb-6 text-3xl text-blue-950">{extrasTitle}</h2>
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {extras.map(({ icon: Icon, title, text }) => (
                            <article
                                key={title}
                                style={{ "--accent": t.accent }}
                                className="card-lift group overflow-hidden rounded-3xl border border-slate-200 bg-white p-5"
                            >
                                <span
                                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 ${t.iconBox}`}
                                >
                                    <Icon size={22} />
                                </span>
                                <h3 className="mb-2 font-bold text-blue-950">{title}</h3>
                                <p className="text-sm leading-relaxed text-slate-600">{text}</p>
                            </article>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* Pourquoi choisir ce cycle */
export function ReasonsSection({ title, intro, reasons, theme }) {
    const t = themeOf(theme);

    return (
        <section className={`py-16 sm:py-24 ${t.tint}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading title={title} intro={intro} />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {reasons.map((reason, i) => (
                        <Reveal key={reason} delay={(i % 3) * 100}>
                            <div
                                style={{ "--accent": t.accent }}
                                className="card-lift flex h-full items-start gap-3 overflow-hidden rounded-2xl bg-white p-5"
                            >
                                <CheckCircle className={`mt-0.5 shrink-0 ${t.check}`} size={20} />
                                <span className="font-medium text-slate-700">{reason}</span>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

/*
 * Conditions de paiement. Les textes sont passés tels quels par chaque page :
 * ce sont des règles que les parents appliquent, ils ne doivent pas être résumés.
 * items : [{ text, strong }]
 */
export function ImportantNote({ items, theme }) {
    const t = themeOf(theme);

    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal className={`rounded-3xl border-l-4 bg-paper p-6 sm:p-8 ${t.border}`}>
                    <h3 className="mb-5 text-xl font-bold text-blue-950">Information importante</h3>
                    <ul className="space-y-4">
                        {items.map((item) => (
                            <li key={item.text} className="flex items-start gap-4">
                                <span className={`mt-2 h-3 w-3 shrink-0 rounded-full ${t.dot}`} />
                                <p
                                    className={`text-base leading-relaxed md:text-lg ${
                                        item.strong ? "font-bold text-blue-950" : "text-slate-700"
                                    }`}
                                >
                                    {item.text}
                                </p>
                            </li>
                        ))}
                    </ul>
                </Reveal>
            </div>
        </section>
    );
}

/* Appel final : préinscription ou visite */
export function AdmissionCta({ icon: Icon, title, text, theme }) {
    const t = themeOf(theme);

    return (
        <section className="bg-paper py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <Reveal
                    from="zoom"
                    className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br p-8 text-center text-white shadow-xl lg:p-14 ${t.cta}`}
                >
                    <div aria-hidden="true" className="dot-grid absolute inset-0" />
                    <div aria-hidden="true" className="brand-stripe absolute inset-x-0 bottom-0 h-1.5" />

                    <div className="relative">
                        {Icon && <Icon className="mx-auto mb-5 animate-float" size={48} />}
                        <h2 className="mb-4 text-3xl lg:text-4xl">{title}</h2>
                        <p className={`mx-auto mb-8 max-w-2xl text-lg ${t.ctaText}`}>{text}</p>

                        <div className="flex flex-col justify-center gap-3 sm:flex-row">
                            <Link
                                href="/preinscription"
                                className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold transition-all hover:-translate-y-0.5 active:scale-95 ${t.ctaButton}`}
                            >
                                Se préinscrire
                                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/visite"
                                className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-bold text-white ring-2 ring-inset ring-white/70 transition-all hover:bg-white/10 active:scale-95"
                            >
                                <CalendarDays size={18} />
                                Planifier une visite
                            </Link>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}

/* Toutes les sections d'un cycle, à partir de data/admissions.js */
export function AdmissionDetails({ cycle }) {
    const content = ADMISSIONS[cycle];

    if (!content) {
        return null;
    }

    const { theme, steps, documents, extras, reasons, notes, cta } = content;

    return (
        <>
            <StepsSection theme={theme} title={steps.title} intro={steps.intro} steps={steps.items} />
            <DocumentsSection theme={theme} documents={documents} extrasTitle={extras.title} extras={extras.items} />
            <ReasonsSection theme={theme} title={reasons.title} intro={reasons.intro} reasons={reasons.items} />
            <ImportantNote theme={theme} items={notes} />
            <AdmissionCta theme={theme} icon={cta.icon} title={cta.title} text={cta.text} />
        </>
    );
}
