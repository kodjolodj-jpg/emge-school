import { CalendarDays, Clock, Eye, Image, Info, MapPin, Sparkles, Star } from "lucide-react";
import { useForm } from "@inertiajs/react";

import EvenementGallery from "./EvenementGallery";
import {
    AdminFormHeader,
    ImagePicker,
    InfoLine,
    Panel,
    SelectField,
    SideCard,
    SubmitActions,
    TextField,
    ToggleField,
} from "./FormKit";

const CATEGORIES = [
    "Événement scolaire",
    "Activité culturelle",
    "Activité sportive",
    "Sortie pédagogique",
    "Cérémonie",
    "Réunion",
    "Concours",
    "Autre",
];

const toDateInput = (value) => (value ? String(value).slice(0, 10) : "");
const toTimeInput = (value) => (value ? String(value).slice(0, 5) : "");

const displayDate = (value) =>
    value
        ? new Date(`${value}T00:00:00`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })
        : "";

/**
 * Formulaire d'événement, commun à la création et à la modification.
 * En modification, la galerie photo s'affiche sous l'image principale.
 */
export default function EvenementForm({ evenement = null }) {
    const editing = Boolean(evenement);

    const form = useForm({
        ...(editing ? { _method: "PUT" } : {}),
        title: evenement?.title ?? "",
        category: evenement?.category ?? "Événement scolaire",
        excerpt: evenement?.excerpt ?? "",
        description: evenement?.description ?? "",
        event_date: toDateInput(evenement?.event_date),
        start_time: toTimeInput(evenement?.start_time),
        end_time: toTimeInput(evenement?.end_time),
        location: evenement?.location ?? "",
        image: null,
        is_published: Boolean(evenement?.is_published),
        is_featured: Boolean(evenement?.is_featured),
    });

    const { data, setData, post, processing, errors, progress } = form;

    const submit = (e) => {
        e.preventDefault();
        post(editing ? `/admin/evenements/${evenement.id}` : "/admin/evenements", {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <div>
            <AdminFormHeader
                backHref="/admin/evenements"
                backLabel="Retour à la liste des événements"
                section="Événements"
                title={editing ? "Modifier l'événement" : "Nouvel événement"}
                description={
                    editing
                        ? "Modifiez les informations, gérez les photos, leurs légendes et leur ordre d'affichage."
                        : "Ajoutez une activité, une cérémonie ou un événement organisé par l'établissement."
                }
            />

            <form onSubmit={submit}>
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                    <div className="space-y-6 xl:col-span-2">
                        <Panel icon={Sparkles} title="Informations générales" description="Présentation de l'événement.">
                            <TextField form={form} name="title" label="Titre de l'événement *" required />
                            <SelectField form={form} name="category" label="Type d'événement *" options={CATEGORIES} />
                            <TextField
                                form={form}
                                name="excerpt"
                                label="Résumé"
                                textarea
                                rows={3}
                                placeholder="Un court résumé de l'événement..."
                            />
                            <TextField
                                form={form}
                                name="description"
                                label="Description complète *"
                                textarea
                                rows={10}
                                required
                                placeholder="Décrivez l'événement..."
                            />
                        </Panel>

                        <Panel
                            icon={CalendarDays}
                            title="Date, horaires et lieu"
                            description="Informations pratiques concernant l'événement."
                        >
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <TextField form={form} name="event_date" label="Date *" type="date" required />
                                <TextField
                                    form={form}
                                    name="location"
                                    label="Lieu"
                                    icon={MapPin}
                                    placeholder="Ex. Cour principale"
                                />
                                <TextField form={form} name="start_time" label="Heure de début" type="time" icon={Clock} />
                                <TextField form={form} name="end_time" label="Heure de fin" type="time" icon={Clock} />
                            </div>
                        </Panel>

                        <Panel
                            icon={Image}
                            title="Affiche ou image principale"
                            description={
                                editing
                                    ? "L'image actuelle sera conservée si vous n'en sélectionnez pas une nouvelle."
                                    : "Facultatif : utilisez une affiche pour un événement à venir, ou une photo représentative pour un événement passé."
                            }
                        >
                            <ImagePicker
                                initialUrl={evenement?.image ? `/storage/${evenement.image}` : null}
                                alt={data.title}
                                onSelect={(file) => setData("image", file)}
                                error={errors.image}
                                progress={progress}
                            />
                        </Panel>

                        {editing && <EvenementGallery evenement={evenement} />}
                    </div>

                    <div className="space-y-6">
                        <SideCard title="Publication">
                            <div className="space-y-3">
                                <ToggleField
                                    icon={Eye}
                                    title="Publier l'événement"
                                    description={
                                        editing
                                            ? "L'événement sera visible publiquement."
                                            : "L'événement pourra être affiché sur le site public."
                                    }
                                    checked={data.is_published}
                                    onChange={(value) => setData("is_published", value)}
                                />
                                <ToggleField
                                    icon={Star}
                                    title="Mettre en avant"
                                    description="L'événement pourra être mis en avant sur le site."
                                    checked={data.is_featured}
                                    onChange={(value) => setData("is_featured", value)}
                                />
                            </div>
                        </SideCard>

                        {editing && (
                            <SideCard title="Informations" icon={Info}>
                                <InfoLine label="Identifiant" value={`#${evenement.id}`} />
                                <InfoLine label="Adresse publique" value={`/evenements/${evenement.slug}`} />
                                <InfoLine label="Photos" value={`${evenement.images?.length ?? 0}`} />
                            </SideCard>
                        )}

                        <SideCard title="Aperçu rapide">
                            <h3 className="text-lg font-bold text-slate-900">{data.title || "Titre de l'événement"}</h3>
                            {data.event_date && (
                                <p className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                                    <CalendarDays size={17} className="text-blue-500" />
                                    {displayDate(data.event_date)}
                                </p>
                            )}
                            {data.start_time && (
                                <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                                    <Clock size={17} className="text-blue-500" />
                                    {data.start_time}
                                    {data.end_time && ` à ${data.end_time}`}
                                </p>
                            )}
                            {data.location && (
                                <p className="mt-2 flex items-start gap-2 text-sm text-slate-600">
                                    <MapPin size={17} className="mt-0.5 shrink-0 text-blue-500" />
                                    {data.location}
                                </p>
                            )}
                        </SideCard>

                        <SubmitActions processing={processing} editing={editing} cancelHref="/admin/evenements" />
                    </div>
                </div>
            </form>
        </div>
    );
}
