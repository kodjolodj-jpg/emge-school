import { Quote } from "lucide-react";

import Reveal from "./Reveal";
import { t } from "../lib/i18n";

export default function FounderMessage() {
    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
                {/* CITATION */}
                <Reveal className="relative">
                    <div className="rounded-[2rem] bg-paper p-8 sm:p-12 lg:sticky lg:top-32">
                        <Quote size={44} className="text-sun-400" fill="currentColor" strokeWidth={0} />

                        <p className="mt-6 font-display text-3xl font-medium leading-snug text-blue-950 sm:text-4xl">
                            {t("Éduquer un enfant, c'est bâtir l'avenir d'une nation.")}
                        </p>

                        <p className="mt-6 text-sm font-medium text-slate-500">
                            {t("Un engagement durable pour l'excellence éducative")}
                        </p>

                        <div className="brand-stripe mt-10 h-1.5 w-24 rounded-full" />
                    </div>
                </Reveal>

                {/* LETTRE */}
                <Reveal delay={120}>
                    <h2 className="text-4xl leading-tight text-blue-950 sm:text-5xl">{t("Mot de la Fondatrice")}</h2>

                    <div className="mt-8 space-y-6 text-lg leading-relaxed text-slate-600">
                        <p>
                            {t("Bienvenue au")}{" "}
                            <strong className="font-semibold text-blue-950">{t("Complexe Scolaire Bilingue E.M.G.E.")}</strong>{" "}
                            {t(
                                "Depuis sa création, notre mission est de former des citoyens responsables, instruits et épanouis, capables de relever les défis de demain."
                            )}
                        </p>

                        <p>
                            {t("Notre vision repose sur trois piliers fondamentaux : la")}{" "}
                            <strong className="font-semibold text-blue-700">{t("Discipline")}</strong>{" "}{t("qui forge le caractère, le")}{" "}<strong className="font-semibold text-sun-600">{t("Travail")}</strong>{" "}{t("qui développe l'excellence, et la")}{" "}
                            <strong className="font-semibold text-green-600">{t("Réussite")}</strong>{" "}{t("qui couronne les efforts.")}
                        </p>

                        <p>
                            {t(
                                "Nous offrons un environnement d'apprentissage bilingue de qualité où chaque enfant est valorisé et accompagné dans son parcours éducatif. Notre équipe pédagogique dévouée s'engage à cultiver non seulement l'excellence académique, mais aussi les valeurs humaines essentielles."
                            )}
                        </p>
                    </div>

                    <div className="mt-10 flex items-center gap-4 border-t border-slate-200 pt-8">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 font-display text-xl font-semibold text-white">
                            AD
                        </span>
                        <div>
                            <p className="font-display text-xl font-semibold text-blue-950">{t("Mme Ama DJIWONOU")}</p>
                            <p className="text-sm text-slate-500">
                                {t("Fondatrice et Directrice Générale, Complexe Scolaire Bilingue E.M.G.E.")}
                            </p>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
