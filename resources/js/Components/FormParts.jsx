/*
|--------------------------------------------------------------------------
| Éléments communs aux formulaires Préinscription et Visite
|--------------------------------------------------------------------------
*/

export function FormSection({
    title,
    description,
    icon: Icon,
    children,
}) {

    return (

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7">

            <div className="mb-7 flex items-start gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50">

                    <Icon
                        size={22}
                        className="text-blue-600"
                    />

                </div>


                <div>

                    <h2 className="text-lg text-blue-950 sm:text-xl">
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

export function Field({
    label,
    error,
    children,
}) {

    return (

        <label className="block">

            <span className="mb-2 block text-sm font-bold text-slate-700">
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

export function SideCard({
    icon: Icon,
    title,
    text,
}) {

    return (

        <div className="card-lift overflow-hidden [--accent:var(--color-green-500)] group rounded-3xl border border-slate-200 bg-white p-5">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 transition-colors group-hover:bg-blue-100">

                <Icon
                    size={20}
                    className="text-blue-600"
                />

            </div>


            <h3 className="mt-4 font-extrabold text-slate-900">
                {title}
            </h3>


            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {text}
            </p>

        </div>

    );
}
