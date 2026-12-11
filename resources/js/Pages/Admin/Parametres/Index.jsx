import {
    Building2,
    CheckCircle2,
    Clock,
    Crop,
    Globe2,
    Image as ImageIcon,
    Mail,
    Link,
    MapPin,
    Phone,
    RotateCcw,
    Save,
    Upload,
} from "lucide-react";

import {
    router,
    useForm,
} from "@inertiajs/react";

import {
    useEffect,
    useState,
} from "react";

import LogoCropper from "../../../Components/admin/LogoCropper";

/* Logo par défaut du site, affiché tant qu'aucun autre n'est envoyé */
const OFFICIAL_LOGO = "/images/logo-emge.svg";


export default function Index({
    settings,
}) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        recentlySuccessful,
    } = useForm({
        school_name:
            settings?.school_name ?? "",

        school_short_name:
            settings?.school_short_name ?? "",

        slogan:
            settings?.slogan ?? "",

        email:
            settings?.email ?? "",

        phone:
            settings?.phone ?? "",

        phone_secondary:
            settings?.phone_secondary ?? "",

        address:
            settings?.address ?? "",

        city:
            settings?.city ?? "",

        country:
            settings?.country ?? "Togo",

        opening_hours:
            settings?.opening_hours ?? "",

        facebook:
            settings?.facebook ?? "",

        instagram:
            settings?.instagram ?? "",

        youtube:
            settings?.youtube ?? "",

        whatsapp:
            settings?.whatsapp ?? "",

        footer_description:
            settings?.footer_description ?? "",

        logo: null,
    });


    const [
        logoPreview,
        setLogoPreview,
    ] = useState(
        settings?.logo
            ? `/storage/${settings.logo}`
            : OFFICIAL_LOGO
    );

    /* Image d'origine à recadrer (fichier validé, sinon logo actuel) et fichier en cours de recadrage */
    const [logoSource, setLogoSource] = useState(null);
    const [pendingSource, setPendingSource] = useState(null);

    /* Les adresses temporaires (blob:) sont libérées dès qu'elles ne servent plus */
    const release = (url) => url?.startsWith("blob:") && URL.revokeObjectURL(url);

    useEffect(() => {
        setLogoPreview(settings?.logo ? `/storage/${settings.logo}` : OFFICIAL_LOGO);
        setLogoSource((previous) => {
            release(previous);
            return null;
        });
    }, [settings?.logo]);

    const savedLogo = settings?.logo ? `/storage/${settings.logo}` : OFFICIAL_LOGO;

    const [cropping, setCropping] = useState(false);

    const cancelCrop = () => {
        release(pendingSource);
        setPendingSource(null);
        setCropping(false);
    };

    const confirmCrop = (file) => {
        /* Le fichier recadré devient l'original de référence pour un nouveau recadrage */
        if (pendingSource) {
            release(logoSource);
            setLogoSource(pendingSource);
            setPendingSource(null);
        }

        setData("logo", file);
        setLogoPreview(URL.createObjectURL(file));
        setCropping(false);
    };

    const resetLogo = () => {
        if (window.confirm("Remplacer le logo envoyé par le logo officiel de l'école ?")) {
            router.delete("/admin/parametres/logo", { preserveScroll: true });
        }
    };


    /*
    |--------------------------------------------------------------------------
    | NETTOYAGE DE L'URL DE PRÉVISUALISATION
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        return () => {

            if (
                logoPreview &&
                logoPreview.startsWith(
                    "blob:"
                )
            ) {
                URL.revokeObjectURL(
                    logoPreview
                );
            }

        };

    }, [logoPreview]);


    const selectLogo = (event) => {
        const file = event.target.files?.[0];
        event.target.value = "";

        if (!file) {
            return;
        }

        /* Le fichier choisi s'ouvre directement dans l'outil de recadrage */
        release(pendingSource);
        setPendingSource(URL.createObjectURL(file));
        setCropping(true);
    };


    const submit = (
        event
    ) => {
        event.preventDefault();


        post(
            "/admin/parametres",
            {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => setData("logo", null),
            }
        );
    };


    return (
        <div className="space-y-8">

            {/* HEADER */}

            <div>

                <p className="text-sm font-semibold text-blue-600">
                    Configuration
                </p>

                <h1 className="mt-1 text-3xl font-bold text-slate-900">
                    Paramètres de l'établissement
                </h1>

                <p className="mt-2 max-w-3xl text-slate-500">
                    Gérez les informations générales
                    utilisées sur le site du Complexe
                    Scolaire Bilingue EMGE.
                </p>

            </div>


            {/* SUCCÈS */}

            {recentlySuccessful && (

                <div className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">

                    <CheckCircle2
                        size={20}
                    />

                    <span className="font-semibold">
                        Les paramètres ont été enregistrés.
                    </span>

                </div>

            )}


            <form
                onSubmit={submit}
                className="space-y-6"
            >

                {/* IDENTITÉ */}

                <Section
                    icon={Building2}
                    title="Identité de l'établissement"
                    description="Nom, sigle, slogan et identité visuelle."
                >

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <Field
                            label="Nom de l'établissement *"
                            error={
                                errors.school_name
                            }
                        >

                            <input
                                type="text"
                                value={
                                    data.school_name
                                }
                                onChange={(e) =>
                                    setData(
                                        "school_name",
                                        e.target.value
                                    )
                                }
                                required
                                className="settings-input"
                            />

                        </Field>


                        <Field
                            label="Nom court / sigle *"
                            error={
                                errors.school_short_name
                            }
                        >

                            <input
                                type="text"
                                value={
                                    data.school_short_name
                                }
                                onChange={(e) =>
                                    setData(
                                        "school_short_name",
                                        e.target.value
                                    )
                                }
                                required
                                className="settings-input"
                            />

                        </Field>

                    </div>


                    <Field
                        label="Slogan"
                        error={errors.slogan}
                    >

                        <input
                            type="text"
                            value={data.slogan}
                            onChange={(e) =>
                                setData(
                                    "slogan",
                                    e.target.value
                                )
                            }
                            placeholder="Excellence, éducation et avenir..."
                            className="settings-input"
                        />

                    </Field>


                    {/* LOGO */}

                    <div>

                        <span className="mb-3 block text-sm font-semibold text-slate-700">
                            Logo
                        </span>


                        <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center">

                            <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white shadow-sm">

                                {logoPreview ? (

                                    <img
                                        src={
                                            logoPreview
                                        }
                                        alt="Logo de l'établissement"
                                        className="h-full w-full rounded-full object-contain"
                                    />

                                ) : (

                                    <ImageIcon
                                        size={34}
                                        className="text-slate-300"
                                    />

                                )}

                            </div>


                            <div>

                                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">

                                    <Upload
                                        size={17}
                                    />

                                    Choisir un logo

                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp,image/svg+xml,.svg"
                                        onChange={selectLogo}
                                        className="sr-only"
                                    />

                                </label>

                                <button
                                    type="button"
                                    onClick={() => setCropping(true)}
                                    className="ml-0 mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 sm:ml-3 sm:mt-0"
                                >
                                    <Crop size={17} />
                                    Recadrer le logo
                                </button>


                                <p className="mt-3 text-xs text-slate-500">
                                    PNG, JPG, WebP ou SVG. Maximum 5 Mo.
                                    Le logo est recadré dans un cercle avant l'envoi.
                                </p>

                                {data.logo && (
                                    <p className="mt-2 text-xs font-medium text-amber-700">
                                        Recadrage prêt : cliquez sur Enregistrer pour l'appliquer au site.
                                    </p>
                                )}

                                {settings?.logo ? (
                                    <button
                                        type="button"
                                        onClick={resetLogo}
                                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                                    >
                                        <RotateCcw size={15} />
                                        Revenir au logo officiel de l'école
                                    </button>
                                ) : (
                                    !data.logo && (
                                        <p className="mt-3 text-xs font-medium text-green-700">
                                            Le logo officiel de l'école est affiché.
                                        </p>
                                    )
                                )}


                                {errors.logo && (

                                    <p className="mt-2 text-sm font-medium text-red-600">
                                        {errors.logo}
                                    </p>

                                )}

                            </div>

                        </div>

                    </div>

                </Section>

                {cropping && (
                    <LogoCropper
                        src={pendingSource ?? logoSource ?? savedLogo}
                        onCancel={cancelCrop}
                        onConfirm={confirmCrop}
                    />
                )}


                {/* CONTACT */}

                <Section
                    icon={Phone}
                    title="Coordonnées"
                    description="Informations permettant aux familles de contacter l'établissement."
                >

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <Field
                            label="Téléphone principal"
                            error={errors.phone}
                        >

                            <IconInput
                                icon={Phone}
                            >

                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData(
                                            "phone",
                                            e.target.value
                                        )
                                    }
                                    className="settings-input pl-11"
                                />

                            </IconInput>

                        </Field>


                        <Field
                            label="Téléphone secondaire"
                            error={
                                errors.phone_secondary
                            }
                        >

                            <IconInput
                                icon={Phone}
                            >

                                <input
                                    type="text"
                                    value={
                                        data.phone_secondary
                                    }
                                    onChange={(e) =>
                                        setData(
                                            "phone_secondary",
                                            e.target.value
                                        )
                                    }
                                    className="settings-input pl-11"
                                />

                            </IconInput>

                        </Field>


                        <Field
                            label="Adresse e-mail"
                            error={errors.email}
                        >

                            <IconInput
                                icon={Mail}
                            >

                                <input
                                    type="email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData(
                                            "email",
                                            e.target.value
                                        )
                                    }
                                    className="settings-input pl-11"
                                />

                            </IconInput>

                        </Field>


                        <Field
                            label="Horaires d'ouverture"
                            error={
                                errors.opening_hours
                            }
                        >

                            <IconInput
                                icon={Clock}
                            >

                                <input
                                    type="text"
                                    value={
                                        data.opening_hours
                                    }
                                    onChange={(e) =>
                                        setData(
                                            "opening_hours",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Lun - Ven : 8h00 - 17h00"
                                    className="settings-input pl-11"
                                />

                            </IconInput>

                        </Field>

                    </div>

                </Section>


                {/* LOCALISATION */}

                <Section
                    icon={MapPin}
                    title="Localisation"
                    description="Adresse physique de l'établissement."
                >

                    <Field
                        label="Adresse"
                        error={errors.address}
                    >

                        <textarea
                            rows={3}
                            value={data.address}
                            onChange={(e) =>
                                setData(
                                    "address",
                                    e.target.value
                                )
                            }
                            className="settings-input resize-none"
                        />

                    </Field>


                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <Field
                            label="Ville"
                            error={errors.city}
                        >

                            <input
                                type="text"
                                value={data.city}
                                onChange={(e) =>
                                    setData(
                                        "city",
                                        e.target.value
                                    )
                                }
                                className="settings-input"
                            />

                        </Field>


                        <Field
                            label="Pays"
                            error={errors.country}
                        >

                            <input
                                type="text"
                                value={data.country}
                                onChange={(e) =>
                                    setData(
                                        "country",
                                        e.target.value
                                    )
                                }
                                className="settings-input"
                            />

                        </Field>

                    </div>

                </Section>


                {/* RÉSEAUX SOCIAUX */}

                <Section
                    icon={Globe2}
                    title="Réseaux sociaux"
                    description="Liens vers les comptes officiels de l'établissement."
                >

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        <SocialField
                            icon={Link}
                            label="Facebook"
                            value={data.facebook}
                            error={errors.facebook}
                            onChange={(value) =>
                                setData(
                                    "facebook",
                                    value
                                )
                            }
                        />


                        <SocialField
                            icon={Link}
                            label="Instagram"
                            value={data.instagram}
                            error={errors.instagram}
                            onChange={(value) =>
                                setData(
                                    "instagram",
                                    value
                                )
                            }
                        />


                        <SocialField
                            icon={Link}
                            label="YouTube"
                            value={data.youtube}
                            error={errors.youtube}
                            onChange={(value) =>
                                setData(
                                    "youtube",
                                    value
                                )
                            }
                        />


                        <SocialField
                            icon={Phone}
                            label="WhatsApp"
                            value={data.whatsapp}
                            error={errors.whatsapp}
                            placeholder="+228 ..."
                            onChange={(value) =>
                                setData(
                                    "whatsapp",
                                    value
                                )
                            }
                        />

                    </div>

                </Section>


                {/* FOOTER */}

                <Section
                    icon={Globe2}
                    title="Présentation du site"
                    description="Texte court utilisé notamment dans le pied de page."
                >

                    <Field
                        label="Description de l'établissement"
                        error={
                            errors.footer_description
                        }
                    >

                        <textarea
                            rows={5}
                            value={
                                data.footer_description
                            }
                            onChange={(e) =>
                                setData(
                                    "footer_description",
                                    e.target.value
                                )
                            }
                            placeholder="Une courte présentation de l'établissement..."
                            className="settings-input resize-none"
                        />

                    </Field>

                </Section>


                {/* ENREGISTRER */}

                <div className="sticky bottom-4 flex justify-end">

                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-lg hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                        <Save size={19} />

                        {processing
                            ? "Enregistrement..."
                            : "Enregistrer les paramètres"}

                    </button>

                </div>

            </form>

        </div>
    );
}


function Section({
    icon: Icon,
    title,
    description,
    children,
}) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-6">

                <div className="flex items-start gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50">

                        <Icon
                            size={21}
                            className="text-blue-600"
                        />

                    </div>


                    <div>

                        <h2 className="font-bold text-slate-900">
                            {title}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {description}
                        </p>

                    </div>

                </div>

            </div>


            <div className="space-y-5 p-6">
                {children}
            </div>

        </section>
    );
}


function Field({
    label,
    error,
    children,
}) {
    return (
        <label className="block">

            <span className="mb-2 block text-sm font-semibold text-slate-700">
                {label}
            </span>

            {children}

            {error && (
                <span className="mt-2 block text-sm font-medium text-red-600">
                    {error}
                </span>
            )}

        </label>
    );
}


function IconInput({
    icon: Icon,
    children,
}) {
    return (
        <div className="relative">

            <Icon
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            {children}

        </div>
    );
}


function SocialField({
    icon: Icon,
    label,
    value,
    error,
    onChange,
    placeholder = "https://...",
}) {
    return (
        <Field
            label={label}
            error={error}
        >

            <IconInput
                icon={Icon}
            >

                <input
                    type="text"
                    value={value}
                    onChange={(e) =>
                        onChange(
                            e.target.value
                        )
                    }
                    placeholder={placeholder}
                    className="settings-input pl-11"
                />

            </IconInput>

        </Field>
    );
}