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
    Info,
    Images,
    Upload,
    Trash2,
    X,
    MessageSquareText,
    Check,
    ChevronUp,
    ChevronDown,
} from "lucide-react";

import {
    Link,
    router,
    useForm,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";


export default function Edit({
    evenement,
}) {
    /*
    |--------------------------------------------------------------------------
    | Image principale
    |--------------------------------------------------------------------------
    */

    const currentImage =
        evenement.image
            ? `/storage/${evenement.image}`
            : null;


    const [
        preview,
        setPreview,
    ] = useState(
        currentImage
    );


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


    /*
    |--------------------------------------------------------------------------
    | Formulaire principal
    |--------------------------------------------------------------------------
    */

    const {
        data,
        setData,
        post,
        processing,
        errors,
        progress,
    } = useForm({
        _method: "PUT",

        title:
            evenement.title ?? "",

        category:
            evenement.category ??
            "Événement scolaire",

        excerpt:
            evenement.excerpt ?? "",

        description:
            evenement.description ?? "",

        event_date:
            formatDateForInput(
                evenement.event_date
            ),

        start_time:
            formatTimeForInput(
                evenement.start_time
            ),

        end_time:
            formatTimeForInput(
                evenement.end_time
            ),

        location:
            evenement.location ?? "",

        image: null,

        is_published:
            Boolean(
                evenement.is_published
            ),

        is_featured:
            Boolean(
                evenement.is_featured
            ),
    });


    /*
    |--------------------------------------------------------------------------
    | Synchronisation quand Inertia recharge les données
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        setPreview(
            evenement.image
                ? `/storage/${evenement.image}`
                : null
        );
    }, [
        evenement.id,
        evenement.image,
    ]);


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
    | Sélection image principale
    |--------------------------------------------------------------------------
    */

    const handleImage = (
        e
    ) => {
        const file =
            e.target.files?.[0];

        if (!file) {
            return;
        }


        if (
            preview &&
            preview.startsWith(
                "blob:"
            )
        ) {
            URL.revokeObjectURL(
                preview
            );
        }


        setData(
            "image",
            file
        );


        setPreview(
            URL.createObjectURL(
                file
            )
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Enregistrer l'événement
    |--------------------------------------------------------------------------
    */

    const handleSubmit = (
        e
    ) => {
        e.preventDefault();

        post(
            `/admin/evenements/${evenement.id}`,
            {
                forceFormData: true,
                preserveScroll: true,
            }
        );
    };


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
        <div>

            {/* =====================================================
                HEADER
                ===================================================== */}

            <div className="mb-8 flex items-start gap-4">

                <Link
                    href="/admin/evenements"
                    aria-label="Retour à la liste des événements"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                >
                    <ArrowLeft
                        size={20}
                    />
                </Link>


                <div>

                    <p className="mb-1 text-sm font-semibold text-blue-600">
                        Événements
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Modifier l'événement
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Modifiez les informations,
                        gérez les photos, leurs
                        légendes et leur ordre
                        d'affichage.
                    </p>

                </div>

            </div>


            {/* =====================================================
                FORMULAIRE PRINCIPAL
                ===================================================== */}

            <form
                onSubmit={
                    handleSubmit
                }
            >

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">


                    {/* =================================================
                        COLONNE PRINCIPALE
                        ================================================= */}

                    <div className="space-y-6 xl:col-span-2">


                        {/* INFORMATIONS */}

                        <Section
                            icon={
                                Sparkles
                            }
                            title="Informations générales"
                            description="Présentation de l'événement."
                        >

                            <Field
                                label="Titre de l'événement *"
                                error={
                                    errors.title
                                }
                            >

                                <input
                                    type="text"
                                    value={
                                        data.title
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setData(
                                            "title",
                                            e.target.value
                                        )
                                    }
                                    required
                                    className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                />

                            </Field>


                            <Field
                                label="Type d'événement *"
                                error={
                                    errors.category
                                }
                            >

                                <select
                                    value={
                                        data.category
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setData(
                                            "category",
                                            e.target.value
                                        )
                                    }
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


                            <Field
                                label="Résumé"
                                error={
                                    errors.excerpt
                                }
                            >

                                <textarea
                                    rows={3}
                                    value={
                                        data.excerpt
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setData(
                                            "excerpt",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Un court résumé de l'événement..."
                                    className="w-full resize-none rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                />

                            </Field>


                            <Field
                                label="Description complète *"
                                error={
                                    errors.description
                                }
                            >

                                <textarea
                                    rows={10}
                                    value={
                                        data.description
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setData(
                                            "description",
                                            e.target.value
                                        )
                                    }
                                    required
                                    placeholder="Décrivez l'événement..."
                                    className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                />

                            </Field>

                        </Section>


                        {/* =================================================
                            DATE / HEURE / LIEU
                            ================================================= */}

                        <Section
                            icon={
                                CalendarDays
                            }
                            title="Date, horaires et lieu"
                            description="Informations pratiques concernant l'événement."
                        >

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                <Field
                                    label="Date *"
                                    error={
                                        errors.event_date
                                    }
                                >

                                    <input
                                        type="date"
                                        value={
                                            data.event_date
                                        }
                                        onChange={(
                                            e
                                        ) =>
                                            setData(
                                                "event_date",
                                                e.target.value
                                            )
                                        }
                                        required
                                        className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    />

                                </Field>


                                <Field
                                    label="Lieu"
                                    error={
                                        errors.location
                                    }
                                >

                                    <div className="relative">

                                        <MapPin
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="text"
                                            value={
                                                data.location
                                            }
                                            onChange={(
                                                e
                                            ) =>
                                                setData(
                                                    "location",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Ex. Cour principale"
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>

                                </Field>


                                <Field
                                    label="Heure de début"
                                    error={
                                        errors.start_time
                                    }
                                >

                                    <div className="relative">

                                        <Clock
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="time"
                                            value={
                                                data.start_time
                                            }
                                            onChange={(
                                                e
                                            ) =>
                                                setData(
                                                    "start_time",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 outline-none transition-colors focus:border-blue-500"
                                        />

                                    </div>

                                </Field>


                                <Field
                                    label="Heure de fin"
                                    error={
                                        errors.end_time
                                    }
                                >

                                    <div className="relative">

                                        <Clock
                                            size={18}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />

                                        <input
                                            type="time"
                                            value={
                                                data.end_time
                                            }
                                            onChange={(
                                                e
                                            ) =>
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

                        </Section>


                        {/* =================================================
                            IMAGE PRINCIPALE
                            ================================================= */}

                        <Section
                            icon={Image}
                            title="Affiche ou image principale"
                            description="L'image actuelle sera conservée si vous n'en sélectionnez pas une nouvelle."
                        >

                            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-5 transition-colors hover:border-blue-400 hover:bg-blue-50/30">

                                {preview ? (
                                    <>

                                        <img
                                            src={
                                                preview
                                            }
                                            alt={
                                                data.title
                                            }
                                            className="max-h-125 w-full rounded-xl bg-slate-100 object-contain"
                                        />

                                        <p className="mt-4 text-center text-sm font-semibold text-slate-600">
                                            Cliquez pour remplacer l'image
                                        </p>

                                    </>
                                ) : (

                                    <div className="py-12 text-center">

                                        <Image
                                            size={40}
                                            className="mx-auto text-slate-400"
                                        />

                                        <p className="mt-3 font-semibold text-slate-700">
                                            Ajouter une image
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            JPG, PNG ou WEBP
                                        </p>

                                    </div>

                                )}


                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={
                                        handleImage
                                    }
                                    className="hidden"
                                />

                            </label>


                            {errors.image && (
                                <p className="text-sm text-red-600">
                                    {
                                        errors.image
                                    }
                                </p>
                            )}


                            {progress && (
                                <p className="text-sm font-semibold text-blue-600">
                                    Téléversement :
                                    {" "}
                                    {
                                        progress.percentage
                                    }
                                    %
                                </p>
                            )}

                        </Section>


                        {/* =================================================
                            GALERIE
                            ================================================= */}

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

                    </div>


                    {/* =================================================
                        COLONNE DROITE
                        ================================================= */}

                    <div className="space-y-6">


                        {/* PUBLICATION */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-slate-900">
                                Publication
                            </h2>


                            <ToggleField
                                icon={Eye}
                                title="Publier l'événement"
                                description="L'événement sera visible publiquement."
                                checked={
                                    data.is_published
                                }
                                onChange={(
                                    value
                                ) =>
                                    setData(
                                        "is_published",
                                        value
                                    )
                                }
                            />


                            <div className="h-3" />


                            <ToggleField
                                icon={Star}
                                title="Mettre en avant"
                                description="L'événement pourra être mis en avant sur le site."
                                checked={
                                    data.is_featured
                                }
                                onChange={(
                                    value
                                ) =>
                                    setData(
                                        "is_featured",
                                        value
                                    )
                                }
                            />

                        </div>


                        {/* INFORMATIONS */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center gap-2">

                                <Info
                                    size={19}
                                    className="text-blue-600"
                                />

                                <h2 className="font-bold text-slate-900">
                                    Informations
                                </h2>

                            </div>


                            <InfoLine
                                label="Identifiant"
                                value={`#${evenement.id}`}
                            />


                            <InfoLine
                                label="Adresse publique"
                                value={`/evenements/${evenement.slug}`}
                            />


                            <InfoLine
                                label="Photos"
                                value={`${galleryImages.length}`}
                            />

                        </div>


                        {/* APERÇU */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
                                Aperçu rapide
                            </p>


                            <h3 className="text-lg font-bold text-slate-900">

                                {data.title ||
                                    "Titre de l'événement"}

                            </h3>


                            {data.event_date && (
                                <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">

                                    <CalendarDays
                                        size={17}
                                        className="text-blue-500"
                                    />

                                    {
                                        formatDisplayDate(
                                            data.event_date
                                        )
                                    }

                                </div>
                            )}


                            {data.start_time && (
                                <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">

                                    <Clock
                                        size={17}
                                        className="text-blue-500"
                                    />

                                    {
                                        formatDisplayTime(
                                            data.start_time
                                        )
                                    }

                                    {data.end_time &&
                                        ` - ${formatDisplayTime(
                                            data.end_time
                                        )}`}

                                </div>
                            )}


                            {data.location && (
                                <div className="mt-2 flex items-start gap-2 text-sm text-slate-600">

                                    <MapPin
                                        size={17}
                                        className="mt-0.5 shrink-0 text-blue-500"
                                    />

                                    <span>
                                        {
                                            data.location
                                        }
                                    </span>

                                </div>
                            )}

                        </div>


                        {/* ENREGISTRER */}

                        <button
                            type="submit"
                            disabled={
                                processing
                            }
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-md transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >

                            <Save
                                size={19}
                            />

                            {processing
                                ? "Enregistrement..."
                                : "Enregistrer les modifications"}

                        </button>


                        <Link
                            href="/admin/evenements"
                            className="block rounded-xl border-2 border-slate-200 bg-white px-5 py-3 text-center font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Annuler
                        </Link>

                    </div>

                </div>

            </form>

        </div>
    );
}


/* =========================================================
   SECTION
   ========================================================= */

function Section({
    icon: Icon,
    title,
    description,
    children,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-start gap-3">

                <div className="rounded-xl bg-blue-50 p-2.5">

                    <Icon
                        size={22}
                        className="text-blue-600"
                    />

                </div>


                <div>

                    <h2 className="text-lg font-bold text-slate-900">
                        {title}
                    </h2>


                    {description && (
                        <p className="mt-1 text-sm leading-relaxed text-slate-500">
                            {description}
                        </p>
                    )}

                </div>

            </div>


            <div className="space-y-5">
                {children}
            </div>

        </div>
    );
}


/* =========================================================
   FIELD
   ========================================================= */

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
                <p className="mt-2 text-sm font-medium text-red-600">
                    {error}
                </p>
            )}

        </div>
    );
}


/* =========================================================
   TOGGLE
   ========================================================= */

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
                    onChange(
                        e.target.checked
                    )
                }
                className="mt-1 h-4 w-4 accent-blue-600"
            />


            <Icon
                size={18}
                className="mt-0.5 shrink-0 text-blue-600"
            />


            <div>

                <p className="font-semibold text-slate-800">
                    {title}
                </p>


                {description && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">
                        {description}
                    </p>
                )}

            </div>

        </label>
    );
}


/* =========================================================
   INFO LINE
   ========================================================= */

function InfoLine({
    label,
    value,
}) {
    return (
        <div className="border-b border-slate-100 py-3 last:border-0">

            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {label}
            </p>

            <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                {value}
            </p>

        </div>
    );
}


/* =========================================================
   FORMATTERS
   ========================================================= */

function formatDateForInput(
    date
) {
    return date
        ? date
            .toString()
            .slice(0, 10)
        : "";
}


function formatTimeForInput(
    time
) {
    return time
        ? time
            .toString()
            .slice(0, 5)
        : "";
}


function formatDisplayTime(
    time
) {
    return time
        ? time
            .toString()
            .slice(0, 5)
        : "";
}


function formatDisplayDate(
    date
) {
    if (!date) {
        return "";
    }

    return new Date(
        `${date}T00:00:00`
    ).toLocaleDateString(
        "fr-FR",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
        }
    );
}