import {
    Newspaper,
    Image,
    Save,
    ArrowLeft,
    Star,
    Eye,
    Trash2,
} from "lucide-react";

import {
    Link,
    useForm,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";


export default function Edit({
    actualite,
    categories = [],
}) {
    const initialImage =
        actualite.image
            ? `/storage/${actualite.image}`
            : null;


    const [preview, setPreview] =
        useState(initialImage);


    const {
        data,
        setData,
        post,
        processing,
        errors,
        progress,
    } = useForm({
        title:
            actualite.title ?? "",

        category:
            actualite.category
            ?? categories[0]
            ?? "Actualité",

        excerpt:
            actualite.excerpt ?? "",

        content:
            actualite.content ?? "",

        image: null,

        remove_image: false,

        is_published:
            Boolean(
                actualite.is_published
            ),

        is_featured:
            Boolean(
                actualite.is_featured
            ),

        _method: "PUT",
    });


    /*
    |--------------------------------------------------------------------------
    | Nettoyer les URL temporaires
    |--------------------------------------------------------------------------
    */

    useEffect(() => {
        return () => {
            if (
                preview
                &&
                preview.startsWith(
                    "blob:"
                )
            ) {
                URL.revokeObjectURL(
                    preview
                );
            }
        };
    }, [preview]);


    /*
    |--------------------------------------------------------------------------
    | Nouvelle image
    |--------------------------------------------------------------------------
    */

    const handleImage = (e) => {
        const file =
            e.target.files?.[0];


        if (!file) {
            return;
        }


        if (
            preview
            &&
            preview.startsWith(
                "blob:"
            )
        ) {
            URL.revokeObjectURL(
                preview
            );
        }


        setData("image", file);
        setData("remove_image", false);


        setPreview(
            URL.createObjectURL(
                file
            )
        );
    };


    /*
    |--------------------------------------------------------------------------
    | Supprimer image
    |--------------------------------------------------------------------------
    */

    const handleRemoveImage = () => {

        if (
            preview
            &&
            preview.startsWith(
                "blob:"
            )
        ) {
            URL.revokeObjectURL(
                preview
            );
        }


        setPreview(null);


        setData("image", null);
        setData("remove_image", true);
    };


    /*
    |--------------------------------------------------------------------------
    | Envoyer
    |--------------------------------------------------------------------------
    */

    const handleSubmit = (e) => {
        e.preventDefault();


        post(
            `/admin/actualites/${actualite.id}`,
            {
                forceFormData: true,
                preserveScroll: true,
            }
        );
    };


    return (
        <div>

            {/* HEADER */}

            <div className="mb-8 flex items-start gap-4">

                <Link
                    href="/admin/actualites"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50"
                >
                    <ArrowLeft size={20} />
                </Link>


                <div>

                    <p className="mb-1 text-sm font-semibold text-blue-600">
                        Actualités
                    </p>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Modifier l'actualité
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Modifiez le contenu, l'image
                        ou les options de publication.
                    </p>

                </div>

            </div>


            <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

                    {/* CONTENU */}

                    <div className="space-y-6 xl:col-span-2">

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-6 flex items-center gap-3">

                                <div className="rounded-xl bg-blue-50 p-2.5">

                                    <Newspaper
                                        className="text-blue-600"
                                        size={22}
                                    />

                                </div>


                                <div>

                                    <h2 className="text-lg font-bold text-slate-900">
                                        Contenu de l'actualité
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Modifiez les informations principales.
                                    </p>

                                </div>

                            </div>


                            <div className="space-y-6">

                                <Field
                                    label="Titre *"
                                    error={errors.title}
                                >

                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) =>
                                            setData(
                                                "title",
                                                e.target.value
                                            )
                                        }
                                        required
                                        className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                        placeholder="Titre de l'actualité"
                                    />

                                </Field>


                                <Field
                                    label="Catégorie *"
                                    error={errors.category}
                                >

                                    <select
                                        value={data.category}
                                        onChange={(e) =>
                                            setData(
                                                "category",
                                                e.target.value
                                            )
                                        }
                                        required
                                        className="w-full rounded-xl border-2 border-slate-200 bg-white px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                    >

                                        {categories.map(
                                            (item) => (
                                                <option
                                                    key={item}
                                                    value={item}
                                                >
                                                    {item}
                                                </option>
                                            )
                                        )}

                                    </select>

                                </Field>


                                <Field
                                    label="Résumé"
                                    error={errors.excerpt}
                                >

                                    <textarea
                                        rows={3}
                                        maxLength={500}
                                        value={data.excerpt}
                                        onChange={(e) =>
                                            setData(
                                                "excerpt",
                                                e.target.value
                                            )
                                        }
                                        className="w-full resize-none rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                        placeholder="Courte description..."
                                    />

                                    <p className="mt-2 text-right text-xs text-slate-400">
                                        {data.excerpt.length}
                                        /500
                                    </p>

                                </Field>


                                <Field
                                    label="Contenu *"
                                    error={errors.content}
                                >

                                    <textarea
                                        rows={12}
                                        value={data.content}
                                        onChange={(e) =>
                                            setData(
                                                "content",
                                                e.target.value
                                            )
                                        }
                                        required
                                        className="w-full resize-y rounded-xl border-2 border-slate-200 px-4 py-3 outline-none transition-colors focus:border-blue-500"
                                        placeholder="Rédigez ici le contenu complet..."
                                    />

                                </Field>

                            </div>

                        </div>


                        {/* IMAGE */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <div className="mb-5 flex items-center gap-3">

                                <Image
                                    className="text-blue-600"
                                    size={22}
                                />

                                <div>

                                    <h2 className="text-lg font-bold text-slate-900">
                                        Image principale
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Vous pouvez conserver,
                                        remplacer ou supprimer
                                        l'image actuelle.
                                    </p>

                                </div>

                            </div>


                            <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-5 transition-colors hover:border-blue-400 hover:bg-blue-50/30">

                                {preview ? (

                                    <div>

                                        <img
                                            src={preview}
                                            alt="Aperçu de l'actualité"
                                            className="h-72 w-full rounded-xl object-cover"
                                        />

                                        <p className="mt-4 text-center text-sm font-medium text-slate-600">
                                            Cliquez sur l'image
                                            pour la remplacer
                                        </p>

                                    </div>

                                ) : (

                                    <div className="py-12 text-center">

                                        <Image
                                            className="mx-auto mb-4 text-slate-400"
                                            size={36}
                                        />

                                        <p className="font-semibold text-slate-700">
                                            Cliquez pour choisir une image
                                        </p>

                                        <p className="mt-2 text-sm text-slate-500">
                                            JPG, PNG ou WEBP —
                                            5 Mo maximum
                                        </p>

                                    </div>

                                )}


                                <input
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                    onChange={handleImage}
                                    className="hidden"
                                />

                            </label>


                            {preview && (

                                <button
                                    type="button"
                                    onClick={
                                        handleRemoveImage
                                    }
                                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
                                >
                                    <Trash2 size={16} />

                                    Supprimer l'image
                                </button>

                            )}


                            {data.remove_image && (

                                <p className="mt-3 text-sm text-amber-600">
                                    L'image actuelle sera
                                    supprimée lors de
                                    l'enregistrement.
                                </p>

                            )}


                            {errors.image && (

                                <p className="mt-2 text-sm text-red-600">
                                    {errors.image}
                                </p>

                            )}


                            {progress && (

                                <UploadProgress
                                    progress={progress}
                                />

                            )}

                        </div>

                    </div>


                    {/* COLONNE DROITE */}

                    <div className="space-y-6">

                        {/* PUBLICATION */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-slate-900">
                                Publication
                            </h2>


                            <div className="space-y-4">

                                <ToggleField
                                    icon={Eye}
                                    title="Publier l'actualité"
                                    description="L'actualité sera visible sur le site public."
                                    checked={
                                        data.is_published
                                    }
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
                                    description="Afficher cette actualité dans le Hero de l'accueil."
                                    checked={
                                        data.is_featured
                                    }
                                    onChange={(value) =>
                                        setData(
                                            "is_featured",
                                            value
                                        )
                                    }
                                />

                            </div>

                        </div>


                        {/* INFORMATIONS */}

                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                            <h2 className="mb-5 font-bold text-slate-900">
                                Informations
                            </h2>


                            <div className="space-y-4 text-sm">

                                <InfoLine
                                    label="Identifiant"
                                    value={
                                        `#${actualite.id}`
                                    }
                                />

                                <InfoLine
                                    label="Slug"
                                    value={
                                        actualite.slug
                                    }
                                />

                                <InfoLine
                                    label="Créée le"
                                    value={
                                        formatDate(
                                            actualite.created_at
                                        )
                                    }
                                />

                                <InfoLine
                                    label="Dernière modification"
                                    value={
                                        formatDate(
                                            actualite.updated_at
                                        )
                                    }
                                />


                                {actualite.published_at && (

                                    <InfoLine
                                        label="Publiée le"
                                        value={
                                            formatDate(
                                                actualite.published_at
                                            )
                                        }
                                    />

                                )}

                            </div>

                        </div>


                        {/* ENREGISTRER */}

                        <button
                            type="submit"
                            disabled={processing}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            <Save size={19} />

                            {processing
                                ? "Mise à jour..."
                                : "Enregistrer les modifications"}

                        </button>


                        <Link
                            href="/admin/actualites"
                            className="block w-full rounded-xl border-2 border-slate-200 bg-white px-5 py-3 text-center font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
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
                    onChange(
                        e.target.checked
                    )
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


function InfoLine({
    label,
    value,
}) {
    return (
        <div className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">

            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {label}
            </p>

            <p className="mt-1 wrap-break-word font-semibold text-slate-700">
                {value || "—"}
            </p>

        </div>
    );
}


function UploadProgress({
    progress,
}) {
    return (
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
                        width:
                            `${progress.percentage}%`,
                    }}
                />

            </div>

        </div>
    );
}


function formatDate(date) {
    if (!date) {
        return "—";
    }


    return new Date(
        date
    ).toLocaleString(
        "fr-FR",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }
    );
}