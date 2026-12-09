import "../css/app.css";

import { createRoot } from "react-dom/client";

import {
    createInertiaApp,
    router,
} from "@inertiajs/react";

import { locale } from "./lib/i18n";

import {
    resolvePageComponent,
} from "laravel-vite-plugin/inertia-helpers";

import MainLayout from "./Layouts/MainLayout";

import AdminLayout from "./Layouts/AdminLayout";


/*
|--------------------------------------------------------------------------
| CHANGEMENT DE LANGUE
|--------------------------------------------------------------------------
| Les textes sont choisis au chargement selon l'adresse (/en ou non). Si une
| navigation change de langue, on recharge la page pour tout traduire.
*/

router.on("navigate", (event) => {
    const next = /^\/en(\/|$|\?)/.test(event.detail.page.url) ? "en" : "fr";

    if (next !== locale && !event.detail.page.url.startsWith("/admin")) {
        window.location.reload();
    }
});


const appName =
    import.meta.env.VITE_APP_NAME ||
    "Laravel";


createInertiaApp({

    // PageMeta compose déjà "Page - École" : on n'ajoute pas de second suffixe.
    title: (title) =>
        title || appName,


    resolve: (name) =>

        resolvePageComponent(

            `./Pages/${name}.jsx`,

            import.meta.glob(
                "./Pages/**/*.jsx"
            )

        ).then((module) => {
            if (
                module.default.layout
            ) {
                return module;
            }


            /*
            |--------------------------------------------------------------------------
            | PAGE DE CONNEXION ADMIN
            |--------------------------------------------------------------------------
            */

            if (
                name ===
                "Admin/Login"
            ) {

                module.default.layout =
                    (page) => page;

                return module;
            }


            /*
            |--------------------------------------------------------------------------
            | PAGES ADMIN
            |--------------------------------------------------------------------------
            */

            if (
                name.startsWith(
                    "Admin/"
                )
            ) {

                module.default.layout =
                    (page) => (
                        <AdminLayout>
                            {page}
                        </AdminLayout>
                    );

                return module;
            }


            /*
            |--------------------------------------------------------------------------
            | SITE PUBLIC
            |--------------------------------------------------------------------------
            */

            module.default.layout =
                (page) => (
                    <MainLayout>
                        {page}
                    </MainLayout>
                );


            return module;
        }),


    setup({
        el,
        App,
        props,
    }) {

        const root =
            createRoot(el);


        root.render(
            <App {...props} />
        );
    },


    progress: {
        color: "#3a9a3f",
    },
});