import { Building2, CalendarDays, Clock, GraduationCap, MapPin, MessageSquare, User } from "lucide-react";
import { useForm } from "@inertiajs/react";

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

export default function Visite() {
    const form = useForm({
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
            submitLabel="Envoyer la demande de visite"
            success={{
                title: "Demande de visite envoyée avec succès",
                text: "Votre demande de visite a bien été enregistrée. Notre équipe vous contactera afin de confirmer la date et l'heure définitives du rendez-vous.",
            }}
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
                        text="Choisissez une date qui vous convient. L'administration confirmera ensuite le rendez-vous."
                    />
                    <NextStepCard
                        icon={MapPin}
                        title="Après votre demande"
                        text="Après réception de votre demande, l'administration pourra vous contacter pour confirmer la date et l'heure définitives de la visite."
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
            </FormSection>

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
