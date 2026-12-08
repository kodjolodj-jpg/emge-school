import { Baby, BookOpen, CheckCircle2, GraduationCap, MessageSquare, Users } from "lucide-react";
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

/* Classes proposées pour chaque cycle */
const CLASSES = {
    maternelle: ["Maternelle 1", "Maternelle 2"],
    primaire: ["CP1", "CP2", "CE1", "CE2", "CM1", "CM2"],
    college: ["6e", "5e", "4e", "3e"],
};

export default function Preinscription() {
    const form = useForm({
        website: "",
        student_first_name: "",
        student_last_name: "",
        birth_date: "",
        cycle: "",
        class_level: "",
        parent_name: "",
        email: "",
        phone: "",
        message: "",
    });

    const submit = (event) => {
        event.preventDefault();
        form.post("/preinscription", {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    };

    /* Changer de cycle remet le choix de classe à zéro */
    const chooseCycle = (cycle) => {
        form.setData((data) => ({ ...data, cycle, class_level: "" }));
    };

    const classes = (CLASSES[form.data.cycle] ?? []).map((value) => ({ value, label: value }));

    return (
        <PublicFormPage
            title="Préinscription"
            description="Remplissez ce formulaire afin de transmettre une demande de préinscription à l'établissement."
            form={form}
            onSubmit={submit}
            submitLabel="Envoyer la demande"
            success={{
                title: "Demande envoyée avec succès",
                text: "Votre demande de préinscription a bien été transmise à l'établissement. Notre équipe vous contactera prochainement pour la suite de la procédure.",
            }}
            aside={
                <>
                    <IntroCard title="Choisissez le parcours adapté à votre enfant" />
                    <SideCard icon={Baby} title="Maternelle" text="Pour les premières années du parcours scolaire." />
                    <SideCard icon={BookOpen} title="Primaire" text="Pour poursuivre l'apprentissage des fondamentaux." />
                    <SideCard icon={GraduationCap} title="Collège" text="Pour le cycle secondaire du collège." />
                    <NextStepCard
                        icon={CheckCircle2}
                        title="Après l'envoi"
                        text="La demande sera transmise à l'administration. L'établissement pourra ensuite prendre contact avec le responsable afin de poursuivre la procédure d'admission."
                    />
                </>
            }
        >
            <FormSection
                title="Informations sur l'élève"
                description="Renseignez les informations concernant l'enfant."
                icon={GraduationCap}
            >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <Input form={form} name="student_first_name" label="Prénom *" required placeholder="Ex. Lina" />
                    <Input form={form} name="student_last_name" label="Nom *" required placeholder="Ex. Mensah" />
                    <Input form={form} name="birth_date" label="Date de naissance" type="date" />
                    <Select
                        form={form}
                        name="cycle"
                        label="Cycle demandé *"
                        placeholder="Sélectionner un cycle"
                        options={CYCLE_OPTIONS}
                        onChange={chooseCycle}
                        required
                    />
                </div>
                <Select
                    form={form}
                    name="class_level"
                    label="Classe souhaitée *"
                    placeholder={form.data.cycle ? "Sélectionner une classe" : "Sélectionnez d'abord un cycle"}
                    options={classes}
                    disabled={!form.data.cycle}
                    required
                />
            </FormSection>

            <FormSection
                title="Parent ou responsable"
                description="Ces coordonnées permettront à l'établissement de vous recontacter."
                icon={Users}
            >
                <ContactFields
                    form={form}
                    nameField="parent_name"
                    nameLabel="Nom complet du responsable *"
                    namePlaceholder="Nom et prénom du responsable"
                    emailLabel="E-mail"
                />
            </FormSection>

            <FormSection
                title="Informations complémentaires"
                description="Ajoutez ici toute précision utile concernant la demande."
                icon={MessageSquare}
            >
                <Textarea
                    form={form}
                    name="message"
                    label="Message"
                    placeholder="Vous pouvez ajouter toute information utile concernant la demande..."
                />
            </FormSection>
        </PublicFormPage>
    );
}
