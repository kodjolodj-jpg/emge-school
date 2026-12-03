import { AlertTriangle } from "lucide-react";

/**
 * À placer au début de chaque formulaire public.
 *
 * - Champ piège « website » invisible pour les humains (anti-robots).
 *   Il doit exister dans les données useForm : { website: "", ... }
 * - Affiche l'erreur générale « form » (ex. trop d'envois successifs).
 */
export default function FormGuard({ data, setData, errors }) {
    return (
        <>
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    left: "-10000px",
                    width: "1px",
                    height: "1px",
                    overflow: "hidden",
                }}
            >
                <label>
                    Ne pas remplir ce champ
                    <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={data.website ?? ""}
                        onChange={(e) => setData("website", e.target.value)}
                    />
                </label>
            </div>

            {errors?.form && (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
                >
                    <AlertTriangle size={20} className="mt-0.5 shrink-0" />
                    <p>{errors.form}</p>
                </div>
            )}
        </>
    );
}
