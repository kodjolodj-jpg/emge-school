import { Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";

import SchoolLogo from "../../Components/SchoolLogo";

/*
|--------------------------------------------------------------------------
| Connexion à l'espace administratif
|--------------------------------------------------------------------------
| Une carte blanche : à gauche un panneau bleu avec un message et une
| illustration, à droite le logo et le formulaire.
*/
export default function Login() {
    const { settings = {} } = usePage().props;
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

    const shortName = settings.school_short_name || "CSB E.M.G.E.";

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-100 px-4 py-10">
            <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_30px_80px_-30px_rgba(16,53,134,0.35)] sm:p-4">
                {/* Halos de couleur */}
                <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-400/30 blur-3xl" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-blue-300/25 blur-3xl" />

                <div className="relative grid gap-4 lg:grid-cols-[1.05fr_1fr]">
                    {/* PANNEAU BLEU */}
                    <div className="relative hidden overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 p-10 text-white lg:flex lg:flex-col">
                        <div aria-hidden="true" className="absolute -right-16 top-1/3 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
                        <div aria-hidden="true" className="absolute -left-10 bottom-0 h-48 w-48 rounded-full bg-green-400/20 blur-3xl" />

                        <div className="relative">
                            <h1 className="text-3xl font-extrabold leading-tight xl:text-4xl">
                                Gérez l'école
                                <span className="block text-blue-100">depuis un seul espace</span>
                            </h1>
                            <p className="mt-4 max-w-sm leading-relaxed text-blue-100">
                                Actualités, événements, préinscriptions, visites et messages des familles, réunis dans votre tableau de bord.
                            </p>
                        </div>

                        <AdminIllustration className="relative mt-auto w-full max-w-md self-center pt-8" />
                    </div>

                    {/* FORMULAIRE */}
                    <div className="flex items-center justify-center px-4 py-10 sm:px-10 lg:py-14">
                        <div className="w-full max-w-sm">
                            <div className="flex items-center justify-center gap-3">
                                <SchoolLogo className="h-12 w-12" />
                                <span className="text-lg font-extrabold text-blue-900">{shortName}</span>
                            </div>

                            <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">Bon retour</h2>
                            <p className="mt-2 text-center text-sm text-slate-500">Connectez-vous à votre espace administratif</p>

                            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                                <LoginField
                                    id="email"
                                    type="email"
                                    icon={Mail}
                                    label="Adresse e-mail"
                                    value={data.email}
                                    onChange={(value) => setData("email", value)}
                                    error={errors.email}
                                    autoComplete="email"
                                    placeholder="nom@emge.tg"
                                />

                                <LoginField
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    icon={LockKeyhole}
                                    label="Mot de passe"
                                    value={data.password}
                                    onChange={(value) => setData("password", value)}
                                    error={errors.password}
                                    autoComplete="current-password"
                                    placeholder="Votre mot de passe"
                                    action={
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword((v) => !v)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-700"
                                            aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                                        >
                                            {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                                        </button>
                                    }
                                />

                                <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
                                    <input
                                        type="checkbox"
                                        checked={data.remember}
                                        onChange={(e) => setData("remember", e.target.checked)}
                                        className="h-4 w-4 rounded accent-blue-600"
                                    />
                                    Rester connecté
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? "Connexion..." : "Se connecter"}
                                </button>
                            </form>

                            <div className="mt-9 flex items-center gap-3 text-xs text-slate-400">
                                <span className="h-px flex-1 bg-slate-200" />
                                Accès réservé
                                <span className="h-px flex-1 bg-slate-200" />
                            </div>
                            <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                                Cet espace est réservé au personnel autorisé. Mot de passe oublié : adressez-vous à la direction.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function LoginField({ id, label, icon: Icon, error, onChange, action, ...props }) {
    return (
        <div>
            <label htmlFor={id} className="sr-only">
                {label}
            </label>
            <div className="relative">
                <Icon size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    id={id}
                    required
                    onChange={(e) => onChange(e.target.value)}
                    aria-invalid={Boolean(error)}
                    className={`w-full rounded-xl border bg-slate-100 py-3.5 pl-12 pr-12 text-slate-900 outline-none transition placeholder:text-slate-400 focus:bg-white focus:ring-4 ${
                        error
                            ? "border-red-300 focus:border-red-400 focus:ring-red-100"
                            : "border-transparent focus:border-blue-400 focus:ring-blue-100"
                    }`}
                    {...props}
                />
                {action}
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
    );
}

/* Illustration : bureau, écran de tableau de bord, livres et toque, aux couleurs de l'école. */
function AdminIllustration({ className = "" }) {
    return (
        <svg viewBox="0 0 420 300" className={className} aria-hidden="true">
            <defs>
                <linearGradient id="login-screen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#ffffff" />
                    <stop offset="1" stopColor="#e8efff" />
                </linearGradient>
                <linearGradient id="login-desk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1c3f9e" />
                    <stop offset="1" stopColor="#152f78" />
                </linearGradient>
            </defs>

            {/* Ombre au sol */}
            <ellipse cx="210" cy="286" rx="170" ry="10" fill="#0b1f5c" opacity="0.35" />

            {/* Bureau */}
            <rect x="40" y="210" width="340" height="14" rx="7" fill="url(#login-desk)" />
            <rect x="70" y="224" width="12" height="62" rx="4" fill="#152f78" />
            <rect x="338" y="224" width="12" height="62" rx="4" fill="#152f78" />

            {/* Écran */}
            <g className="animate-float [animation-duration:6s]">
                <rect x="120" y="60" width="200" height="132" rx="14" fill="#0b1f5c" />
                <rect x="128" y="68" width="184" height="116" rx="9" fill="url(#login-screen)" />
                <rect x="140" y="80" width="60" height="8" rx="4" fill="#2563eb" />
                <rect x="140" y="94" width="40" height="5" rx="2.5" fill="#9fb3e8" />
                {/* Barres */}
                <rect x="144" y="148" width="14" height="26" rx="3" fill="#2563eb" />
                <rect x="164" y="132" width="14" height="42" rx="3" fill="#009900" />
                <rect x="184" y="140" width="14" height="34" rx="3" fill="#6600cc" />
                <rect x="204" y="120" width="14" height="54" rx="3" fill="#2563eb" />
                {/* Anneau de progression */}
                <circle cx="268" cy="140" r="24" fill="none" stroke="#dbe5fb" strokeWidth="9" />
                <circle
                    cx="268"
                    cy="140"
                    r="24"
                    fill="none"
                    stroke="#009900"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray="110 151"
                    transform="rotate(-90 268 140)"
                />
                <rect x="244" y="80" width="56" height="18" rx="9" fill="#e9dcfb" />
                <circle cx="256" cy="89" r="4" fill="#6600cc" />
            </g>
            <rect x="208" y="192" width="24" height="18" fill="#0b1f5c" />
            <rect x="186" y="204" width="68" height="7" rx="3.5" fill="#0b1f5c" />

            {/* Livres et toque */}
            <rect x="60" y="186" width="58" height="12" rx="3" fill="#009900" />
            <rect x="66" y="174" width="50" height="12" rx="3" fill="#f5c400" />
            <rect x="56" y="198" width="66" height="12" rx="3" fill="#6600cc" />
            <g className="animate-float [animation-delay:1.2s] [animation-duration:5s]">
                <path d="M62 150 L92 138 L122 150 L92 162 Z" fill="#0b1f5c" />
                <path d="M74 155 L74 166 C 82 172, 102 172, 110 166 L110 155 L92 162 Z" fill="#152f78" />
                <line x1="122" y1="150" x2="122" y2="166" stroke="#f5c400" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="122" cy="168" r="3.5" fill="#f5c400" />
            </g>

            {/* Plante */}
            <rect x="334" y="182" width="26" height="28" rx="6" fill="#ffffff" />
            <path d="M347 182 C 340 160, 326 158, 322 150 C 336 150, 346 160, 347 176" fill="#009900" />
            <path d="M347 182 C 352 158, 366 150, 372 144 C 372 160, 360 170, 349 178" fill="#2fb52f" />

            {/* Étoile et bulles */}
            <path d="M360 70 l5 11 12 1.5 -9 8 2.5 12 -10.5 -6 -10.5 6 2.5 -12 -9 -8 12 -1.5 z" fill="#f5c400" className="animate-float [animation-delay:0.6s]" />
            <circle cx="72" cy="88" r="10" fill="#ffffff" opacity="0.18" />
            <circle cx="92" cy="62" r="5" fill="#ffffff" opacity="0.25" />
        </svg>
    );
}
