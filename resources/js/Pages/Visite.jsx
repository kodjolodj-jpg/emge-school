import { Building2, CalendarDays, Clock, GraduationCap, MapPin, MessageSquare, User } from "lucide-react";
import { useForm } from "@inertiajs/react";
import { useState } from "react";

import SlotPicker from "../Components/SlotPicker";

import {
    CYCLE_OPTIONS,
    ContactFields,
    FormSection,
    Input,
    IntroCard,
    NextStepCard,
    PublicFormPage,
    Select,
    SideCard,
    Textarea,
} from "../Components/PublicForm";
import { t, lp } from "../lib/i18n";

export default function Visite({ slots = [] }) {
    const form = useForm({
        website: "",
        name: "",
        email: "",
        phone: "",
        student_name: "",
        cycle: "",
        visit_slot_id: null,
        preferred_date: "",
        preferred_time: "",
        message: "",
    });

    const hasSlots = slots.length > 0;
    const [freeRequest, setFreeRequest] = useState(!hasSlots);
    const [booked, setBooked] = useState(false);

    const submit = (event) => {
        event.preventDefault();
        setBooked(!freeRequest);
        form.transform((data) =>
            freeRequest ? { ...data, visit_slot_id: null } : { ...data, preferred_date: "", preferred_time: "" }
        );
        form.post(lp("/visite"), {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    const today = new Date().toISOString().split("T")[0];

    return (
        <PublicFormPage
            title={t("Planifier une visite")}
            description={t(
                "Venez découvrir le Complexe Scolaire Bilingue E.M.G.E., ses espaces et son environnement éducatif. Indiquez le créneau qui vous conviendrait et notre équipe pourra confirmer le rendez-vous."
            )}
            form={form}
            onSubmit={submit}
            submitLabel={freeRequest ? t("Envoyer la demande de visite") : t("Réserver ce créneau")}
            success={
                booked
                    ? {
                          title: t("Votre visite est réservée"),
                          text: t(
                              "Un e-mail de confirmation vient de vous être envoyé avec la date, l'heure et l'adresse."
                          ),
                      }
                    : {
                          title: t("Demande de visite envoyée avec succès"),
                          text: t(
                              "Votre demande de visite a bien été enregistrée. Notre équipe vous contactera afin de confirmer la date et l'heure définitives du rendez-vous."
                          ),
                      }
            }
            aside={
                <>
                    <IntroCard
                        title={t("Découvrez notre environnement scolaire")}
                        text={t(
                            "Une visite vous permettra de mieux découvrir l'établissement avant de poursuivre vos démarches d'admission."
                        )}
                    />
                    <SideCard
                        icon={Building2}
                        title={t("Découvrez l'école")}
                        text={t(
                            "La visite vous permet de découvrir l'environnement dans lequel les élèves évoluent."
                        )}
                    />
                    <SideCard
                        icon={GraduationCap}
                        title={t("Échangez avec nous")}
                        text={t(
                            "Profitez de cette occasion pour nous poser toutes vos questions sur nos cycles et nos programmes d'enseignement."
                        )}
                    />
                    <SideCard
                        icon={CalendarDays}
                        title={t("Sur rendez-vous")}
                        text={
                            hasSlots
                                ? t("Choisissez un créneau libre : votre visite est confirmée immédiatement.")
                                : t(
                                "Choisissez une date qui vous convient. L'administration confirmera ensuite le rendez-vous."
                            )
                        }
                    />
                    <NextStepCard
                        icon={MapPin}
                        title={freeRequest ? t("Après votre demande") : t("Après votre réservation")}
                        text={
                            freeRequest
                                ? t(
                                "Après réception de votre demande, l'administration pourra vous contacter pour confirmer la date et l'heure définitives de la visite."
                            )
                                : t(
                                "Vous recevez aussitôt un e-mail de confirmation. Un empêchement ? Appelez le secrétariat pour libérer la place."
                            )
                        }
                    />
                </>
            }
        >
            <FormSection
                title={t("Vos coordonnées")}
                description={t(
                    "Indiquez vos coordonnées afin que l'établissement puisse vous recontacter."
                )}
                icon={User}
            >
                <ContactFields
                    form={form}
                    nameField="name"
                    nameLabel={t("Nom complet *")}
                    namePlaceholder={t("Nom et prénom")}
                    emailLabel={t("Adresse e-mail *")}
                    emailRequired
                />
            </FormSection>

            <FormSection
                title={t("Scolarité envisagée")}
                description={t("Précisez le cycle qui vous intéresse pour votre enfant.")}
                icon={GraduationCap}
            >
                <Input form={form} name="student_name" label={t("Nom de l'enfant")} placeholder={t("Nom et prénom de l'enfant")} />
                <Select
                    form={form}
                    name="cycle"
                    label={t("Cycle qui vous intéresse *")}
                    placeholder={t("Sélectionner un cycle")}
                    options={CYCLE_OPTIONS}
                    required
                />
            </FormSection>

            {hasSlots && !freeRequest ? (
                <FormSection
                    title={t("Choisissez votre créneau")}
                    description={t(
                        "Les créneaux affichés sont ouverts par l'école. Votre visite est confirmée dès la réservation."
                    )}
                    icon={CalendarDays}
                >
                    <SlotPicker
                        slots={slots}
                        value={form.data.visit_slot_id}
                        onChange={(id) => form.setData("visit_slot_id", id)}
                        error={form.errors.visit_slot_id ?? form.errors.preferred_date}
                    />
                    <button
                        type="button"
                        onClick={() => setFreeRequest(true)}
                        className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
                    >
                        {t("Aucun créneau ne vous convient ? Proposez une date")}
                    </button>
                </FormSection>
            ) : (
                <FormSection
                    title={t("Date souhaitée")}
                    description={t(
                        "Proposez le créneau qui vous conviendrait pour découvrir l'établissement."
                    )}
                    icon={CalendarDays}
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Input form={form} name="preferred_date" label={t("Date souhaitée *")} type="date" min={today} required />
                        <Input form={form} name="preferred_time" label={t("Heure souhaitée")} type="time" icon={Clock} />
                    </div>
                    <p className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-relaxed text-blue-800">
                        <CalendarDays size={19} className="mt-0.5 shrink-0 text-blue-600" />
                        {t(
                            "Le créneau choisi constitue une préférence. L'établissement pourra vous proposer ou confirmer un créneau après réception de la demande."
                        )}
                    </p>
                    {hasSlots && (
                        <button
                            type="button"
                            onClick={() => setFreeRequest(false)}
                            className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
                        >
                            {t("Revenir aux créneaux disponibles")}
                        </button>
                    )}
                </FormSection>
            )}

            <FormSection
                title={t("Informations complémentaires")}
                description={t("Ajoutez toute précision qui pourrait nous aider à préparer votre visite.")}
                icon={MessageSquare}
            >
                <Textarea
                    form={form}
                    name="message"
                    label={t("Message")}
                    placeholder={t(
                        "Une question particulière ou une information que vous souhaitez nous communiquer..."
                    )}
                />
            </FormSection>
        </PublicFormPage>
    );
}
