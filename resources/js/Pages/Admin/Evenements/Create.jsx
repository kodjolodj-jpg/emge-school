import {
    ArrowLeft,
    CalendarDays,
    Clock,
    Image,
    MapPin,
    Save,
    Star,
    Eye,
    Sparkles,
} from "lucide-react";

import { Link, useForm } from "@inertiajs/react";
import { useState } from "react";

export default function Create() {
    const [preview, setPreview] = useState(null);

    const {
        data,
        setData,
        post,
        processing,
        errors,
        progress,
    } = useForm({
        title: "",
        category: "Événement scolaire",
        excerpt: "",
        description: "",
        event_date: "",
        start_time: "",
        end_time: "",
        location: "",
        image: null,
        is_published: false,
        is_featured: false,
    });

    const handleImage = (e) => {
        const file = e.target.files?.[0];

        if (!file) {
            return;
        }

        setData("image", file);

        if (preview) {
            URL.revokeObjectURL(preview);
        }

        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/evenements", {
            forceFormData: true,
        });
    };

    return (
        <div>
            {/* ================= HEADER ================= */}
            <div className="mb-8 flex items-start gap-4">

                <Link
                    href="/admin/evenements"
                    aria-label="Retour à la liste des événements"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50"
                >
                    <ArrowLeft size={20} />
                </Link>

                <div>
                    <p className="mb-1 text-sm font-semibold text-blue-600">
                        Événements
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Nouvel événement
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Ajoutez une activité, une cérémonie ou un événement
                        organisé par l'établissement.
                    </p>
                </div>

            </div>


            {/* ================= FORMULAIRE ================= */}
            <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                    {/* ================= COLONNE PRINCIPALE ================= */}
                    <div className="space-y-6 xl:col-span-2">

                        {/* INFORMATIONS GÉNÉRALES */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-6 flex items-center gap-3">

                                <div className="rounded-xl bg-blue-50 p-2.5">
                                    <Sparkles
                                        className="text-blue-600"
                                        size={22}
                                    />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Informations générales
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Présentez l'événement et son objectif.
                                    </p>
                                </div>

                            </div>


                            <div className="space-y-6">

                                {/* TITRE */}
                                <Field
                                    label="Titre de l'événement *"
                                    error={errors.title}
                                >
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData("title", e.target.value)
                                        }
                                        required
                                        placeholder="Ex : Journée culturelle 2026"
                                        className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    />
                                </Field>


                                {/* CATÉGORIE */}
                                <Field
                                    label="Type d'événement *"
                                    error={errors.category}
                                >
                                    <select
                                        value={data.category}
                                        onChange={(e) =>
                                            setData("category", e.target.value)
                                        }
                                        required
                                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    >
                                        <option value="Événement scolaire">
                                            Événement scolaire
                                        </option>

                                        <option value="Activité culturelle">
                                            Activité culturelle
                                        </option>

                                        <option value="Activité sportive">
                                            Activité sportive
                                        </option>

                                        <option value="Sortie pédagogique">
                                            Sortie pédagogique
                                        </option>

                                        <option value="Cérémonie">
                                            Cérémonie
                                        </option>

                                        <option value="Réunion">
                                            Réunion
                                        </option>

                                        <option value="Concours">
                                            Concours
                                        </option>

                                        <option value="Autre">
                                            Autre
                                        </option>
                                    </select>
                                </Field>


                                {/* RÉSUMÉ */}
                                <Field
                                    label="Résumé"
                                    error={errors.excerpt}
                                >
                                    <textarea
                                        rows={3}
                                        value={data.excerpt}
                                        onChange={(e) =>
                                            setData("excerpt", e.target.value)
                                        }
                                        placeholder="Courte présentation qui pourra apparaître dans les cartes et aperçus..."
                                        className="w-full resize-none rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    />
                                </Field>


                                {/* DESCRIPTION */}
                                <Field
                                    label="Description complète *"
                                    error={errors.description}
                                >
                                    <textarea
                                        rows={10}
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                "description",
                                                e.target.value
                                            )
                                        }
                                        required
                                        placeholder="Décrivez l'événement, son déroulement, ses objectifs et les informations utiles..."
                                        className="w-full resize-y rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    />
                                </Field>

                            </div>

                        </div>


                        {/* DATE / HEURE / LIEU */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-6 flex items-center gap-3">

                                <CalendarDays
                                    className="text-blue-600"
                                    size={23}
                                />

                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Date, horaires et lieu
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Indiquez quand et où se déroule l'activité.
                                    </p>
                                </div>

                            </div>


                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                                {/* DATE */}
                                <Field
                                    label="Date de l'événement *"
                                    error={errors.event_date}
                                >
                                    <div className="relative">

                                        <CalendarDays
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            size={19}
                                        />

                                        <input
                                            type="date"
                                            value={data.event_date}
                                            onChange={(e) =>
                                                setData(
                                                    "event_date",
                                                    e.target.value
                                                )
                                            }
                                            required
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>
                                </Field>


                                {/* LIEU */}
                                <Field
                                    label="Lieu"
                                    error={errors.location}
                                >
                                    <div className="relative">

                                        <MapPin
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            size={19}
                                        />

                                        <input
                                            type="text"
                                            value={data.location}
                                            onChange={(e) =>
                                                setData(
                                                    "location",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Ex : Cour principale de l'école"
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>
                                </Field>


                                {/* HEURE DÉBUT */}
                                <Field
                                    label="Heure de début"
                                    error={errors.start_time}
                                >
                                    <div className="relative">

                                        <Clock
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            size={19}
                                        />

                                        <input
                                            type="time"
                                            value={data.start_time}
                                            onChange={(e) =>
                                                setData(
                                                    "start_time",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>
                                </Field>


                                {/* HEURE FIN */}
                                <Field
                                    label="Heure de fin"
                                    error={errors.end_time}
                                >
                                    <div className="relative">

                                        <Clock
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                            size={19}
                                        />

                                        <input
                                            type="time"
                                            value={data.end_time}
                                            onChange={(e) =>
                                                setData(
                                                    "end_time",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>
                                </Field>

                            </div>

                        </div>


                        {/* AFFICHE */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center gap-3">

                                <Image
                                    className="text-blue-600"
                                    size={23}
                                />

                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">
                                        Affiche ou image principale
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Facultatif — utilisez une affiche pour
                                        un événement à venir ou une photo
                                        représentative pour un événement passé.
                                    </p>
                                </div>

                            </div>


                            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-5 transition-all hover:border-blue-400 hover:bg-blue-50/30">

                                {preview ? (
                                    <div>

                                        <img
                                            src={preview}
                                            alt="Aperçu de l'affiche"
                                            className="h-80 w-full rounded-xl object-contain bg-slate-100"
                                        />

                                        <p className="mt-4 text-center text-sm font-medium text-slate-600">
                                            Cliquez pour remplacer l'image
                                        </p>

                                    </div>
                                ) : (
                                    <div className="py-14 text-center">

                                        <Image
                                            className="mx-auto mb-4 text-slate-400"
                                            size={40}
                                        />

                                        <p className="font-semibold text-slate-700">
                                            Ajouter une affiche ou une image
                                        </p>

                                        <p className="mt-2 text-sm text-slate-500">
                                            JPG, PNG ou WEBP — 5 Mo maximum
                                        </p>

                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImage}
                                    className="hidden"
                                />

                            </label>


                            {errors.image && (
                                <p className="mt-2 text-sm text-red-600">
                                    {errors.image}
                                </p>
                            )}


                            {progress && (
                                <div className="mt-4">

                                    <div className="mb-1 flex justify-between text-xs text-slate-500">

                                        <span>
                                            Téléversement
                                        </span>

                                        <span>
                                            {progress.percentage}%
                                        </span>

                                    </div>

                                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">

                                        <div
                                            className="h-full bg-blue-600 transition-all"
                                            style={{
                                                width: `${progress.percentage}%`,
                                            }}
                                        />

                                    </div>

                                </div>
                            )}

                        </div>

                    </div>


                    {/* ================= COLONNE DROITE ================= */}
                    <div className="space-y-6">

                        {/* PUBLICATION */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-slate-900">
                                Publication
                            </h2>


                            <div className="space-y-4">

                                <ToggleField
                                    icon={Eye}
                                    title="Publier l'événement"
                                    description="L'événement pourra être affiché sur le site public."
                                    checked={data.is_published}
                                    onChange={(value) =>
                                        setData(
                                            "is_published",
                                            value
                                        )
                                    }
                                />


                                <ToggleField
                                    icon={Star}
                                    title="Mettre en avant"
                                    description="L'événement pourra être mis en avant sur le site."
                                    checked={data.is_featured}
                                    onChange={(value) =>
                                        setData(
                                            "is_featured",
                                            value
                                        )
                                    }
                                />

                            </div>

                        </div>


                        {/* APERÇU RAPIDE */}
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-slate-900">
                                Aperçu rapide
                            </h2>


                            <div className="overflow-hidden rounded-xl border border-slate-200">

                                <div className="flex h-40 items-center justify-center overflow-hidden bg-slate-100">

                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <CalendarDays
                                            className="text-slate-300"
                                            size={38}
                                        />
                                    )}

                                </div>


                                <div className="p-4">

                                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                                        {data.category ||
                                            "Événement"}
                                    </p>

                                    <h3 className="mt-2 font-bold text-slate-900">
                                        {data.title ||
                                            "Titre de l'événement"}
                                    </h3>


                                    {data.event_date && (
                                        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">

                                            <CalendarDays size={14} />

                                            {new Date(
                                                `${data.event_date}T00:00:00`
                                            ).toLocaleDateString(
                                                "fr-FR",
                                                {
                                                    day: "numeric",
                                                    month: "long",
                                                    year: "numeric",
                                                }
                                            )}

                                        </div>
                                    )}


                                    {data.location && (
                                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">

                                            <MapPin size={14} />

                                            {data.location}

                                        </div>
                                    )}

                                </div>

                            </div>

                        </div>


                        {/* BOUTON */}
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <Save size={19} />

                            {processing
                                ? "Enregistrement..."
                                : "Créer l'événement"}
                        </button>


                        <Link
                            href="/admin/evenements"
                            className="block w-full rounded-xl border-2 border-slate-200 bg-white px-5 py-3 text-center font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Annuler
                        </Link>

                    </div>

                </div>

            </form>

        </div>
    );
}


function Field({
    label,
    error,
    children,
}) {
    return (
        <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </label>

            {children}

            {error && (
                <p className="mt-2 text-sm text-red-600">
                    {error}
                </p>
            )}

        </div>
    );
}


function ToggleField({
    icon: Icon,
    title,
    description,
    checked,
    onChange,
}) {
    return (
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:bg-slate-50">

            <input
                type="checkbox"
                checked={checked}
                onChange={(e) =>
                    onChange(e.target.checked)
                }
                className="mt-1 h-4 w-4 accent-blue-600"
            />

            <div className="flex gap-3">

                <Icon
                    className="mt-0.5 shrink-0 text-blue-600"
                    size={19}
                />

                <div>

                    <p className="font-semibold text-slate-900">
                        {title}
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {description}
                    </p>

                </div>

            </div>

        </label>
    );
}