import { Quote } from 'lucide-react';

export default function FounderMessage() {
    return (
        <div className="bg-white py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

                {/* Titre */}
                <div className="mb-8 flex items-center justify-center gap-3">
                    <div className="rounded-lg bg-blue-500 p-3">
                        <Quote
                            className="text-white"
                            size={32}
                        />
                    </div>

                    <h2 className="text-4xl font-bold text-gray-900">
                        Mot de la Fondatrice
                    </h2>
                </div>

                {/* Message */}
                <div className="space-y-6 text-center lg:text-left">

                    <p className="text-lg italic leading-relaxed text-gray-700">
                        Bienvenue au {" "}<strong>Complexe Scolaire Bilingue E.M.G.E. </strong>{" "} 
                        Depuis sa création, notre mission est de former
                        des citoyens responsables, instruits et épanouis,
                        capables de relever les défis de demain.
                    </p>

                    <p className="text-lg leading-relaxed text-gray-700">
                        Notre vision repose sur trois piliers fondamentaux :
                        la{' '}
                        <strong className="text-blue-700">
                            Discipline
                        </strong>{' '}
                        qui forge le caractère, le{' '}
                        <strong className="text-blue-600">
                            Travail
                        </strong>{' '}
                        qui développe l'excellence, et la{' '}
                        <strong className="text-blue-400">
                            Réussite
                        </strong>{' '}
                        qui couronne les efforts.
                    </p>

                    <p className="text-lg leading-relaxed text-gray-700">
                        Nous offrons un environnement d'apprentissage
                        bilingue de qualité où chaque enfant est valorisé
                        et accompagné dans son parcours éducatif. Notre
                        équipe pédagogique dévouée s'engage à cultiver
                        non seulement l'excellence académique, mais aussi
                        les valeurs humaines essentielles.
                    </p>

                    {/* Signature */}
                    <div className="border-t border-gray-200 pt-6 text-center lg:text-left">
                        <p className="text-xl font-bold text-gray-900">
                            Mme Ama DJIWONOU
                        </p>

                        <p className="text-gray-600">
                            Fondatrice et Directrice Générale
                        </p>

                        <p className="mt-2 text-sm text-gray-500">
                            Complexe Scolaire Bilingue E.M.G.E.
                        </p>
                    </div>
                </div>

                {/* Citation mise en avant */}
                <div className="mt-16 rounded-2xl border-l-4 border-blue-500 bg-blue-100 p-8 text-center">
                    <Quote
                        className="mx-auto mb-4 text-blue-700"
                        size={48}
                    />

                    <p className="mb-2 text-2xl font-bold text-gray-900">
                        "Éduquer un enfant, c'est bâtir l'avenir d'une nation"
                    </p>

                    <p className="text-gray-600">
                        Un engagement durable pour l'excellence éducative
                    </p>
                </div>

            </div>
        </div>
    );
}