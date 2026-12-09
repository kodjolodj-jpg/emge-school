import VideoManager from "../../../Components/admin/VideoManager";
import {
    Images,
    Upload,
    Trash2,
    Save,
    ChevronUp,
    ChevronDown,
    Eye,
    EyeOff,
    Image as ImageIcon,
    X,
} from "lucide-react";

import { router } from "@inertiajs/react";
import { useEffect, useState } from "react";

const VIDEO_CATEGORIES = ["Activités", "Vie scolaire", "Établissement", "Salles de classe", "Installations", "Autre"];

export default function Index({
    medias = [],
    videos = [],
    maxVideoMb = 0,
}) {
    const [gallery, setGallery] = useState(medias);

    const [files, setFiles] = useState([]);
    const [previews, setPreviews] = useState([]);

    const [category, setCategory] = useState("Vie scolaire");
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        return () => {
            previews.forEach((url) => {
                URL.revokeObjectURL(url);
            });
        };
    }, [previews]);

    const handleFiles = (event) => {
        const selected = Array.from(
            event.target.files || []
        );

        previews.forEach((url) =>
            URL.revokeObjectURL(url)
        );

        setFiles(selected);

        setPreviews(
            selected.map((file) =>
                URL.createObjectURL(file)
            )
        );
    };

    const removePreview = (index) => {
        URL.revokeObjectURL(
            previews[index]
        );

        setFiles((current) =>
            current.filter(
                (_, fileIndex) =>
                    fileIndex !== index
            )
        );

        setPreviews((current) =>
            current.filter(
                (_, previewIndex) =>
                    previewIndex !== index
            )
        );
    };

    const clearSelection = () => {
        previews.forEach((url) =>
            URL.revokeObjectURL(url)
        );

        setFiles([]);
        setPreviews([]);
    };

    const upload = () => {
        if (files.length === 0) {
            return;
        }

        const formData = new FormData();

        files.forEach((file) => {
            formData.append(
                "images[]",
                file
            );
        });

        formData.append(
            "category",
            category
        );

        setUploading(true);

        router.post(
            "/admin/galerie",
            formData,
            {
                forceFormData: true,
                preserveScroll: true,

                onSuccess: () => {
                    clearSelection();
                },

                onFinish: () => {
                    setUploading(false);
                },
            }
        );
    };

    const updateField = (
        id,
        field,
        value
    ) => {
        setGallery((current) =>
            current.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        [field]: value,
                    }
                    : item
            )
        );
    };

    const saveMedia = (media) => {
        router.patch(
            `/admin/galerie/${media.id}`,
            {
                title:
                    media.title ?? "",

                caption:
                    media.caption ?? "",

                category:
                    media.category,

                is_published:
                    Boolean(
                        media.is_published
                    ),
            },
            {
                preserveScroll: true,
            }
        );
    };

    const removeMedia = (id) => {
        const confirmed =
            window.confirm(
                "Voulez-vous vraiment supprimer définitivement cette photo ?"
            );

        if (!confirmed) {
            return;
        }

        router.delete(
            `/admin/galerie/${id}`,
            {
                preserveScroll: true,
            }
        );
    };

    const moveMedia = (
        index,
        direction
    ) => {
        const target =
            direction === "up"
                ? index - 1
                : index + 1;

        if (
            target < 0 ||
            target >= gallery.length
        ) {
            return;
        }

        const reordered = [
            ...gallery,
        ];

        [
            reordered[index],
            reordered[target],
        ] = [
                reordered[target],
                reordered[index],
            ];

        setGallery(reordered);

        router.patch(
            "/admin/galerie/reorder",
            {
                medias:
                    reordered.map(
                        (
                            media,
                            mediaIndex
                        ) => ({
                            id: media.id,
                            sort_order:
                                mediaIndex +
                                1,
                        })
                    ),
            },
            {
                preserveScroll: true,
            }
        );
    };

    return (
        <div className="space-y-8">

            {/* HEADER */}

            <div>
                <p className="text-sm font-semibold text-blue-600">
                    Médias
                </p>

                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                    Galerie générale
                </h1>

                <p className="mt-2 max-w-2xl text-slate-500">
                    Gérez ici les photos générales
                    de l'établissement : bâtiments,
                    salles de classe, installations
                    et vie quotidienne.
                </p>
            </div>


            {/* AJOUT DE PHOTOS */}

            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-6 flex items-center gap-3">

                    <div className="rounded-xl bg-blue-50 p-3">

                        <Upload
                            size={21}
                            className="text-blue-600"
                        />

                    </div>

                    <div>

                        <h2 className="font-bold text-slate-900">
                            Ajouter des photos
                        </h2>

                        <p className="text-sm text-slate-500">
                            Vous pouvez sélectionner plusieurs photos à la fois.
                        </p>

                    </div>

                </div>


                {/* CATÉGORIE */}

                <label className="mb-5 block max-w-sm">

                    <span className="mb-2 block text-sm font-semibold text-slate-700">
                        Catégorie
                    </span>

                    <select
                        value={category}
                        onChange={(event) =>
                            setCategory(
                                event.target.value
                            )
                        }
                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    >

                        <option value="Vie scolaire">
                            Vie scolaire
                        </option>

                        <option value="Établissement">
                            Établissement
                        </option>

                        <option value="Salles de classe">
                            Salles de classe
                        </option>

                        <option value="Installations">
                            Installations
                        </option>

                        <option value="Activités">
                            Activités
                        </option>

                        <option value="Autre">
                            Autre
                        </option>

                    </select>

                </label>


                {/* ZONE UPLOAD */}

                <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 px-6 py-12 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/30">

                    <Upload
                        size={38}
                        className="mx-auto text-slate-400"
                    />

                    <p className="mt-3 font-semibold text-slate-700">
                        Sélectionner des photos
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        JPG, PNG ou WEBP —
                        5 Mo maximum par photo
                    </p>

                    <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleFiles}
                        className="hidden"
                    />

                </label>


                {/* APERÇUS */}

                {previews.length > 0 && (

                    <div className="mt-6">

                        <div className="mb-4 flex items-center justify-between gap-4">

                            <p className="font-semibold text-slate-800">
                                {previews.length} photo
                                {previews.length !==
                                    1
                                    ? "s"
                                    : ""}{" "}
                                sélectionnée
                                {previews.length !==
                                    1
                                    ? "s"
                                    : ""}
                            </p>


                            <button
                                type="button"
                                onClick={
                                    clearSelection
                                }
                                className="text-sm font-semibold text-red-600 hover:text-red-700"
                            >
                                Tout retirer
                            </button>

                        </div>


                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">

                            {previews.map(
                                (
                                    preview,
                                    index
                                ) => (

                                    <div
                                        key={
                                            preview
                                        }
                                        className="relative aspect-square overflow-hidden rounded-xl bg-slate-100"
                                    >

                                        <img
                                            src={
                                                preview
                                            }
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />


                                        <button
                                            type="button"
                                            aria-label="Retirer cette photo"
                                            onClick={() =>
                                                removePreview(
                                                    index
                                                )
                                            }
                                            className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow hover:bg-red-600 hover:text-white"
                                        >

                                            <X
                                                size={16}
                                            />

                                        </button>

                                    </div>

                                )
                            )}

                        </div>


                        <button
                            type="button"
                            onClick={upload}
                            disabled={
                                uploading
                            }
                            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            <Upload
                                size={18}
                            />

                            {uploading
                                ? "Ajout en cours..."
                                : "Ajouter à la galerie"}

                        </button>

                    </div>

                )}

            </section>


            {/* VIDÉOS */}

            <VideoManager videos={videos} categories={VIDEO_CATEGORIES} maxMb={maxVideoMb} />


            {/* GALERIE EXISTANTE */}

            <section>

                <div className="mb-5 flex items-center gap-3">

                    <Images
                        size={22}
                        className="text-blue-600"
                    />

                    <div>

                        <h2 className="text-xl font-bold text-slate-900">
                            Photos générales
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {gallery.length} photo
                            {gallery.length !== 1
                                ? "s"
                                : ""}
                        </p>

                    </div>

                </div>


                {gallery.length === 0 ? (

                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

                        <ImageIcon
                            size={40}
                            className="mx-auto text-slate-300"
                        />

                        <h3 className="mt-4 font-bold text-slate-800">
                            Aucune photo générale
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Ajoutez les premières photos de l'établissement ci-dessus.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {gallery.map(
                            (
                                media,
                                index
                            ) => (

                                <div
                                    key={
                                        media.id
                                    }
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                                >

                                    {/* IMAGE */}

                                    <div className="relative aspect-video overflow-hidden bg-slate-100">

                                        <img
                                            src={`/storage/${media.image}`}
                                            alt={
                                                media.title ||
                                                media.caption ||
                                                ""
                                            }
                                            className="h-full w-full object-cover"
                                        />


                                        <span className="absolute left-3 top-3 rounded-lg bg-black/70 px-3 py-1.5 text-sm font-bold text-white">
                                            #{index + 1}
                                        </span>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeMedia(
                                                    media.id
                                                )
                                            }
                                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red-600 shadow transition-colors hover:bg-red-600 hover:text-white"
                                            title="Supprimer"
                                        >

                                            <Trash2
                                                size={17}
                                            />

                                        </button>

                                    </div>


                                    {/* CONTENU */}

                                    <div className="space-y-4 p-5">

                                        {/* ORDRE */}

                                        <div className="flex gap-2">

                                            <button
                                                type="button"
                                                disabled={
                                                    index ===
                                                    0
                                                }
                                                onClick={() =>
                                                    moveMedia(
                                                        index,
                                                        "up"
                                                    )
                                                }
                                                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                            >

                                                <ChevronUp
                                                    size={16}
                                                />

                                                Monter

                                            </button>


                                            <button
                                                type="button"
                                                disabled={
                                                    index ===
                                                    gallery.length -
                                                    1
                                                }
                                                onClick={() =>
                                                    moveMedia(
                                                        index,
                                                        "down"
                                                    )
                                                }
                                                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                            >

                                                <ChevronDown
                                                    size={16}
                                                />

                                                Descendre

                                            </button>

                                        </div>


                                        {/* TITRE */}

                                        <label className="block">

                                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                                Titre
                                            </span>

                                            <input
                                                type="text"
                                                value={
                                                    media.title ??
                                                    ""
                                                }
                                                onChange={(
                                                    event
                                                ) =>
                                                    updateField(
                                                        media.id,
                                                        "title",
                                                        event
                                                            .target
                                                            .value
                                                    )
                                                }
                                                placeholder="Ex. Salle informatique"
                                                className="w-full rounded-xl border-2 border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                                            />

                                        </label>


                                        {/* CATÉGORIE */}

                                        <label className="block">

                                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                                Catégorie
                                            </span>

                                            <select
                                                value={
                                                    media.category
                                                }
                                                onChange={(
                                                    event
                                                ) =>
                                                    updateField(
                                                        media.id,
                                                        "category",
                                                        event
                                                            .target
                                                            .value
                                                    )
                                                }
                                                className="w-full rounded-xl border-2 border-slate-200 bg-white px-3 py-2.5 outline-none focus:border-blue-500"
                                            >

                                                <option value="Vie scolaire">
                                                    Vie scolaire
                                                </option>

                                                <option value="Établissement">
                                                    Établissement
                                                </option>

                                                <option value="Salles de classe">
                                                    Salles de classe
                                                </option>

                                                <option value="Installations">
                                                    Installations
                                                </option>

                                                <option value="Activités">
                                                    Activités
                                                </option>

                                                <option value="Autre">
                                                    Autre
                                                </option>

                                            </select>

                                        </label>


                                        {/* LÉGENDE */}

                                        <label className="block">

                                            <span className="mb-2 block text-sm font-semibold text-slate-700">
                                                Légende
                                            </span>

                                            <textarea
                                                rows={3}
                                                value={
                                                    media.caption ??
                                                    ""
                                                }
                                                onChange={(
                                                    event
                                                ) =>
                                                    updateField(
                                                        media.id,
                                                        "caption",
                                                        event
                                                            .target
                                                            .value
                                                    )
                                                }
                                                placeholder="Une courte description de cette photo..."
                                                className="w-full resize-none rounded-xl border-2 border-slate-200 px-3 py-2.5 outline-none focus:border-blue-500"
                                            />

                                        </label>


                                        {/* VISIBILITÉ */}

                                        <label className="flex cursor-pointer items-center justify-between rounded-xl bg-slate-50 px-4 py-3">

                                            <div className="flex items-center gap-2">

                                                {media.is_published ? (
                                                    <Eye
                                                        size={17}
                                                        className="text-green-600"
                                                    />
                                                ) : (
                                                    <EyeOff
                                                        size={17}
                                                        className="text-slate-400"
                                                    />
                                                )}

                                                <span className="text-sm font-semibold text-slate-700">
                                                    Visible sur le site
                                                </span>

                                            </div>


                                            <input
                                                type="checkbox"
                                                checked={Boolean(
                                                    media.is_published
                                                )}
                                                onChange={(
                                                    event
                                                ) =>
                                                    updateField(
                                                        media.id,
                                                        "is_published",
                                                        event
                                                            .target
                                                            .checked
                                                    )
                                                }
                                                className="h-4 w-4 accent-blue-600"
                                            />

                                        </label>


                                        {/* ENREGISTRER */}

                                        <button
                                            type="button"
                                            onClick={() =>
                                                saveMedia(
                                                    media
                                                )
                                            }
                                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
                                        >

                                            <Save
                                                size={17}
                                            />

                                            Enregistrer

                                        </button>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                )}

            </section>

        </div>
    );
}