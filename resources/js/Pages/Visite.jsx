import {
    ArrowLeft,
    Building2,
    CalendarDays,
    CheckCircle2,
    Clock,
    GraduationCap,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Send,
    User,
} from "lucide-react";

import {
    Link,
    useForm,
} from "@inertiajs/react";


import FormGuard from "../Components/FormGuard";
export default function Visite() {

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
        student_name: "",
        cycle: "",
        preferred_date: "",
        preferred_time: "",
        message: "",
    });


    const submit = (event) => {

        event.preventDefault();

        post("/visite", {
            preserveScroll: true,

            onSuccess: () => {
                reset();
            },
        });
    };


    return (

        <div className="min-h-screen bg-slate-50">

            {/* =========================================================
                HERO
                ========================================================= */}

            <section className="relative overflow-hidden bg-linear-to-br from-blue-700 via-blue-800 to-indigo-950 py-16 text-white lg:py-20">

                {/* DÉCORATION */}

                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/5 blur-2xl" />

                <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />


                <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:bg-white/15 hover:text-white"
                    >

                        <ArrowLeft size={17} />

                        Retour à l'accueil

                    </Link>


                    <div className="max-w-3xl">

                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-100 backdrop-blur">

                            <Building2 size={17} />

                            Découvrez notre établissement

                        </span>


                        <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">

                            Planifier une visite

                        </h1>


                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">

                            Venez découvrir le Complexe Scolaire
                            Bilingue E.M.G.E. , ses espaces et son
                            environnement éducatif. Indiquez le
                            créneau qui vous conviendrait et notre
                            équipe pourra confirmer le rendez-vous.

                        </p>

                    </div>

                </div>

            </section>


            {/* =========================================================
                CONTENU
                ========================================================= */}

            <section className="py-12 lg:py-18">

                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">

                    {/* =================================================
                        FORMULAIRE
                        ================================================= */}

                    <form
                        onSubmit={submit}
                        className="space-y-6 lg:col-span-2"
                    >
                        <FormGuard
                            data={data}
                            setData={setData}
                            errors={errors}
                        />


                        {/* MESSAGE DE SUCCÈS */}

                        {recentlySuccessful && (

                            <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800 shadow-sm">

                                <CheckCircle2
                                    size={22}
                                    className="mt-0.5 shrink-0"
                                />

                                <div>

                                    <p className="font-bold">
                                        Demande de visite envoyée avec succès
                                    </p>

                                    <p className="mt-1 text-sm leading-relaxed">
                                        Votre demande de visite a bien été
                                        enregistrée. Notre équipe vous contactera
                                        afin de confirmer la date et l'heure
                                        définitives du rendez-vous.
                                    </p>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            RESPONSABLE
                            ================================================= */}

                        <FormSection
                            title="Vos coordonnées"
                            description="Indiquez vos coordonnées afin que l'établissement puisse vous recontacter."
                            icon={User}
                        >

                            <Field
                                label="Nom complet *"
                                error={errors.name}
                            >

                                <div className="relative">

                                    <User
                                        size={18}
                                        className={iconClass}
                                    />

                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData(
                                                "name",
                                                e.target.value
                                            )
                                        }
                                        required
                                        placeholder="Nom et prénom"
                                        className={`${inputClass} pl-11`}
                                    />

                                </div>

                            </Field>


                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <Field
                                    label="Téléphone *"
                                    error={errors.phone}
                                >

                                    <div className="relative">

                                        <Phone
                                            size={18}
                                            className={iconClass}
                                        />

                                        <input
                                            type="tel"
                                            value={data.phone}
                                            onChange={(e) =>
                                                setData(
                                                    "phone",
                                                    e.target.value
                                                )
                                            }
                                            required
                                            placeholder="Ex. +228 90 00 00 00"
                                            className={`${inputClass} pl-11`}
                                        />

                                    </div>

                                </Field>


                                <Field
                                    label="Adresse e-mail *"
                                    error={errors.email}
                                >

                                    <div className="relative">

                                        <Mail
                                            size={18}
                                            className={iconClass}
                                        />

                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            required
                                            placeholder="exemple@email.com"
                                            className={`${inputClass} pl-11`}
                                        />

                                    </div>

                                </Field>

                            </div>

                        </FormSection>


                        {/* =================================================
                            ÉLÈVE
                            ================================================= */}

                        <FormSection
                            title="Scolarité envisagée"
                            description="Précisez le cycle qui vous intéresse pour votre enfant."
                            icon={GraduationCap}
                        >

                            <Field
                                label="Nom de l'enfant"
                                error={errors.student_name}
                            >

                                <input
                                    type="text"
                                    value={data.student_name}
                                    onChange={(e) =>
                                        setData(
                                            "student_name",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Nom et prénom de l'enfant"
                                    className={inputClass}
                                />

                            </Field>


                            <Field
                                label="Cycle qui vous intéresse *"
                                error={errors.cycle}
                            >

                                <select
                                    value={data.cycle}
                                    onChange={(e) =>
                                        setData(
                                            "cycle",
                                            e.target.value
                                        )
                                    }
                                    required
                                    className={`${inputClass} bg-white`}
                                >

                                    <option value="">
                                        Sélectionner un cycle
                                    </option>

                                    <option value="maternelle">
                                        Maternelle
                                    </option>

                                    <option value="primaire">
                                        Primaire
                                    </option>

                                    <option value="college">
                                        Collège
                                    </option>

                                </select>

                            </Field>

                        </FormSection>


                        {/* =================================================
                            CRÉNEAU
                            ================================================= */}

                        <FormSection
                            title="Date souhaitée"
                            description="Proposez le créneau qui vous conviendrait pour découvrir l'établissement."
                            icon={CalendarDays}
                        >

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <Field
                                    label="Date souhaitée *"
                                    error={errors.preferred_date}
                                >

                                    <input
                                        type="date"
                                        value={data.preferred_date}
                                        onChange={(e) =>
                                            setData(
                                                "preferred_date",
                                                e.target.value
                                            )
                                        }
                                        min={new Date().toISOString().split("T")[0]}
                                        required
                                        className={inputClass}
                                    />

                                </Field>


                                <Field
                                    label="Heure souhaitée"
                                    error={errors.preferred_time}
                                >

                                    <div className="relative">

                                        <Clock
                                            size={18}
                                            className={iconClass}
                                        />

                                        <input
                                            type="time"
                                            value={data.preferred_time}
                                            onChange={(e) =>
                                                setData(
                                                    "preferred_time",
                                                    e.target.value
                                                )
                                            }
                                            className={`${inputClass} pl-11`}
                                        />

                                    </div>

                                </Field>

                            </div>


                            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">

                                <div className="flex items-start gap-3">

                                    <CalendarDays
                                        size={19}
                                        className="mt-0.5 shrink-0 text-blue-600"
                                    />

                                    <p className="text-sm leading-relaxed text-blue-800">
                                        Le créneau choisi constitue une
                                        préférence. L'établissement pourra
                                        vous proposer ou confirmer un
                                        créneau après réception de la
                                        demande.
                                    </p>

                                </div>

                            </div>

                        </FormSection>


                        {/* =================================================
                            MESSAGE
                            ================================================= */}

                        <FormSection
                            title="Informations complémentaires"
                            description="Ajoutez toute précision qui pourrait nous aider à préparer votre visite."
                            icon={MessageSquare}
                        >

                            <Field
                                label="Message"
                                error={errors.message}
                            >

                                <textarea
                                    rows={5}
                                    value={data.message}
                                    onChange={(e) =>
                                        setData(
                                            "message",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Une question particulière ou une information que vous souhaitez nous communiquer..."
                                    className={`${inputClass} resize-none`}
                                />

                            </Field>

                        </FormSection>


                        {/* =================================================
                            BOUTON
                            ================================================= */}

                        <button
                            type="submit"
                            disabled={processing}
                            className="
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-2xl
                                bg-linear-to-r
                                from-blue-600
                                to-blue-700
                                px-6
                                py-4
                                text-base
                                font-bold
                                text-white
                                shadow-lg
                                shadow-blue-600/20
                                transition-all
                                duration-200
                                hover:-translate-y-0.5
                                hover:from-blue-700
                                hover:to-blue-800
                                hover:shadow-xl
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                            "
                        >

                            <Send size={19} />

                            {
                                processing
                                    ? "Envoi en cours..."
                                    : "Envoyer la demande de visite"
                            }

                        </button>

                    </form>


                    {/* =====================================================
                        SIDEBAR
                        ===================================================== */}

                    <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">

                        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-6">

                            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                                Visitez EMGE
                            </p>

                            <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                                Découvrez notre environnement scolaire
                            </h2>

                            <p className="mt-3 text-sm leading-relaxed text-slate-600">
                                Une visite vous permettra de mieux
                                découvrir l'établissement avant de
                                poursuivre vos démarches d'admission.
                            </p>

                        </div>


                        <SideCard
                            icon={Building2}
                            title="Découvrez l'école"
                            text="La visite vous permet de découvrir l'environnement dans lequel les élèves évoluent."
                        />


                        <SideCard
                            icon={GraduationCap}
                            title="Échangez avec nous"
                            text="Profitez de la visite pour poser vos questions sur les cycles et le parcours scolaire."
                        />


                        <SideCard
                            icon={CalendarDays}
                            title="Sur rendez-vous"
                            text="Choisissez une date qui vous convient. L'administration confirmera ensuite le rendez-vous."
                        />


                        <div className="rounded-3xl bg-linear-to-br from-blue-700 to-indigo-900 p-6 text-white shadow-lg">

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">

                                <MapPin size={21} />

                            </div>


                            <h3 className="mt-5 text-lg font-bold">
                                Après votre demande
                            </h3>


                            <p className="mt-3 text-sm leading-relaxed text-blue-100">
                                Après réception de votre demande,
                                l'administration pourra vous contacter
                                pour confirmer la date et l'heure
                                définitives de la visite.
                            </p>

                        </div>

                    </aside>

                </div>

            </section>

        </div>

    );
}


/* =============================================================
   STYLE DES CHAMPS
   ============================================================= */

const inputClass = `
    w-full
    rounded-xl
    border
    border-slate-300
    bg-slate-50
    px-4
    py-3
    text-sm
    text-slate-900
    shadow-sm
    outline-none
    transition-all
    duration-200
    placeholder:text-slate-400
    hover:border-slate-400
    focus:border-blue-500
    focus:bg-white
    focus:ring-4
    focus:ring-blue-100
`;


const iconClass = `
    absolute
    left-4
    top-1/2
    -translate-y-1/2
    text-slate-400
    pointer-events-none
`;


/* =============================================================
   SECTION DU FORMULAIRE
   ============================================================= */

function FormSection({
    title,
    description,
    icon: Icon,
    children,
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7">

            <div className="mb-7 flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50">

                    <Icon
                        size={22}
                        className="text-blue-600"
                    />

                </div>


                <div>

                    <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                        {title}
                    </h2>


                    {description && (

                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                            {description}
                        </p>

                    )}

                </div>

            </div>


            <div className="space-y-5">
                {children}
            </div>

        </div>

    );
}


/* =============================================================
   CHAMP
   ============================================================= */

function Field({
    label,
    error,
    children,
}) {

    return (

        <label className="block">

            <span className="mb-2 block text-sm font-bold text-slate-700">
                {label}
            </span>

            {children}

            {error && (

                <span className="mt-2 block text-sm font-medium text-red-600">
                    {error}
                </span>

            )}

        </label>

    );
}


/* =============================================================
   CARTE SIDEBAR
   ============================================================= */

function SideCard({
    icon: Icon,
    title,
    text,
}) {

    return (

        <div className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-colors group-hover:bg-blue-100">

                <Icon
                    size={20}
                    className="text-blue-600"
                />

            </div>


            <h3 className="mt-4 font-extrabold text-slate-900">
                {title}
            </h3>


            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {text}
            </p>

        </div>

    );
}