import {
    Clock,
    ExternalLink,
    Mail,
    MapPin,
    Phone
} from "lucide-react";

import {
    Link,
    usePage,
} from "@inertiajs/react";


export default function Footer() {

    const {
        settings = {},
    } = usePage().props;


    const currentYear =
        new Date().getFullYear();


    const whatsappUrl =
        buildWhatsappUrl(
            settings.whatsapp
        );


    return (
        <footer className="bg-slate-950 text-slate-300">

            {/* =====================================================
                CONTENU PRINCIPAL
                ===================================================== */}

            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">


                    {/* =================================================
                        ÉTABLISSEMENT
                        ================================================= */}

                    <div>

                        <div className="flex items-center gap-3">

                            {settings.logo ? (

                                <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white">

                                    <img
                                        src={`/storage/${settings.logo}`}
                                        alt={
                                            settings.school_name ||
                                            "Logo E.M.G.E."
                                        }
                                        className="h-full w-full object-contain p-1"
                                    />

                                </div>

                            ) : (

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 font-extrabold text-white">

                                    {
                                        settings.school_short_name ||
                                        "E.M.G.E."
                                    }

                                </div>

                            )}


                            <div>

                                <p className="font-extrabold text-white">

                                    {
                                        settings.school_short_name ||
                                        "E.M.G.E."
                                    }

                                </p>


                                <p className="mt-0.5 text-xs text-slate-400">

                                    {
                                        settings.school_name ||
                                        "Complexe Scolaire Bilingue E.M.G.E."
                                    }

                                </p>

                            </div>

                        </div>


                        <p className="mt-5 text-sm leading-7 text-slate-400">

                            {
                                settings.footer_description ||
                                "Un environnement éducatif bilingue consacré à l'épanouissement et à la réussite de chaque élève."
                            }

                        </p>


                        {settings.slogan && (

                            <p className="mt-4 text-sm font-semibold italic text-blue-300">

                                “{settings.slogan}”

                            </p>

                        )}

                    </div>


                    {/* =================================================
                        LIENS RAPIDES
                        ================================================= */}

                    <div>

                        <h3 className="font-bold text-white">
                            Liens rapides
                        </h3>


                        <div className="mt-5 flex flex-col gap-3">

                            <FooterLink href="/">
                                Accueil
                            </FooterLink>


                            <FooterLink href="/cycles">
                                Nos Cycles
                            </FooterLink>


                            <FooterLink href="/admissions/maternelle">
                                Admissions
                            </FooterLink>


                            <FooterLink href="/actualites">
                                Actualités
                            </FooterLink>


                            <FooterLink href="/medias">
                                Médias
                            </FooterLink>


                            <FooterLink href="/visite">
                                Prendre rendez-vous
                            </FooterLink>


                            <FooterLink href="/preinscription">
                                Préinscription
                            </FooterLink>

                        </div>

                    </div>


                    {/* =================================================
                        CONTACT
                        ================================================= */}

                    <div>

                        <h3 className="font-bold text-white">
                            Contact
                        </h3>


                        <div className="mt-5 space-y-4">


                            {/* ADRESSE */}

                            {settings.address && (
                                <ContactItem icon={MapPin}>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                            [
                                                settings.address,
                                                settings.city,
                                                settings.country,
                                            ]
                                                .filter(Boolean)
                                                .join(", ")
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="transition hover:text-white hover:underline"
                                    >
                                        {settings.address}

                                        {(settings.city ||
                                            settings.country) && (
                                                <>
                                                    <br />

                                                    {[
                                                        settings.city,
                                                        settings.country,
                                                    ]
                                                        .filter(Boolean)
                                                        .join(", ")}
                                                </>
                                            )}
                                    </a>
                                </ContactItem>
                            )}


                            {/* TÉLÉPHONE PRINCIPAL */}

                            {settings.phone && (

                                <ContactItem
                                    icon={Phone}
                                >

                                    <a
                                        href={`tel:${normalizePhone(
                                            settings.phone
                                        )}`}
                                        className="hover:text-white"
                                    >

                                        {settings.phone}

                                    </a>

                                </ContactItem>

                            )}


                            {/* TÉLÉPHONE SECONDAIRE */}

                            {settings.phone_secondary && (

                                <ContactItem
                                    icon={Phone}
                                >

                                    <a
                                        href={`tel:${normalizePhone(
                                            settings.phone_secondary
                                        )}`}
                                        className="hover:text-white"
                                    >

                                        {settings.phone_secondary}

                                    </a>

                                </ContactItem>

                            )}


                            {/* EMAIL */}

                            {settings.email && (

                                <ContactItem
                                    icon={Mail}
                                >

                                    <a
                                        href={`mailto:${settings.email}`}
                                        className="break-all hover:text-white"
                                    >

                                        {settings.email}

                                    </a>

                                </ContactItem>

                            )}


                            {/* HORAIRES */}

                            {settings.opening_hours && (

                                <ContactItem
                                    icon={Clock}
                                >

                                    {settings.opening_hours}

                                </ContactItem>

                            )}

                        </div>

                    </div>


                    {/* =================================================
                        RÉSEAUX SOCIAUX
                        ================================================= */}

                    <div>

                        <h3 className="font-bold text-white">
                            Suivez-nous
                        </h3>


                        <p className="mt-5 text-sm leading-6 text-slate-400">

                            Retrouvez les actualités et
                            activités de l'établissement
                            sur nos réseaux sociaux.

                        </p>


                        <div className="mt-5 flex flex-wrap gap-3">


                            {/* FACEBOOK */}

                            {settings.facebook && (

                                <SocialLink
                                    href={
                                        settings.facebook
                                    }
                                    label="Facebook"
                                    icon={
                                        ExternalLink
                                    }
                                />

                            )}


                            {/* INSTAGRAM */}

                            {settings.instagram && (

                                <SocialLink
                                    href={
                                        settings.instagram
                                    }
                                    label="Instagram"
                                    icon={
                                        ExternalLink
                                    }
                                />

                            )}


                            {/* YOUTUBE */}

                            {settings.youtube && (

                                <SocialLink
                                    href={
                                        settings.youtube
                                    }
                                    label="YouTube"
                                    icon={
                                        ExternalLink
                                    }
                                />

                            )}


                            {/* WHATSAPP */}

                            {whatsappUrl && (

                                <SocialLink
                                    href={
                                        whatsappUrl
                                    }
                                    label="WhatsApp"
                                    icon={
                                        Phone
                                    }
                                />

                            )}

                        </div>


                        {!settings.facebook &&
                            !settings.instagram &&
                            !settings.youtube &&
                            !whatsappUrl && (

                                <p className="mt-4 text-sm text-slate-500">

                                    Les réseaux sociaux
                                    seront bientôt disponibles.

                                </p>

                            )}

                    </div>

                </div>

            </div>


            {/* =====================================================
                COPYRIGHT
                ===================================================== */}

            <div className="border-t border-white/10">

                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

                    <p>

                        © {currentYear}{" "}

                        {
                            settings.school_name ||
                            "Complexe Scolaire Bilingue E.M.G.E."
                        }.

                        {" "}Tous droits réservés.

                    </p>


                    <div className="flex flex-wrap gap-x-5 gap-y-2">

                        <Link
                            href="/"
                            className="hover:text-slate-300"
                        >
                            Accueil
                        </Link>


                        <Link
                            href="/admissions/maternelle"
                            className="hover:text-slate-300"
                        >
                            Admissions
                        </Link>

                    </div>

                </div>

            </div>

        </footer>
    );
}


/* =========================================================
   LIEN DU FOOTER
   ========================================================= */

function FooterLink({
    href,
    children,
}) {

    return (
        <Link
            href={href}
            className="text-sm text-slate-400 transition hover:translate-x-1 hover:text-white"
        >

            {children}

        </Link>
    );
}


/* =========================================================
   ÉLÉMENT DE CONTACT
   ========================================================= */

function ContactItem({
    icon: Icon,
    children,
}) {

    return (
        <div className="flex items-start gap-3 text-sm text-slate-400">

            <Icon
                size={17}
                className="mt-0.5 shrink-0 text-blue-400"
            />


            <div className="leading-6">

                {children}

            </div>

        </div>
    );
}


/* =========================================================
   RÉSEAUX SOCIAUX
   ========================================================= */

function SocialLink({
    href,
    label,
    icon: Icon,
}) {

    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-slate-300 transition hover:bg-blue-600 hover:text-white"
        >

            <Icon
                size={18}
            />

        </a>
    );
}


/* =========================================================
   NORMALISATION DU NUMÉRO
   ========================================================= */

function normalizePhone(
    phone
) {

    if (!phone) {
        return "";
    }


    return phone.replace(
        /[^\d+]/g,
        ""
    );
}


/* =========================================================
   LIEN WHATSAPP
   ========================================================= */

function buildWhatsappUrl(
    phone
) {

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