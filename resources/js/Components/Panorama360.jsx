import { useEffect, useRef, useState } from "react";
import { t } from "../lib/i18n";

/*
|--------------------------------------------------------------------------
| Vue 360° (image équirectangulaire), chargée seulement si elle est affichée
|--------------------------------------------------------------------------
*/

export default function Panorama360({ src, title }) {
    const ref = useRef(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        let viewer = null;
        let cancelled = false;

        Promise.all([import("pannellum/build/pannellum.js"), import("pannellum/build/pannellum.css")])
            .then(() => {
                if (cancelled || !ref.current || !window.pannellum) return;
                viewer = window.pannellum.viewer(ref.current, {
                    type: "equirectangular",
                    panorama: src,
                    autoLoad: true,
                    autoRotate: -2,
                    showZoomCtrl: true,
                    compass: false,
                    strings: {
                        loadingLabel: t("Chargement..."),
                        bylineLabel: "",
                        genericWebGLError: t("Votre navigateur ne permet pas d'afficher la vue 360°."),
                        loadButtonLabel: t("Afficher la vue 360°"),
                    },
                });
                viewer.on("error", () => setFailed(true));
            })
            .catch(() => setFailed(true));

        return () => {
            cancelled = true;
            viewer?.destroy();
        };
    }, [src]);

    if (failed) {
        return (
            <div className="flex h-full items-center justify-center bg-slate-900 p-6 text-center text-sm text-slate-300">
                {t(
                    "La vue 360° ne peut pas s'afficher sur cet appareil. Les photos restent disponibles."
                )}
            </div>
        );
    }

    return (
        <div ref={ref} className="h-full w-full" role="img" aria-label={t("Vue 360° : {title}", {
            title: title
        })} />
    );
}
