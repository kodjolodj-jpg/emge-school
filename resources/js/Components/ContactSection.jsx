import { useEffect, useRef } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useForm, usePage } from "@inertiajs/react";

import ContactAction, { mapsUrl } from "./ContactAction";
import FormGuard from "./FormGuard";
import { PrivacyNotice } from "./PublicForm";
import { t, lp } from "../lib/i18n";

/**
 * Coordonnées, réseaux sociaux et formulaire de contact.
 * Utilisé sur la page Contact et en bas de l'accueil.
 */
export default function ContactSection({ id }) {
    const { settings = {}, flash = {} } = usePage().props;
    const whatsappUrl = buildWhatsappUrl(settings.whatsapp);
    const successRef = useRef(null);

    const form = useForm({
        website: "",
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const submit = (e) => {
        e.preventDefault();
        form.post(lp("/contact"), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    useEffect(() => {
        if (flash.success) {
            successRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }, [flash.success]);

    const cityLine = [settings.city, settings.country].filter(Boolean).join(", ");
    const socials = [
        settings.facebook && { href: settings.facebook, label: t("Facebook"), icon: ArrowUpRight },
        settings.instagram && { href: settings.instagram, label: t("Instagram"), icon: ArrowUpRight },
        settings.youtube && { href: settings.youtube, label: t("YouTube"), icon: ArrowUpRight },
        whatsappUrl && { href: whatsappUrl, label: t("WhatsApp"), icon: MessageCircle },
    ].filter(Boolean);
    const linkClass = "font-medium text-slate-700 hover:text-blue-600";

    return (
        <section id={id} className="scroll-mt-24 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                    {/* INFORMATIONS */}
                    <div>
                        <p className="font-semibold text-blue-600">{t("Coordonnées")}</p>
                        <h2 className="mt-2 text-3xl text-blue-900">{t("Comment nous joindre ?")}</h2>
                        <p className="mt-4 max-w-xl leading-7 text-slate-600">
                            {t("Vous pouvez contacter directement l'établissement par téléphone, e-mail ou vous rendre sur place.")}
                        </p>

                        <div className="mt-10 space-y-5">
                            {settings.address && (
                                <ContactCard icon={MapPin} title={t("Adresse")}>
                                    <a
                                        href={mapsUrl([settings.address, cityLine].filter(Boolean).join(", "))}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={linkClass}
                                    >
                                        {settings.address}
                                        {cityLine && <span className="mt-1 block">{cityLine}</span>}
                                    </a>
                                </ContactCard>
                            )}

                            {settings.phone && (
                                <ContactCard icon={Phone} title={t("Téléphone")}>
                                    {[settings.phone, settings.phone_secondary].filter(Boolean).map((phone) => (
                                        <div key={phone}>
                                            <ContactAction type="phone" value={phone} className={linkClass} />
                                        </div>
                                    ))}
                                </ContactCard>
                            )}

                            {settings.email && (
                                <ContactCard icon={Mail} title={t("Adresse e-mail")}>
                                    <ContactAction type="email" value={settings.email} className={`break-all ${linkClass}`} />
                                </ContactCard>
                            )}

                            {settings.opening_hours && (
                                <ContactCard icon={Clock} title={t("Horaires d'ouverture")}>
                                    <p>{settings.opening_hours}</p>
                                </ContactCard>
                            )}
                        </div>

                        {socials.length > 0 && (
                            <div className="mt-10">
                                <p className="font-bold text-slate-900">{t("Retrouvez-nous également")}</p>
                                <div className="mt-4 flex flex-wrap gap-3">
                                    {socials.map(({ href, label, icon: Icon }) => (
                                        <a
                                            key={label}
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-blue-900 ring-1 ring-inset ring-slate-200 transition hover:bg-blue-50 hover:ring-blue-200"
                                        >
                                            <Icon size={16} />
                                            {label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* FORMULAIRE */}
                    <div className="rounded-3xl bg-slate-50 p-7 sm:p-10">
                        <p className="font-semibold text-blue-600">{t("Envoyez-nous un message")}</p>
                        <h2 className="mt-2 text-3xl text-blue-900">{t("Une question ?")}</h2>
                        <p className="mt-4 leading-7 text-slate-600">
                            {t("Remplissez le formulaire ci-dessous. Notre équipe vous répondra dans les meilleurs délais.")}
                        </p>

                        {flash.success && (
                            <div
                                ref={successRef}
                                role="status"
                                className="mt-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
                            >
                                {flash.success}
                            </div>
                        )}

                        <form onSubmit={submit} className="mt-8 space-y-5">
                            <FormGuard data={form.data} setData={form.setData} errors={form.errors} />

                            <ContactField form={form} name="name" label={t("Nom complet")} required placeholder={t("Votre nom complet")} />
                            <ContactField form={form} name="email" type="email" label={t("Adresse e-mail")} required placeholder={t("exemple@email.com")} />
                            <ContactField form={form} name="phone" type="tel" label={t("Téléphone")} placeholder="+228 ..." />
                            <ContactField form={form} name="subject" label={t("Sujet")} placeholder={t("Objet de votre message")} />
                            <ContactField form={form} name="message" textarea label={t("Message")} required placeholder={t("Écrivez votre message...")} />

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <Send size={18} />
                                {form.processing ? t("Envoi en cours...") : t("Envoyer le message")}
                            </button>

                            <PrivacyNotice />
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

function ContactField({ form, name, label, required = false, textarea = false, type = "text", placeholder }) {
    const error = form.errors[name];
    const Tag = textarea ? "textarea" : "input";

    return (
        <div>
            <label htmlFor={`contact-${name}`} className="mb-2 block font-semibold text-slate-800">
                {label}
                {required && <span className="text-red-500"> *</span>}
            </label>
            <Tag
                id={`contact-${name}`}
                type={textarea ? undefined : type}
                rows={textarea ? 6 : undefined}
                value={form.data[name]}
                onChange={(e) => form.setData(name, e.target.value)}
                placeholder={placeholder}
                className={`w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:ring-2 ${textarea ? "resize-none" : ""} ${
                    error
                        ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                        : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                }`}
            />
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
    );
}

function ContactCard({ icon: Icon, title, children }) {
    return (
        <div className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">
                <Icon size={20} className="text-blue-600" />
            </div>
            <div>
                <h3 className="font-bold text-slate-900">{title}</h3>
                <div className="mt-1 text-sm leading-6 text-slate-600">{children}</div>
            </div>
        </div>
    );
}

function buildWhatsappUrl(phone) {
    const normalized = phone ? String(phone).replace(/\D/g, "") : "";
    return normalized ? `https://wa.me/${normalized}` : null;
}
