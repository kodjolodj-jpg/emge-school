import {
    Check,
    ChevronDown,
    ChevronUp,
    Images,
    MessageSquareText,
    Trash2,
    Upload,
    X,
} from "lucide-react";

import { router } from "@inertiajs/react";
import { useEffect, useState } from "react";

import { Panel as Section } from "./FormKit";

/**
 * Galerie photo d'un événement (page de modification) :
 * ajout de photos, légendes, ordre d'affichage et suppression.
 * Chaque action est envoyée immédiatement, indépendamment du formulaire principal.
 */
export default function EvenementGallery({ evenement }) {
    /*
    |--------------------------------------------------------------------------
    | Galerie locale
    |--------------------------------------------------------------------------
    */

    const [
        galleryFiles,
        setGalleryFiles,
    ] = useState([]);


    const [
        galleryPreviews,
        setGalleryPreviews,
    ] = useState([]);


    const [
        uploadingGallery,
        setUploadingGallery,
    ] = useState(false);


    /*
    |--------------------------------------------------------------------------
    | Ordre local des images
    |--------------------------------------------------------------------------
    */

    const [
        galleryImages,
        setGalleryImages,
    ] = useState(
        evenement.images ?? []
    );


    /*
    |--------------------------------------------------------------------------
    | Légendes
    |--------------------------------------------------------------------------
    */

    const [
        captions,
        setCaptions,
    ] = useState(() => {
        const initialCaptions = {};

        evenement.images?.forEach(
            (image) => {
                initialCaptions[
                    image.id
                ] =
                    image.caption
                    ?? "";
            }
        );

        return initialCaptions;
    });

    useEffect(() => {
        setGalleryImages(
            evenement.images ?? []
        );

        const newCaptions = {};

        evenement.images?.forEach(
            (image) => {
                newCaptions[
                    image.id
                ] =
                    image.caption
                    ?? "";
            }
        );

        setCaptions(
            newCaptions
        );

    }, [
        evenement.images,
    ]);

    /*
    |--------------------------------------------------------------------------
    | Sélection galerie
    |--------------------------------------------------------------------------
    */

    const handleGalleryFiles = (
        e
    ) => {
        const files =
            Array.from(
                e.target.files ||
                []
            );


        if (
            files.length === 0
        ) {
            return;
        }


        galleryPreviews.forEach(
            (url) => {
                URL.revokeObjectURL(
                    url
                );
            }
        );


        setGalleryFiles(
            files
        );


        setGalleryPreviews(
            files.map(
                (file) =>
                    URL.createObjectURL(
                        file
                    )
            )
        );
    };


    const removeSelectedGalleryImage = (
        index
    ) => {
        URL.revokeObjectURL(
            galleryPreviews[
                index
            ]
        );


        setGalleryFiles(
            (current) =>
                current.filter(
                    (
                        _,
                        fileIndex
                    ) =>
                        fileIndex !==
                        index
                )
        );


        setGalleryPreviews(
            (current) =>
                current.filter(
                    (
                        _,
                        previewIndex
                    ) =>
                        previewIndex !==
                        index
                )
        );
    };


    const clearGallerySelection =
        () => {
            galleryPreviews.forEach(
                (url) =>
                    URL.revokeObjectURL(
                        url
                    )
            );

            setGalleryFiles([]);
            setGalleryPreviews([]);
        };


    /*
    |--------------------------------------------------------------------------
    | Upload galerie
    |--------------------------------------------------------------------------
    */

    const uploadGallery = () => {
        if (
            galleryFiles.length ===
            0
        ) {
            return;
        }


        const formData =
            new FormData();


        galleryFiles.forEach(
            (file) => {
                formData.append(
                    "images[]",
                    file
                );
            }
        );


        setUploadingGallery(
            true
        );


        router.post(
            `/admin/evenements/${evenement.id}/images`,
            formData,
            {
                forceFormData: true,
                preserveScroll: true,

                onSuccess: () => {
                    clearGallerySelection();
                },

                onFinish: () => {
                    setUploadingGallery(
                        false
                    );
                },
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Supprimer une image
    |--------------------------------------------------------------------------
    */

    const deleteGalleryImage = (
        imageId
    ) => {
        const confirmed =
            window.confirm(
                "Voulez-vous vraiment supprimer cette photo ?"
            );

        if (!confirmed) {
            return;
        }


        router.delete(
            `/admin/evenements/${evenement.id}/images/${imageId}`,
            {
                preserveScroll: true,
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Sauvegarder une légende
    |--------------------------------------------------------------------------
    */

    const saveCaption = (
        imageId
    ) => {
        router.patch(
            `/admin/evenements/${evenement.id}/images/${imageId}/caption`,
            {
                caption:
                    captions[
                        imageId
                    ] ?? "",
            },
            {
                preserveScroll: true,
            }
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Réordonnancement
    |--------------------------------------------------------------------------
    */

    const moveImage = (
        index,
        direction
    ) => {
        const newIndex =
            direction === "up"
                ? index - 1
                : index + 1;


        if (
            newIndex < 0 ||
            newIndex >=
                galleryImages.length
        ) {
            return;
        }


        const newImages = [
            ...galleryImages,
        ];


        [
            newImages[index],
            newImages[newIndex],
        ] = [
            newImages[newIndex],
            newImages[index],
        ];


        setGalleryImages(
            newImages
        );


        router.patch(
            `/admin/evenements/${evenement.id}/images/reorder`,
            {
                images:
                    newImages.map(
                        (
                            image,
                            imageIndex
                        ) => ({
                            id:
                                image.id,

                            sort_order:
                                imageIndex +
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
        <Section
            icon={Images}
            title="Galerie de l'événement"
            description="Gérez les photos, leurs légendes et leur ordre d'affichage sur le site."
        >

            {/* PHOTOS DÉJÀ ENREGISTRÉES */}

            {galleryImages.length >
                0 ? (

                <div className="space-y-4">

                    <div className="rounded-xl bg-purple-50 px-4 py-3 text-sm text-purple-700">

                        <strong>
                            Ordre d'affichage :
                        </strong>

                        {" "}
                        utilisez les flèches pour déplacer chaque photo.

                        La première photo sera également la première affichée dans la galerie publique.

                    </div>


                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        {galleryImages.map(
                            (
                                galleryImage,
                                index
                            ) => (

                                <div
                                    key={
                                        galleryImage.id
                                    }
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                                >

                                    {/* PHOTO */}

                                    <div className="group relative aspect-video overflow-hidden bg-slate-100">

                                        <img
                                            src={`/storage/${galleryImage.image}`}
                                            alt={
                                                captions[
                                                    galleryImage.id
                                                ] ||
                                                ""
                                            }
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />


                                        {/* POSITION */}

                                        <div className="absolute left-3 top-3 flex h-9 min-w-9 items-center justify-center rounded-lg bg-black/70 px-2 text-sm font-bold text-white shadow">
                                            #
                                            {
                                                index +
                                                1
                                            }
                                        </div>


                                        {/* SUPPRIMER */}

                                        <button
                                            type="button"
                                            aria-label="Supprimer cette photo"
                                            onClick={() =>
                                                deleteGalleryImage(
                                                    galleryImage.id
                                                )
                                            }
                                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-red-600 shadow-md transition-colors hover:bg-red-600 hover:text-white"
                                            title="Supprimer cette photo"
                                        >

                                            <Trash2
                                                size={17}
                                            />

                                        </button>

                                    </div>


                                    {/* CONTENU */}

                                    <div className="space-y-4 p-4">


                                        {/* RÉORDONNEMENT */}

                                        <div>

                                            <p className="mb-2 text-sm font-semibold text-slate-700">
                                                Position
                                            </p>


                                            <div className="flex gap-2">

                                                <button
                                                    type="button"
                                                    disabled={
                                                        index ===
                                                        0
                                                    }
                                                    onClick={() =>
                                                        moveImage(
                                                            index,
                                                            "up"
                                                        )
                                                    }
                                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                >

                                                    <ChevronUp
                                                        size={17}
                                                    />

                                                    Monter

                                                </button>


                                                <button
                                                    type="button"
                                                    disabled={
                                                        index ===
                                                        galleryImages.length -
                                                        1
                                                    }
                                                    onClick={() =>
                                                        moveImage(
                                                            index,
                                                            "down"
                                                        )
                                                    }
                                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                >

                                                    <ChevronDown
                                                        size={17}
                                                    />

                                                    Descendre

                                                </button>

                                            </div>

                                        </div>


                                        {/* LÉGENDE */}

                                        <div>

                                            <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">

                                                <MessageSquareText
                                                    size={16}
                                                    className="text-purple-600"
                                                />

                                                Légende

                                            </div>


                                            <textarea
                                                rows={2}
                                                value={
                                                    captions[
                                                        galleryImage.id
                                                    ] ??
                                                    ""
                                                }
                                                onChange={(
                                                    e
                                                ) =>
                                                    setCaptions(
                                                        (
                                                            current
                                                        ) => ({
                                                            ...current,

                                                            [galleryImage.id]:
                                                                e
                                                                    .target
                                                                    .value,
                                                        })
                                                    )
                                                }
                                                placeholder="Ex. Les élèves pendant l'atelier scientifique"
                                                className="w-full resize-none rounded-xl border-2 border-slate-200 px-3 py-2.5 text-sm outline-none transition-colors focus:border-purple-500"
                                            />


                                            <button
                                                type="button"
                                                onClick={() =>
                                                    saveCaption(
                                                        galleryImage.id
                                                    )
                                                }
                                                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-700 transition-colors hover:bg-purple-100"
                                            >

                                                <Check
                                                    size={16}
                                                />

                                                Enregistrer la légende

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                </div>

            ) : (

                <div className="rounded-xl bg-slate-50 p-8 text-center">

                    <Images
                        size={38}
                        className="mx-auto mb-3 text-slate-300"
                    />

                    <p className="font-semibold text-slate-700">
                        Aucune photo dans la galerie
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                        Ajoutez les premières photos ci-dessous.
                    </p>

                </div>

            )}


            {/* =================================================
                AJOUT DE PHOTOS
                ================================================= */}

            <div className="border-t border-slate-200 pt-6">

                <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-7 text-center transition-all hover:border-purple-400 hover:bg-purple-50/30">

                    <Upload
                        size={35}
                        className="mx-auto mb-3 text-slate-400"
                    />

                    <p className="font-semibold text-slate-700">
                        Sélectionner des photos
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                        Vous pouvez sélectionner plusieurs images à la fois.
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                        JPG, PNG ou WEBP — 5 Mo maximum par photo
                    </p>


                    <input
                        type="file"
                        multiple
                        accept="image/jpeg,image/png,image/webp"
                        onChange={
                            handleGalleryFiles
                        }
                        className="hidden"
                    />

                </label>

            </div>


            {/* =================================================
                APERÇU PHOTOS SÉLECTIONNÉES
                ================================================= */}

            {galleryPreviews.length >
                0 && (

                <div>

                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

                        <p className="font-semibold text-slate-800">

                            {
                                galleryPreviews.length
                            }

                            {" "}

                            photo

                            {galleryPreviews.length >
                            1
                                ? "s"
                                : ""}

                            {" "}

                            sélectionnée

                            {galleryPreviews.length >
                            1
                                ? "s"
                                : ""}

                        </p>


                        <button
                            type="button"
                            onClick={
                                clearGallerySelection
                            }
                            className="text-sm font-semibold text-red-600 hover:text-red-700"
                        >
                            Tout retirer
                        </button>

                    </div>


                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

                        {galleryPreviews.map(
                            (
                                image,
                                index
                            ) => (

                                <div
                                    key={
                                        image
                                    }
                                    className="relative aspect-square overflow-hidden rounded-xl bg-slate-100"
                                >

                                    <img
                                        src={
                                            image
                                        }
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />


                                    <button
                                        type="button"
                                        aria-label="Retirer cette photo"
                                        onClick={() =>
                                            removeSelectedGalleryImage(
                                                index
                                            )
                                        }
                                        className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-700 shadow transition-colors hover:bg-red-600 hover:text-white"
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
                        onClick={
                            uploadGallery
                        }
                        disabled={
                            uploadingGallery
                        }
                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <Upload
                            size={18}
                        />

                        {uploadingGallery
                            ? "Ajout en cours..."
                            : `Ajouter ${
                                galleryFiles.length
                            } photo${
                                galleryFiles.length >
                                1
                                    ? "s"
                                    : ""
                            }`}

                    </button>

                </div>
            )}

        </Section>
    );
}
