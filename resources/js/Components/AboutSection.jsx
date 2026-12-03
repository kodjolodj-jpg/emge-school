import {
    Target,
    Heart,
    Lightbulb,
    Users,
    MapPin,
    Phone,
    Mail,
    Clock,
} from 'lucide-react';

import { useForm, usePage } from "@inertiajs/react";

import FormGuard from "./FormGuard";
export default function AboutSection() {
    const { settings } = usePage().props;

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
        recentlySuccessful,
    } = useForm({
        website: "",
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const submitMessage = (e) => {
        e.preventDefault();

        post("/contact", {
            preserveScroll: true,

            onSuccess: () => {
                reset();
            },
        });
    };

    const values = [
        {
            icon: Target,
            title: 'Excellence Académique',
            description:
                "Nous visons l'excellence dans tous les domaines de l'enseignement",
            color: 'bg-blue-800',
        },
        {
            icon: Heart,
            title: 'Bienveillance',
            description:
                "Un environnement d'apprentissage chaleureux et respectueux",
            color: 'bg-blue-400',
        },
        {
            icon: Lightbulb,
            title: 'Innovation',
            description:
                'Des méthodes pédagogiques modernes et innovantes',
            color: 'bg-blue-500',
        },
        {
            icon: Users,
            title: 'Communauté',
            description:
                'Une communauté éducative unie et engagée',
            color: 'bg-blue-500',
        },
    ];

    const stats = [
        { value: '2017', label: 'Année de fondation' },
        { value: '500+', label: 'Élèves' },
        { value: '100%', label: 'Taux de réussite' },
    ];

    return (
        <div className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* En-tête */}
                <div className="mb-16 text-center">
                    <h2 className="mb-4 text-4xl font-bold text-gray-900">
                        À Propos
                    </h2>

                    <p className="mx-auto max-w-3xl text-xl text-gray-600">
                        Découvrez notre histoire, nos valeurs et l'équipe
                        qui fait la différence
                    </p>
                </div>

                {/* Notre histoire */}
                <div className="mb-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">

                    <div>
                        <h3 className="mb-6 text-3xl font-bold">
                            Notre Histoire
                        </h3>

                        <p className="mb-4 text-gray-700">
                            Fondé à Lomé en 2017, le <b>Complexe Scolaire Bilingue (CSB) E.M.G.E.</b> sis au quartier Vakpossito,
                            émane de la vision d'une Traductrice professionnelle assermentée, passionée par les langues et l'éducation.
                            Forte de son expérience et consciente des défis auxquels sont confrontés les parents dans leur quête d'un 
                            établissement scolaire de qualité, elle a créé cette école qui allie excellence académique et épanouissement
                            personnel en offrant un cadre d'apprentissage stimulant, sécurisé et adapté aux besoins de chaque enfant.
                        </p>

                        <p className="mb-4 text-gray-700">
                            <b>CSB E.M.G.E.</b> est une institution privée, indépendante,
                            à but non lucratif dédiée à l’éducation préscolaire,
                            primaire et secondaire. Doté d’une bibliothèque moderne richement équipée, 
                            <b>CSB E.M.G.E.</b> met également un accent particulier sur la maîtrise du français et de l'anglais,
                            afin de former de véritables citoyens bilingues, capables d'évoluer avec aisance dans un monde de plus 
                            en plus ouvert et interconnecté.
                        </p>

                        <p className="mb-4 text-gray-700">
                            Grâce à l'approche pédagogique active, l'enfant devient le principal acteur de son apprentissage.
                            Les leçons en classe sont enrichies par des activités extracurriculaires, des supports vidéo et des 
                            jeux éducatifs suscitant le développement personnel holistique chez l'enfant.
                        </p>

                        <p className=" mb-4 text-gray-700">
                            CSB E.M.G.E. travaille avec tous les acteurs intéressés
                            pour la réalisation de sa mission éducative.
                            Tous les enfants bénéficient des mêmes droits
                            et des mêmes privilèges sans discrimination aucune.
                        </p>
                    </div>

                    {/* Statistiques */}
                    <div className="grid gap-6">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="rounded-2xl bg-blue-500 p-6 text-center text-white"
                            >
                                <p className="mb-2 text-4xl font-bold">
                                    {stat.value}
                                </p>

                                <p className="text-blue-100">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Nos valeurs */}
                <div className="mb-20">
                    <h3 className="mb-12 text-center text-3xl font-bold">
                        Nos Valeurs
                    </h3>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-xl bg-gray-50 p-6 text-center transition-shadow hover:shadow-lg"
                                >
                                    <div
                                        className={`${value.color} mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full`}
                                    >
                                        <Icon
                                            className="text-white"
                                            size={32}
                                        />
                                    </div>

                                    <h4 className="mb-2 text-lg font-bold">
                                        {value.title}
                                    </h4>

                                    <p className="text-sm text-gray-600">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Contact */}
                <div className="rounded-2xl bg-gray-50 p-8 lg:p-12">
                    <h3 className="mb-12 text-center text-3xl font-bold">
                        Nous Contacter
                    </h3>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                        {/* Coordonnées */}
                        <div className="space-y-6">

                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <MapPin
                                        className="text-blue-600"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h4 className="mb-1 font-bold">
                                        Adresse
                                    </h4>

                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                            `${settings?.address ?? ""}, ${settings?.city ?? ""}, ${settings?.country ?? ""}`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-600 transition hover:text-blue-600 hover:underline"
                                    >
                                        {settings?.address && (
                                            <>
                                                {settings.address}
                                                <br />
                                            </>
                                        )}

                                        {settings?.city}

                                        {settings?.country && (
                                            <>
                                                {settings?.city ? ", " : ""}
                                                {settings.country}
                                            </>
                                        )}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <Phone
                                        className="text-blue-600"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h4 className="mb-1 font-bold">
                                        Téléphone
                                    </h4>

                                    <div className="space-y-1">

                                        {settings?.phone && (
                                            <a
                                                href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                                                className="block text-gray-600 transition hover:text-blue-600 hover:underline"
                                            >
                                                {settings.phone}
                                            </a>
                                        )}

                                        {settings?.phone_secondary && (
                                            <a
                                                href={`tel:${settings.phone_secondary.replace(/\s+/g, "")}`}
                                                className="block text-gray-600 transition hover:text-blue-600 hover:underline"
                                            >
                                                {settings.phone_secondary}
                                            </a>
                                        )}

                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-blue-50 p-3">
                                    <Mail
                                        className="text-blue-700"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h4 className="mb-1 font-bold">
                                        Email
                                    </h4>

                                    {settings?.email && (
                                        <a
                                            href={`mailto:${settings.email}`}
                                            className="text-gray-600 transition hover:text-blue-600 hover:underline"
                                        >
                                            {settings.email}
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="rounded-lg bg-blue-100 p-3">
                                    <Clock
                                        className="text-blue-500"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h4 className="mb-1 font-bold">
                                        Horaires
                                    </h4>

                                    {settings?.opening_hours && (
                                        <p className="whitespace-pre-line text-gray-600">
                                            {settings.opening_hours}
                                        </p>
                                    )}
                                </div>
                            </div>

                        </div>

                        {/* Formulaire */}
                        <div className="rounded-xl bg-white p-6">
                            <h4 className="mb-4 text-lg font-bold">
                                Envoyez-nous un message
                            </h4>

                            <form
                                onSubmit={submitMessage}
                                className="space-y-4"
                            >
                                <FormGuard
                                    data={data}
                                    setData={setData}
                                    errors={errors}
                                />

                                {/* Message de succès */}

                                {recentlySuccessful && (
                                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                                        Votre message a bien été envoyé.
                                        Nous vous répondrons dans les meilleurs délais.
                                    </div>
                                )}

                                {/* Nom */}

                                <div>
                                    <input
                                        type="text"
                                        placeholder="Nom complet"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                                    />

                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* Email */}

                                <div>
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData("email", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                                    />

                                    {errors.email && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* Téléphone */}

                                <div>
                                    <input
                                        type="tel"
                                        placeholder="Téléphone (facultatif)"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData("phone", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                                    />

                                    {errors.phone && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>

                                {/* Sujet */}

                                <div>
                                    <input
                                        type="text"
                                        placeholder="Sujet (facultatif)"
                                        value={data.subject}
                                        onChange={(e) =>
                                            setData("subject", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                                    />

                                    {errors.subject && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.subject}
                                        </p>
                                    )}
                                </div>

                                {/* Message */}

                                <div>
                                    <textarea
                                        placeholder="Votre message"
                                        rows={4}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData("message", e.target.value)
                                        }
                                        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
                                    />

                                    {errors.message && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                {/* Bouton */}

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing
                                        ? "Envoi en cours..."
                                        : "Envoyer le message"}
                                </button>
                            </form>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}