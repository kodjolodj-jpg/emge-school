import {
    ArrowUpRight,
    Clock,
    Mail,
    MessageCircle,
    MapPin,
    Phone,
    Send,
} from "lucide-react";

import {
    Link,
    useForm,
    usePage,
} from "@inertiajs/react";
import PageHero from "../Components/PageHero";

import FormGuard from "../Components/FormGuard";
import { t, lp } from "../lib/i18n";
export default function Contact() {
    const {
        settings = {},
        flash = {},
    } = usePage().props;

    const whatsappUrl =
        buildWhatsappUrl(
            settings.whatsapp
        );

    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        website: "",
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post("/contact", {
            preserveScroll: true,

            onSuccess: () => {
                reset();
            },
        });
    };

    return (
        <div className="bg-white">

            {/* HERO */}

            <PageHero

                title={t("Restons en contact")}

                description={t(
                    "Notre équipe est disponible pour répondre à vos questions concernant les inscriptions, les programmes et la vie scolaire."
                )}

            />

            {/* COORDONNÉES + FORMULAIRE */}

            <section className="py-20">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">

                        {/* INFORMATIONS */}

                        <div>

                            <p className="font-semibold text-blue-600">
                                {t("Coordonnées")}
                            </p>

                            <h2 className="mt-2 text-3xl text-blue-950">
                                {t("Comment nous joindre ?")}
                            </h2>

                            <p className="mt-4 max-w-xl leading-7 text-slate-600">
                                {t(
                                    "Vous pouvez contacter directement l'établissement par téléphone, e-mail ou vous rendre sur place."
                                )}
                            </p>


                            <div className="mt-10 space-y-5">

                                {settings.address && (

                                    <ContactCard
                                        icon={MapPin}
                                        title={t("Adresse")}
                                    >

                                        <p>
                                            {settings.address}
                                        </p>

                                        {(settings.city ||
                                            settings.country) && (

                                            <p className="mt-1">

                                                {[
                                                    settings.city,
                                                    settings.country,
                                                ]
                                                    .filter(Boolean)
                                                    .join(", ")}

                                            </p>

                                        )}

                                    </ContactCard>

                                )}


                                {settings.phone && (

                                    <ContactCard
                                        icon={Phone}
                                        title={t("Téléphone")}
                                    >

                                        <a
                                            href={`tel:${normalizePhone(settings.phone)}`}
                                            className="font-medium text-slate-700 hover:text-blue-600"
                                        >
                                            {settings.phone}
                                        </a>

                                        {settings.phone_secondary && (

                                            <div className="mt-1">

                                                <a
                                                    href={`tel:${normalizePhone(settings.phone_secondary)}`}
                                                    className="font-medium text-slate-700 hover:text-blue-600"
                                                >
                                                    {settings.phone_secondary}
                                                </a>

                                            </div>

                                        )}

                                    </ContactCard>

                                )}


                                {settings.email && (

                                    <ContactCard
                                        icon={Mail}
                                        title={t("Adresse e-mail")}
                                    >

                                        <a
                                            href={`mailto:${settings.email}`}
                                            className="break-all font-medium text-slate-700 hover:text-blue-600"
                                        >
                                            {settings.email}
                                        </a>

                                    </ContactCard>

                                )}


                                {settings.opening_hours && (

                                    <ContactCard
                                        icon={Clock}
                                        title={t("Horaires d'ouverture")}
                                    >

                                        <p>
                                            {settings.opening_hours}
                                        </p>

                                    </ContactCard>

                                )}

                            </div>


                            {/* RÉSEAUX SOCIAUX */}

                            {(settings.facebook ||
                                settings.instagram ||
                                settings.youtube ||
                                whatsappUrl) && (

                                <div className="mt-10">

                                    <p className="font-bold text-slate-900">
                                        {t("Retrouvez-nous également")}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-3">

                                        {settings.facebook && (

                                            <SocialButton
                                                href={settings.facebook}
                                                label={t("Facebook")}
                                                icon={ArrowUpRight}
                                            />

                                        )}

                                        {settings.instagram && (

                                            <SocialButton
                                                href={settings.instagram}
                                                label={t("Instagram")}
                                                icon={ArrowUpRight}
                                            />

                                        )}

                                        {settings.youtube && (

                                            <SocialButton
                                                href={settings.youtube}
                                                label={t("YouTube")}
                                                icon={ArrowUpRight}
                                            />

                                        )}

                                        {whatsappUrl && (

                                            <SocialButton
                                                href={whatsappUrl}
                                                label={t("WhatsApp")}
                                                icon={MessageCircle}
                                            />

                                        )}

                                    </div>

                                </div>

                            )}

                        </div>


                        {/* FORMULAIRE DE CONTACT */}

                        <div className="rounded-3xl bg-slate-50 p-7 sm:p-10">

                            <p className="font-semibold text-blue-600">
                                {t("Envoyez-nous un message")}
                            </p>

                            <h2 className="mt-2 text-3xl text-blue-950">
                                {t("Une question ?")}
                            </h2>

                            <p className="mt-4 leading-7 text-slate-600">
                                {t(
                                    "Remplissez le formulaire ci-dessous. Notre équipe vous répondra dans les meilleurs délais."
                                )}
                            </p>


                            {/* MESSAGE DE SUCCÈS */}

                            {flash.success && (

                                <div className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                                    {flash.success}
                                </div>

                            )}


                            <form
                                onSubmit={submit}
                                className="mt-8 space-y-5"
                            >
                                <FormGuard
                                    data={data}
                                    setData={setData}
                                    errors={errors}
                                />


                                {/* NOM */}

                                <div>

                                    <label
                                        htmlFor="name"
                                        className="mb-2 block font-semibold text-slate-800"
                                    >
                                        {t("Nom complet")}
                                        <span className="text-red-500">
                                            {" "}*
                                        </span>
                                    </label>

                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData(
                                                "name",
                                                e.target.value
                                            )
                                        }
                                        placeholder={t("Votre nom complet")}
                                        className={`
                                            w-full
                                            rounded-xl
                                            border
                                            bg-white
                                            px-4
                                            py-3
                                            outline-none
                                            transition
                                            focus:ring-2
                                            ${
                                                errors.name
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                                            }
                                        `}
                                    />

                                    {errors.name && (

                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.name}
                                        </p>

                                    )}

                                </div>


                                {/* EMAIL */}

                                <div>

                                    <label
                                        htmlFor="email"
                                        className="mb-2 block font-semibold text-slate-800"
                                    >
                                        {t("Adresse e-mail")}
                                        <span className="text-red-500">
                                            {" "}*
                                        </span>
                                    </label>

                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData(
                                                "email",
                                                e.target.value
                                            )
                                        }
                                        placeholder={t("exemple@email.com")}
                                        className={`
                                            w-full
                                            rounded-xl
                                            border
                                            bg-white
                                            px-4
                                            py-3
                                            outline-none
                                            transition
                                            focus:ring-2
                                            ${
                                                errors.email
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                                            }
                                        `}
                                    />

                                    {errors.email && (

                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.email}
                                        </p>

                                    )}

                                </div>


                                {/* TÉLÉPHONE */}

                                <div>

                                    <label
                                        htmlFor="phone"
                                        className="mb-2 block font-semibold text-slate-800"
                                    >
                                        {t("Téléphone")}
                                    </label>

                                    <input
                                        id="phone"
                                        type="tel"
                                        value={data.phone}
                                        onChange={(e) =>
                                            setData(
                                                "phone",
                                                e.target.value
                                            )
                                        }
                                        placeholder="+228 ..."
                                        className={`
                                            w-full
                                            rounded-xl
                                            border
                                            bg-white
                                            px-4
                                            py-3
                                            outline-none
                                            transition
                                            focus:ring-2
                                            ${
                                                errors.phone
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                                            }
                                        `}
                                    />

                                    {errors.phone && (

                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.phone}
                                        </p>

                                    )}

                                </div>


                                {/* SUJET */}

                                <div>

                                    <label
                                        htmlFor="subject"
                                        className="mb-2 block font-semibold text-slate-800"
                                    >
                                        {t("Sujet")}
                                    </label>

                                    <input
                                        id="subject"
                                        type="text"
                                        value={data.subject}
                                        onChange={(e) =>
                                            setData(
                                                "subject",
                                                e.target.value
                                            )
                                        }
                                        placeholder={t("Objet de votre message")}
                                        className={`
                                            w-full
                                            rounded-xl
                                            border
                                            bg-white
                                            px-4
                                            py-3
                                            outline-none
                                            transition
                                            focus:ring-2
                                            ${
                                                errors.subject
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                                            }
                                        `}
                                    />

                                    {errors.subject && (

                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.subject}
                                        </p>

                                    )}

                                </div>


                                {/* MESSAGE */}

                                <div>

                                    <label
                                        htmlFor="message"
                                        className="mb-2 block font-semibold text-slate-800"
                                    >
                                        {t("Message")}
                                        <span className="text-red-500">
                                            {" "}*
                                        </span>
                                    </label>

                                    <textarea
                                        id="message"
                                        rows="6"
                                        value={data.message}
                                        onChange={(e) =>
                                            setData(
                                                "message",
                                                e.target.value
                                            )
                                        }
                                        placeholder={t("Écrivez votre message...")}
                                        className={`
                                            w-full
                                            resize-none
                                            rounded-xl
                                            border
                                            bg-white
                                            px-4
                                            py-3
                                            outline-none
                                            transition
                                            focus:ring-2
                                            ${
                                                errors.message
                                                    ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                                    : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                                            }
                                        `}
                                    />

                                    {errors.message && (

                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.message}
                                        </p>

                                    )}

                                </div>


                                {/* BOUTON */}

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="
                                        inline-flex
                                        w-full
                                        items-center
                                        justify-center
                                        gap-2
                                        rounded-xl
                                        bg-blue-600
                                        px-6
                                        py-3.5
                                        font-bold
                                        text-white
                                        transition
                                        hover:bg-blue-700
                                        disabled:cursor-not-allowed
                                        disabled:opacity-60
                                    "
                                >
                                    <Send size={18} />

                                    {processing
                                        ? t("Envoi en cours...")
                                        : t("Envoyer le message")}
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </section>

            {/* VISITE */}

            <section className="bg-paper py-16 sm:py-24">

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="rounded-3xl bg-white p-7 shadow-sm sm:p-10">

                        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

                            <div>

                                <p className="font-semibold text-blue-600">
                                    {t("Vous souhaitez nous rencontrer ?")}
                                </p>

                                <h2 className="mt-2 text-3xl text-blue-950">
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

function ContactCard({
    icon: Icon,
    title,
    children,
}) {
    return (
        <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">

                <Icon
                    size={20}
                    className="text-blue-600"
                />

            </div>

            <div>

                <h3 className="font-bold text-slate-900">
                    {title}
                </h3>

                <div className="mt-1 text-sm leading-6 text-slate-600">
                    {children}
                </div>

            </div>

        </div>
    );
}


/*
|--------------------------------------------------------------------------
| BOUTON RÉSEAU SOCIAL
|--------------------------------------------------------------------------
*/

function SocialButton({
    href,
    label,
    icon: Icon,
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition hover:bg-blue-50 hover:ring-blue-200"
        >
            <Icon size={16} />
            {label}
        </a>
    );
}


/*
|--------------------------------------------------------------------------
| NORMALISATION DU NUMÉRO
|--------------------------------------------------------------------------
*/

function normalizePhone(phone) {
    if (!phone) {
        return "";
    }

    return phone.replace(
        /[^\d+]/g,
        ""
    );
}


/*
|--------------------------------------------------------------------------
| LIEN WHATSAPP
|--------------------------------------------------------------------------
*/

function buildWhatsappUrl(phone) {
    if (!phone) {
        return null;
    }

    const normalized =
        phone.replace(
            /\D/g,
            ""
        );

    if (!normalized) {
        return null;
    }

    return `https://wa.me/${normalized}`;
}