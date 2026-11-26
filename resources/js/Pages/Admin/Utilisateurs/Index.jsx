import {
    Check,
    Mail,
    Pencil,
    Plus,
    Shield,
    Trash2,
    User,
    Users,
    X,
} from "lucide-react";

import {
    router,
    useForm,
    usePage,
} from "@inertiajs/react";

import {
    useState,
} from "react";


export default function Index({
    users = [],
}) {
    const {
        auth,
        errors: pageErrors,
    } = usePage().props;


    const [
        createOpen,
        setCreateOpen,
    ] = useState(false);


    const [
        selectedUser,
        setSelectedUser,
    ] = useState(null);


    const deleteUser = (
        user
    ) => {
        if (
            !window.confirm(
                `Supprimer le compte de ${user.name} ?`
            )
        ) {
            return;
        }


        router.delete(
            `/admin/utilisateurs/${user.id}`,
            {
                preserveScroll: true,
            }
        );
    };


    return (
        <div className="space-y-8">

            {/* HEADER */}

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                <div>

                    <p className="text-sm font-semibold text-blue-600">
                        Super administration
                    </p>

                    <h1 className="mt-1 text-3xl font-bold text-slate-900">
                        Utilisateurs
                    </h1>

                    <p className="mt-2 max-w-2xl text-slate-500">
                        Gérez les comptes ayant accès
                        à l'administration du site.
                    </p>

                </div>


                <button
                    type="button"
                    onClick={() =>
                        setCreateOpen(true)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Ajouter un utilisateur
                </button>

            </div>


            {pageErrors?.user && (

                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                    {pageErrors.user}
                </div>

            )}


            {/* LISTE */}

            {users.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

                    <Users
                        size={40}
                        className="mx-auto text-slate-300"
                    />

                    <h2 className="mt-4 font-bold text-slate-800">
                        Aucun utilisateur
                    </h2>

                </div>

            ) : (

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">

                    {users.map(
                        (user) => (

                            <div
                                key={user.id}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >

                                <div className="flex items-start justify-between gap-4">

                                    <div className="flex items-center gap-4">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50">

                                            <User
                                                size={22}
                                                className="text-blue-600"
                                            />

                                        </div>


                                        <div>

                                            <div className="flex flex-wrap items-center gap-2">

                                                <h2 className="font-bold text-slate-900">
                                                    {user.name}
                                                </h2>

                                                {auth?.user?.id ===
                                                    user.id && (

                                                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                                                            Vous
                                                        </span>

                                                    )}

                                            </div>


                                            <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">

                                                <Mail size={14} />

                                                <span className="break-all">
                                                    {user.email}
                                                </span>

                                            </div>

                                        </div>

                                    </div>


                                    <span
                                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${user.is_active
                                            ? "bg-green-500"
                                            : "bg-slate-300"
                                            }`}
                                        title={
                                            user.is_active
                                                ? "Compte actif"
                                                : "Compte désactivé"
                                        }
                                    />

                                </div>


                                <div className="mt-5 border-t border-slate-100 pt-4">

                                    <div className="flex flex-wrap items-center justify-between gap-3">

                                        <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">

                                            <Shield size={14} />

                                            {formatRole(
                                                user.role
                                            )}

                                        </span>


                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${user.is_active
                                                ? "bg-green-50 text-green-700"
                                                : "bg-slate-100 text-slate-500"
                                                }`}
                                        >
                                            {user.is_active
                                                ? "Actif"
                                                : "Désactivé"}
                                        </span>

                                    </div>

                                </div>


                                <div className="mt-5 flex gap-2">

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSelectedUser(
                                                user
                                            )
                                        }
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                                    >
                                        <Pencil size={16} />
                                        Modifier
                                    </button>


                                    {auth?.user?.id !==
                                        user.id && (

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteUser(
                                                        user
                                                    )
                                                }
                                                className="inline-flex items-center justify-center rounded-xl border border-red-200 px-3 text-red-600 hover:bg-red-50"
                                                title="Supprimer"
                                            >
                                                <Trash2
                                                    size={17}
                                                />
                                            </button>

                                        )}

                                </div>

                            </div>

                        )
                    )}

                </div>

            )}


            {/* CRÉATION */}

            {createOpen && (

                <CreateModal
                    onClose={() =>
                        setCreateOpen(false)
                    }
                />

            )}


            {/* MODIFICATION */}

            {selectedUser && (

                <EditModal
                    user={selectedUser}
                    isCurrentUser={
                        auth?.user?.id ===
                        selectedUser.id
                    }
                    onClose={() =>
                        setSelectedUser(
                            null
                        )
                    }
                />

            )}

        </div>
    );
}


function CreateModal({
    onClose,
}) {
    const {
        data,
        setData,
        post,
        processing,
        errors,
        reset,
    } = useForm({
        name: "",
        email: "",
        role: "secretary",
        password: "",
        password_confirmation: "",
    });


    const submit = (
        event
    ) => {
        event.preventDefault();


        post(
            "/admin/utilisateurs",
            {
                preserveScroll: true,

                onSuccess: () => {
                    reset();
                    onClose();
                },
            }
        );
    };


    return (
        <Modal
            title="Nouvel utilisateur"
            subtitle="Créer un accès à l'administration."
            onClose={onClose}
        >

            <form
                onSubmit={submit}
                className="space-y-5"
            >

                <Field
                    label="Nom complet"
                    error={errors.name}
                >
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) =>
                            setData(
                                "name",
                                e.target.value
                            )
                        }
                        required
                        className="admin-input"
                    />
                </Field>


                <Field
                    label="Adresse e-mail"
                    error={errors.email}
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
                        required
                        className="admin-input"
                    />
                </Field>


                <Field
                    label="Rôle"
                    error={errors.role}
                >
                    <select
                        value={data.role}
                        onChange={(e) =>
                            setData(
                                "role",
                                e.target.value
                            )
                        }
                        className="admin-input bg-white"
                    >
                        <option value="secretary">
                            Secrétaire
                        </option>

                        <option value="super_admin">
                            Super administrateur
                        </option>
                    </select>
                </Field>


                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                    <Field
                        label="Mot de passe"
                        error={errors.password}
                    >
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) =>
                                setData(
                                    "password",
                                    e.target.value
                                )
                            }
                            required
                            className="admin-input"
                        />
                    </Field>


                    <Field
                        label="Confirmer le mot de passe"
                    >
                        <input
                            type="password"
                            value={
                                data.password_confirmation
                            }
                            onChange={(e) =>
                                setData(
                                    "password_confirmation",
                                    e.target.value
                                )
                            }
                            required
                            className="admin-input"
                        />
                    </Field>

                </div>


                <div className="flex justify-end gap-3 pt-2">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Annuler
                    </button>


                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        <Check size={18} />

                        {processing
                            ? "Création..."
                            : "Créer le compte"}
                    </button>

                </div>

            </form>

        </Modal>
    );
}


function EditModal({
    user,
    isCurrentUser,
    onClose,
}) {
    const {
        data,
        setData,
        patch,
        processing,
        errors,
    } = useForm({
        name: user.name ?? "",
        email: user.email ?? "",
        role: user.role ?? "secretary",
        is_active: Boolean(
            user.is_active
        ),
        password: "",
        password_confirmation: "",
    });


    const submit = (
        event
    ) => {
        event.preventDefault();


        patch(
            `/admin/utilisateurs/${user.id}`,
            {
                preserveScroll: true,

                onSuccess: () => {
                    onClose();
                },
            }
        );
    };


    return (
        <Modal
            title={`Modifier ${user.name}`}
            subtitle="Modifiez les informations et les droits du compte."
            onClose={onClose}
        >

            <form
                onSubmit={submit}
                className="space-y-5"
            >

                <Field
                    label="Nom complet"
                    error={errors.name}
                >
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) =>
                            setData(
                                "name",
                                e.target.value
                            )
                        }
                        required
                        className="admin-input"
                    />
                </Field>


                <Field
                    label="Adresse e-mail"
                    error={errors.email}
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
                        required
                        className="admin-input"
                    />
                </Field>


                <Field
                    label="Rôle"
                    error={errors.role}
                >
                    <select
                        value={data.role}
                        onChange={(e) =>
                            setData(
                                "role",
                                e.target.value
                            )
                        }
                        disabled={isCurrentUser}
                        className="admin-input bg-white disabled:bg-slate-100 disabled:text-slate-500"
                    >
                        <option value="secretary">
                            Secrétaire
                        </option>

                        <option value="super_admin">
                            Super administrateur
                        </option>
                    </select>

                    {isCurrentUser && (
                        <p className="mt-2 text-xs text-slate-500">
                            Votre propre rôle ne peut
                            pas être modifié depuis
                            cette fenêtre.
                        </p>
                    )}
                </Field>


                <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4">
                    <label
                        htmlFor="is-active-checkbox"
                        className="flex-1 cursor-pointer"
                    >
                        <span className="block font-semibold text-slate-800">
                            Compte actif
                        </span>

                        <span className="mt-1 block text-xs text-slate-500">
                            Un compte désactivé ne
                            devrait plus pouvoir accéder
                            à l'administration.
                        </span>
                    </label>

                    <input
                        id="is-active-checkbox"
                        type="checkbox"
                        checked={data.is_active}
                        disabled={isCurrentUser}
                        onChange={(e) =>
                            setData("is_active", e.target.checked)
                        }
                        className="h-5 w-5 cursor-pointer rounded border-slate-300"
                    />
                </div>

                <div className="rounded-xl bg-slate-50 p-4">

                    <p className="font-semibold text-slate-800">
                        Changer le mot de passe
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                        Laissez les deux champs vides
                        pour conserver le mot de passe
                        actuel.
                    </p>


                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <Field
                            label="Nouveau mot de passe"
                            error={errors.password}
                        >
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) =>
                                    setData(
                                        "password",
                                        e.target.value
                                    )
                                }
                                className="admin-input"
                            />
                        </Field>


                        <Field
                            label="Confirmation"
                        >
                            <input
                                type="password"
                                value={
                                    data.password_confirmation
                                }
                                onChange={(e) =>
                                    setData(
                                        "password_confirmation",
                                        e.target.value
                                    )
                                }
                                className="admin-input"
                            />
                        </Field>

                    </div>

                </div>


                <div className="flex justify-end gap-3 pt-2">

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Annuler
                    </button>


                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        <Check size={18} />

                        {processing
                            ? "Enregistrement..."
                            : "Enregistrer"}
                    </button>

                </div>

            </form>

        </Modal>
    );
}


function Modal({
    title,
    subtitle,
    onClose,
    children,
}) {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
            onClick={onClose}
        >

            <div
                aria-hidden="true"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
                onClick={(e) =>
                    e.stopPropagation()
                }
            >

                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white p-5">

                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {title}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {subtitle}
                        </p>
                    </div>


                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={21} />
                    </button>

                </div>


                <div className="p-6">
                    {children}
                </div>

            </div>

        </div>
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


function formatRole(role) {
    if (role === "super_admin") {
        return "Super administrateur";
    }

    if (role === "secretary") {
        return "Secrétaire";
    }

    return role || "Utilisateur";
}