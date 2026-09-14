import {
    LockKeyhole,
    Mail,
    Eye,
    EyeOff,
    ShieldCheck,
} from "lucide-react";

import { useState } from "react";
import { useForm } from "@inertiajs/react";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        post("/admin/login");
    };

    return (
        <div className="min-h-screen bg-slate-100 px-4 py-10">
            <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">

                <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

                    {/* PARTIE GAUCHE */}
                    <div className="relative hidden overflow-hidden bg-linear-to-br from-blue-700 via-blue-600 to-indigo-600 p-12 text-white lg:block">

                        <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-indigo-300/20 blur-3xl" />

                        <div className="relative flex h-full flex-col justify-between">

                            <div>
                                <div className="mb-8 inline-flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur-sm">

                                    <div className="rounded-xl bg-white p-2">
                                        <ShieldCheck
                                            className="text-blue-700"
                                            size={30}
                                        />
                                    </div>

                                    <div>
                                        <p className="font-bold">
                                            CSB E.M.G.E.
                                        </p>

                                        <p className="text-sm text-blue-100">
                                            Espace administratif
                                        </p>
                                    </div>
                                </div>

                                <h1 className="mb-6 text-4xl font-extrabold leading-tight">
                                    Gérez l'établissement

                                    <span className="block text-blue-100">
                                        depuis un espace sécurisé
                                    </span>
                                </h1>

                                <p className="max-w-md text-lg leading-relaxed text-blue-100">
                                    Actualités, événements, galerie,
                                    préinscriptions et demandes de visite sont
                                    accessibles depuis cet espace privé.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                                <p className="text-sm leading-relaxed text-blue-100">
                                    Cet espace est réservé aux personnes
                                    autorisées de l'établissement.
                                </p>
                            </div>

                        </div>
                    </div>


                    {/* FORMULAIRE */}
                    <div className="p-8 sm:p-12 lg:p-14">

                        <div className="mx-auto max-w-md">

                            {/* LOGO MOBILE */}
                            <div className="mb-8 lg:hidden">

                                <div className="inline-flex items-center gap-3">

                                    <div className="rounded-xl bg-blue-100 p-2">
                                        <ShieldCheck
                                            className="text-blue-700"
                                            size={28}
                                        />
                                    </div>

                                    <div>
                                        <p className="font-bold text-gray-900">
                                            CSB E.M.G.E.
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Administration
                                        </p>
                                    </div>

                                </div>

                            </div>


                            {/* TITRE */}
                            <div className="mb-8">

                                <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-blue-600">
                                    Espace privé
                                </p>

                                <h2 className="mb-3 text-3xl font-bold text-gray-900">
                                    Connexion
                                </h2>

                                <p className="text-gray-600">
                                    Connectez-vous avec votre compte administratif.
                                </p>

                            </div>


                            {/* FORM */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-6"
                            >

                                {/* EMAIL */}
                                <div>

                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Adresse email
                                    </label>

                                    <div className="relative">

                                        <Mail
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />

                                        <input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            autoComplete="email"
                                            required
                                            placeholder="nom@emge.tg"
                                            className={`w-full rounded-xl border-2 py-3 pl-12 pr-4 outline-none transition-colors ${errors.email
                                                    ? "border-red-400"
                                                    : "border-gray-200 focus:border-blue-500"
                                                }`}
                                        />

                                    </div>

                                    {errors.email && (
                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.email}
                                        </p>
                                    )}

                                </div>


                                {/* PASSWORD */}
                                <div>

                                    <label
                                        htmlFor="password"
                                        className="mb-2 block text-sm font-semibold text-gray-700"
                                    >
                                        Mot de passe
                                    </label>

                                    <div className="relative">

                                        <LockKeyhole
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                            size={20}
                                        />

                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            value={data.password}
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value
                                                )
                                            }
                                            autoComplete="current-password"
                                            required
                                            placeholder="Votre mot de passe"
                                            className={`w-full rounded-xl border-2 py-3 pl-12 pr-12 outline-none transition-colors ${errors.password
                                                    ? "border-red-400"
                                                    : "border-gray-200 focus:border-blue-500"
                                                }`} />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-gray-700"
                                            aria-label={
                                                showPassword
                                                    ? "Masquer le mot de passe"
                                                    : "Afficher le mot de passe"
                                            }
                                        >
                                            {showPassword ? (
                                                <EyeOff size={20} />
                                            ) : (
                                                <Eye size={20} />
                                            )}
                                        </button>

                                    </div>

                                    {errors.password && (
                                        <p className="mt-2 text-sm text-red-600">
                                            {errors.password}
                                        </p>
                                    )}

                                </div>


                                {/* REMEMBER */}
                                <label className="flex cursor-pointer items-center gap-3">

                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) =>
                                            setData(
                                                "remember",
                                                e.target.checked
                                            )
                                        }
                                        className="h-4 w-4 accent-blue-600"
                                    />

                                    <span className="text-sm text-gray-600">
                                        Rester connecté
                                    </span>

                                </label>


                                {/* SUBMIT */}
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing
                                        ? "Connexion..."
                                        : "Se connecter"}
                                </button>

                            </form>


                            <div className="mt-8 border-t border-gray-100 pt-6 text-center">

                                <p className="text-xs leading-relaxed text-gray-500">
                                    L'accès à cet espace est réservé au personnel
                                    autorisé du Complexe Scolaire Bilingue EMGE.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}