import { useEffect, useState } from "react";
import { CalendarClock, CalendarDays, Clock, Eye, Image, Info, MapPin, Sparkles } from "lucide-react";
import { useForm } from "@inertiajs/react";

import EventCard from "../EventCard";

import EvenementGallery from "./EvenementGallery";
import VideoManager from "./VideoManager";
import EnglishVersion, { initialTranslations } from "./EnglishVersion";

const ENGLISH_FIELDS = [
    { name: "title", label: "Titre" },
    { name: "excerpt", label: "Résumé", textarea: true, rows: 3 },
    { name: "description", label: "Description", textarea: true, rows: 8 },
    { name: "location", label: "Lieu" },
];
import {
    AdminFormLayout,
    ImagePicker,
    InfoLine,
    Panel,
    PublicationCard,
    SelectField,
    SideCard,
    TextField,
    ToggleField,
    submitWithFiles,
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

/* Date et heure actuelles au format du champ datetime-local, pour bloquer les dates passées */
const nowInput = () => {
    const date = new Date();
    date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
    return date.toISOString().slice(0, 16);
};

/**
 * Formulaire d'événement, commun à la création et à la modification.
 * En modification, la galerie photo s'affiche sous l'image principale.
 */
export default function EvenementForm({ evenement = null, maxVideoMb = 0 }) {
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
        translations: initialTranslations(evenement, ENGLISH_FIELDS),
        image: null,
        is_published: Boolean(evenement?.is_published),
        is_featured: Boolean(evenement?.is_featured),
        schedule: Boolean(evenement?.scheduled_at),
        published_at: evenement?.scheduled_at ?? "",
    });

    const { data } = form;

    // Aperçu de la nouvelle image avant l'envoi
    const [imageUrl, setImageUrl] = useState(null);
    useEffect(() => {
        if (!data.image) {
            setImageUrl(null);
            return;
        }
        const url = URL.createObjectURL(data.image);
        setImageUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [data.image]);

    return (
        <AdminFormLayout
            header={{
                backLabel: "Retour à la liste des événements",
                section: "Événements",
                title: editing ? "Modifier l'événement" : "Nouvel événement",
                description: editing
                    ? "Modifiez les informations, gérez les photos, leurs légendes et leur ordre d'affichage."
                    : "Ajoutez une activité, une cérémonie ou un événement organisé par l'établissement.",
            }}
            onSubmit={submitWithFiles(form, "/admin/evenements", evenement?.id)}
            processing={form.processing}
            editing={editing}
            cancelHref="/admin/evenements"
            main={
                <>
                    <Panel icon={Sparkles} title="Informations générales" description="Présentation de l'événement.">
                        <TextField form={form} name="title" label="Titre de l'événement *" required />
                        <SelectField form={form} name="category" label="Type d'événement *" options={CATEGORIES} />
                        <TextField form={form} name="excerpt" label="Résumé" textarea rows={3} placeholder="Un court résumé de l'événement..." />
                        <TextField form={form} name="description" label="Description complète *" textarea rows={10} required placeholder="Décrivez l'événement..." />
                    </Panel>

                    <Panel icon={CalendarDays} title="Date, horaires et lieu" description="Informations pratiques concernant l'événement.">
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            <TextField form={form} name="event_date" label="Date *" type="date" required />
                            <TextField form={form} name="location" label="Lieu" icon={MapPin} placeholder="Ex. Cour principale" />
                            <TextField form={form} name="start_time" label="Heure de début" type="time" icon={Clock} />
                            <TextField form={form} name="end_time" label="Heure de fin" type="time" icon={Clock} />
                        </div>
                    </Panel>

                    <EnglishVersion form={form} fields={ENGLISH_FIELDS} />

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
                            onSelect={(file) => form.setData("image", file)}
                            error={form.errors.image}
                            progress={form.progress}
                        />
                    </Panel>

                    {editing && <EvenementGallery evenement={evenement} />}
                    {editing && <VideoManager videos={evenement.videos ?? []} evenementId={evenement.id} maxMb={maxVideoMb} />}
                </>
            }
            side={
                <>
                    <PublicationCard
                        form={form}
                        publishTitle="Publier l'événement"
                        publishText={
                            editing
                                ? "L'événement sera visible publiquement."
                                : "L'événement pourra être affiché sur le site public."
                        }
                        featuredText="L'événement pourra être mis en avant sur le site."
                    >
                        {data.is_published && (
                            <div className="space-y-3">
                                <ToggleField
                                    icon={CalendarClock}
                                    title="Programmer la publication"
                                    description="L'événement n'apparaîtra sur le site qu'à partir de la date et de l'heure choisies."
                                    checked={data.schedule}
                                    onChange={(value) =>
                                        form.setData((current) => ({
                                            ...current,
                                            schedule: value,
                                            published_at: value ? current.published_at : "",
                                        }))
                                    }
                                />
                                {data.schedule && (
                                    <TextField
                                        form={form}
                                        name="published_at"
                                        label="Date et heure de publication *"
                                        type="datetime-local"
                                        min={nowInput()}
                                        required
                                    />
                                )}
                            </div>
                        )}
                    </PublicationCard>

                    {editing && (
                        <SideCard title="Informations" icon={Info}>
                            <InfoLine label="Identifiant" value={`#${evenement.id}`} />
                            <InfoLine label="Adresse publique" value={`/evenements/${evenement.slug}`} />
                            <InfoLine label="Photos" value={`${evenement.images?.length ?? 0}`} />
                        </SideCard>
                    )}

                    <SideCard title="Aperçu sur le site" icon={Eye}>
                        <p className="-mt-2 text-sm text-slate-500">La carte telle que les familles la verront.</p>
                        <div className="pointer-events-none">
                            <EventCard
                                preview
                                event={{
                                    title: data.title,
                                    category: data.category,
                                    excerpt: data.excerpt,
                                    event_date: data.event_date,
                                    start_time: data.start_time,
                                    end_time: data.end_time,
                                    location: data.location,
                                    image: imageUrl ?? evenement?.image ?? null,
                                }}
                            />
                        </div>
                    </SideCard>
                </>
            }
        />
    );
}
