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
import Reveal from "./Reveal";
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

    const accents = ['bg-blue-700', 'bg-sun-400 text-blue-950', 'bg-green-500', 'bg-blue-950'];

    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Notre histoire */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">

                    <Reveal>
                        <h2 className="text-4xl leading-tight text-blue-950 sm:text-5xl">
                            Notre histoire
                        </h2>

                        <p className="mt-4 text-lg text-slate-500">
                            Découvrez notre histoire, nos valeurs et l'équipe qui fait la différence.
                        </p>

                        <div className="mt-10 space-y-5 leading-relaxed text-slate-600 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-blue-700">
<p>
                            Fondé à Lomé en 2017, le <strong className="font-semibold text-blue-950">Complexe Scolaire Bilingue (CSB) E.M.G.E.</strong> sis au quartier Vakpossito,
                            émane de la vision d'une Traductrice professionnelle assermentée, passionnée par les langues et l'éducation.
                            Forte de son expérience et consciente des défis auxquels sont confrontés les parents dans leur quête d'un 
                            établissement scolaire de qualité, elle a créé cette école qui allie excellence académique et épanouissement
                            personnel en offrant un cadre d'apprentissage stimulant, sécurisé et adapté aux besoins de chaque enfant.
                        </p>

                        <p>
                            <strong className="font-semibold text-blue-950">CSB E.M.G.E.</strong> est une institution privée, indépendante,
                            à but non lucratif dédiée à l’éducation préscolaire,
                            primaire et secondaire. Doté d’une bibliothèque moderne richement équipée,{" "}
                            <strong className="font-semibold text-blue-950">CSB E.M.G.E.</strong> met également un accent particulier sur la maîtrise du français et de l'anglais,
                            afin de former de véritables citoyens bilingues, capables d'évoluer avec aisance dans un monde de plus 
                            en plus ouvert et interconnecté.
                        </p>

                        <p>
                            Grâce à l'approche pédagogique active, l'enfant devient le principal acteur de son apprentissage.
                            Les leçons en classe sont enrichies par des activités extracurriculaires, des supports vidéo et des 
                            jeux éducatifs suscitant le développement personnel holistique chez l'enfant.
                        </p>

                        <p>
                            CSB E.M.G.E. travaille avec tous les acteurs intéressés
                            pour la réalisation de sa mission éducative.
                            Tous les enfants bénéficient des mêmes droits
                            et des mêmes privilèges sans discrimination aucune.
                        </p>
                        </div>
                    </Reveal>

                    {/* Chiffres clés */}
                    <Reveal delay={120} className="grid content-start gap-4 sm:grid-cols-3 lg:grid-cols-1">
                        {stats.map((stat, i) => (
                            <div
                                key={stat.label}
                                className={`flex items-baseline justify-between gap-4 rounded-3xl p-7 ${
                                    i === 0 ? 'bg-blue-700 text-white' : i === 1 ? 'bg-paper text-blue-950' : 'bg-green-50 text-green-800'
                                }`}
                            >
                                <p className="font-display text-5xl font-semibold">{stat.value}</p>
                                <p className="text-right text-sm font-medium opacity-80">{stat.label}</p>
                            </div>
                        ))}
                    </Reveal>
                </div>

                {/* Nos valeurs */}
                <div className="mt-24">
                    <Reveal>
                        <h2 className="text-center text-4xl text-blue-950 sm:text-5xl">Nos valeurs</h2>
                    </Reveal>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, i) => {
                            const Icon = value.icon;

                            return (
                                <Reveal
                                    key={value.title}
                                    delay={i * 90}
                                    className="group rounded-3xl border border-slate-200 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgba(18,23,58,0.35)]"
                                >
                                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white ${accents[i % accents.length]}`}>
                                        <Icon size={22} />
                                    </span>

                                    <h3 className="mt-6 text-lg font-bold text-blue-950">
                                        {value.title}
                                    </h3>

                                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                                        {value.description}
                                    </p>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>

                {/* Contact */}
                <div id="nous-contacter" className="mt-24 scroll-mt-28 rounded-[2rem] bg-paper p-6 sm:p-10 lg:p-14">
                    <h2 className="mb-12 text-4xl text-blue-950 sm:text-5xl">
                        Nous contacter
                    </h2>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

                        {/* Coordonnées */}
                        <div className="space-y-6">

                            <div className="flex items-start gap-4">
                                <div className="rounded-2xl bg-white p-3 shadow-sm">
                                    <MapPin
                                        className="text-blue-700"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h3 className="mb-1 font-bold text-blue-950">
                                        Adresse
                                    </h3>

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
                                <div className="rounded-2xl bg-white p-3 shadow-sm">
                                    <Phone
                                        className="text-blue-700"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h3 className="mb-1 font-bold text-blue-950">
                                        Téléphone
                                    </h3>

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
                                <div className="rounded-2xl bg-white p-3 shadow-sm">
                                    <Mail
                                        className="text-blue-700"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h3 className="mb-1 font-bold text-blue-950">
                                        Email
                                    </h3>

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
                                <div className="rounded-2xl bg-white p-3 shadow-sm">
                                    <Clock
                                        className="text-green-600"
                                        size={24}
                                    />
                                </div>

                                <div>
                                    <h3 className="mb-1 font-bold text-blue-950">
                                        Horaires
                                    </h3>

                                    {settings?.opening_hours && (
                                        <p className="whitespace-pre-line text-gray-600">
                                            {settings.opening_hours}
                                        </p>
                                    )}
                                </div>
                            </div>

                        </div>

                        {/* Formulaire */}
                        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(18,23,58,0.3)] sm:p-8">
                            <h3 className="mb-6 text-xl font-bold text-blue-950">
                                Envoyez-nous un message
                            </h3>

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
                                        className="w-full rounded-xl border-0 bg-slate-50 px-4 py-3.5 text-slate-900 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                                        className="w-full rounded-xl border-0 bg-slate-50 px-4 py-3.5 text-slate-900 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                                        className="w-full rounded-xl border-0 bg-slate-50 px-4 py-3.5 text-slate-900 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                                        className="w-full rounded-xl border-0 bg-slate-50 px-4 py-3.5 text-slate-900 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                                        className="w-full rounded-xl border-0 bg-slate-50 px-4 py-3.5 text-slate-900 ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                                    className="w-full rounded-full bg-blue-700 py-3.5 font-semibold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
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
        </section>
    );
}