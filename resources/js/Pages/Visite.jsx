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
        form.post("/visite", {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    const today = new Date().toISOString().split("T")[0];

    return (
        <PublicFormPage
            title="Planifier une visite"
            description="Venez découvrir le Complexe Scolaire Bilingue E.M.G.E., ses espaces et son environnement éducatif. Indiquez le créneau qui vous conviendrait et notre équipe pourra confirmer le rendez-vous."
            form={form}
            onSubmit={submit}
            submitLabel={freeRequest ? "Envoyer la demande de visite" : "Réserver ce créneau"}
            success={
                booked
                    ? {
                          title: "Votre visite est réservée",
                          text: "Un e-mail de confirmation vient de vous être envoyé avec la date, l'heure et l'adresse. Un rappel vous sera adressé la veille.",
                      }
                    : {
                          title: "Demande de visite envoyée avec succès",
                          text: "Votre demande de visite a bien été enregistrée. Notre équipe vous contactera afin de confirmer la date et l'heure définitives du rendez-vous.",
                      }
            }
            aside={
                <>
                    <IntroCard
                        title="Découvrez notre environnement scolaire"
                        text="Une visite vous permettra de mieux découvrir l'établissement avant de poursuivre vos démarches d'admission."
                    />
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
                        text={
                            hasSlots
                                ? "Choisissez un créneau libre : votre visite est confirmée immédiatement."
                                : "Choisissez une date qui vous convient. L'administration confirmera ensuite le rendez-vous."
                        }
                    />
                    <NextStepCard
                        icon={MapPin}
                        title={freeRequest ? "Après votre demande" : "Après votre réservation"}
                        text={
                            freeRequest
                                ? "Après réception de votre demande, l'administration pourra vous contacter pour confirmer la date et l'heure définitives de la visite."
                                : "Vous recevez aussitôt un e-mail de confirmation, puis un rappel la veille. Un empêchement ? Appelez le secrétariat pour libérer la place."
                        }
                    />
                </>
            }
        >
            <FormSection
                title="Vos coordonnées"
                description="Indiquez vos coordonnées afin que l'établissement puisse vous recontacter."
                icon={User}
            >
                <ContactFields
                    form={form}
                    nameField="name"
                    nameLabel="Nom complet *"
                    namePlaceholder="Nom et prénom"
                    emailLabel="Adresse e-mail *"
                    emailRequired
                />
            </FormSection>

            <FormSection
                title="Scolarité envisagée"
                description="Précisez le cycle qui vous intéresse pour votre enfant."
                icon={GraduationCap}
            >
                <Input form={form} name="student_name" label="Nom de l'enfant" placeholder="Nom et prénom de l'enfant" />
                <Select
                    form={form}
                    name="cycle"
                    label="Cycle qui vous intéresse *"
                    placeholder="Sélectionner un cycle"
                    options={CYCLE_OPTIONS}
                    required
                />
            </FormSection>

            {hasSlots && !freeRequest ? (
                <FormSection
                    title="Choisissez votre créneau"
                    description="Les créneaux affichés sont ouverts par l'école. Votre visite est confirmée dès la réservation."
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
                        Aucun créneau ne vous convient ? Proposez une date
                    </button>
                </FormSection>
            ) : (
                <FormSection
                    title="Date souhaitée"
                    description="Proposez le créneau qui vous conviendrait pour découvrir l'établissement."
                    icon={CalendarDays}
                >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <Input form={form} name="preferred_date" label="Date souhaitée *" type="date" min={today} required />
                        <Input form={form} name="preferred_time" label="Heure souhaitée" type="time" icon={Clock} />
                    </div>
                    <p className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-4 text-sm leading-relaxed text-blue-800">
                        <CalendarDays size={19} className="mt-0.5 shrink-0 text-blue-600" />
                        Le créneau choisi constitue une préférence. L'établissement pourra vous proposer ou confirmer un
                        créneau après réception de la demande.
                    </p>
                    {hasSlots && (
                        <button
                            type="button"
                            onClick={() => setFreeRequest(false)}
                            className="text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
                        >
                            Revenir aux créneaux disponibles
                        </button>
                    )}
                </FormSection>
            )}

            <FormSection
                title="Informations complémentaires"
                description="Ajoutez toute précision qui pourrait nous aider à préparer votre visite."
                icon={MessageSquare}
            >
                <Textarea
                    form={form}
                    name="message"
                    label="Message"
                    placeholder="Une question particulière ou une information que vous souhaitez nous communiquer..."
                />
            </FormSection>
        </PublicFormPage>
    );
}
