import { Check, Crosshair, Move, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/*
|--------------------------------------------------------------------------
| Recadrage du logo
|--------------------------------------------------------------------------
| Le logo s'affiche partout dans un disque blanc. Ici, l'administrateur voit
| ce disque, déplace le logo à la souris (ou au doigt, ou avec les flèches du
| clavier) et règle le zoom. À l'ouverture, le logo est déjà centré sur son
| dessin réel (sans les marges transparentes ni le fond uni).
| La validation produit une image PNG carrée de 1024 px, prête à l'envoi.
*/

const VIEW = 288; // Taille de la zone de recadrage à l'écran (px)
const OUTPUT = 1024; // Taille de l'image produite (px)
const MIN_ZOOM = 0.3;
const MAX_ZOOM = 5;

export default function LogoCropper({ src, onCancel, onConfirm }) {
    const [image, setImage] = useState(null);
    const [failed, setFailed] = useState(false);
    const [zoom, setZoom] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [saving, setSaving] = useState(false);
    const drag = useRef(null);
    const auto = useRef({ zoom: 1, offset: { x: 0, y: 0 } });

    /* Chargement de l'image puis centrage automatique */
    useEffect(() => {
        let active = true;
        const img = new Image();

        img.onload = () => {
            if (!active) return;

            const width = img.naturalWidth || 512;
            const height = img.naturalHeight || 512;
            const loaded = { img, width, height };
            const fit = autoFit(loaded);

            auto.current = fit;
            setImage(loaded);
            setZoom(fit.zoom);
            setOffset(fit.offset);
        };

        img.onerror = () => active && setFailed(true);
        img.src = src;

        return () => {
            active = false;
        };
    }, [src]);

    /* Fermeture avec Échap */
    useEffect(() => {
        const onKey = (event) => event.key === "Escape" && onCancel();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [onCancel]);

    const scale = image ? (VIEW / Math.max(image.width, image.height)) * zoom : 1;

    const changeZoom = useCallback(
        (next) => {
            const value = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, next));
            const ratio = value / zoom;
            // On zoome autour du centre du cercle : le point visé reste au milieu.
            setOffset((o) => ({ x: o.x * ratio, y: o.y * ratio }));
            setZoom(value);
        },
        [zoom],
    );

    const onPointerDown = (event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, y: event.clientY, start: offset };
    };

    const onPointerMove = (event) => {
        if (!drag.current) return;
        const { x, y, start } = drag.current;
        setOffset({ x: start.x + event.clientX - x, y: start.y + event.clientY - y });
    };

    const onPointerUp = () => {
        drag.current = null;
    };

    const onKeyDown = (event) => {
        const step = event.shiftKey ? 10 : 1;
        const moves = {
            ArrowLeft: [-step, 0],
            ArrowRight: [step, 0],
            ArrowUp: [0, -step],
            ArrowDown: [0, step],
        };

        if (moves[event.key]) {
            event.preventDefault();
            const [dx, dy] = moves[event.key];
            setOffset((o) => ({ x: o.x + dx, y: o.y + dy }));
        } else if (event.key === "+" || event.key === "=") {
            event.preventDefault();
            changeZoom(zoom * 1.05);
        } else if (event.key === "-") {
            event.preventDefault();
            changeZoom(zoom / 1.05);
        }
    };

    const recenter = () => {
        setZoom(auto.current.zoom);
        setOffset(auto.current.offset);
    };

    const confirm = () => {
        if (!image) return;
        setSaving(true);

        const canvas = document.createElement("canvas");
        canvas.width = OUTPUT;
        canvas.height = OUTPUT;
        const ctx = canvas.getContext("2d");
        const k = OUTPUT / VIEW;
        const w = image.width * scale * k;
        const h = image.height * scale * k;

        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(image.img, (VIEW / 2 + offset.x) * k - w / 2, (VIEW / 2 + offset.y) * k - h / 2, w, h);

        canvas.toBlob((blob) => {
            setSaving(false);

            if (!blob) {
                setFailed(true);
                return;
            }

            onConfirm(new File([blob], "logo.png", { type: "image/png" }));
        }, "image/png");
    };

    const w = image ? image.width * scale : 0;
    const h = image ? image.height * scale : 0;

    return (
        <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logo-cropper-title"
            onClick={(event) => event.target === event.currentTarget && onCancel()}
        >
            <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h2 id="logo-cropper-title" className="text-lg font-bold text-slate-900">
                            Recadrer le logo
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Faites glisser le logo pour le placer au centre du cercle, puis ajustez le zoom.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                        aria-label="Fermer"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="mt-6 flex justify-center">
                    {failed ? (
                        <p className="flex h-72 items-center px-6 text-center text-sm font-medium text-red-600">
                            Cette image ne peut pas être recadrée. Essayez avec un fichier PNG ou JPG.
                        </p>
                    ) : (
                        <div
                            tabIndex={0}
                            role="application"
                            aria-label="Zone de recadrage : flèches pour déplacer, plus et moins pour zoomer"
                            onPointerDown={onPointerDown}
                            onPointerMove={onPointerMove}
                            onPointerUp={onPointerUp}
                            onPointerCancel={onPointerUp}
                            onKeyDown={onKeyDown}
                            className="relative cursor-grab touch-none select-none overflow-hidden rounded-2xl bg-slate-200 outline-none focus-visible:ring-4 focus-visible:ring-blue-200 active:cursor-grabbing"
                            style={{ width: VIEW, height: VIEW }}
                        >
                            {/* Disque blanc, comme sur le site */}
                            <div className="absolute inset-0 rounded-full bg-white" />

                            {image && (
                                <img
                                    src={src}
                                    alt=""
                                    draggable={false}
                                    className="pointer-events-none absolute max-w-none"
                                    style={{
                                        width: w,
                                        height: h,
                                        left: VIEW / 2 + offset.x - w / 2,
                                        top: VIEW / 2 + offset.y - h / 2,
                                    }}
                                />
                            )}

                            {/* Voile hors du cercle et repères du centre */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-white"
                                style={{ boxShadow: `0 0 0 ${VIEW}px rgba(15, 23, 42, 0.55)` }}
                            />
                            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-blue-500/30" />
                            <div aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-blue-500/30" />
                        </div>
                    )}
                </div>

                {!failed && (
                    <>
                        <div className="mt-6 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => changeZoom(zoom / 1.15)}
                                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
                                aria-label="Dézoomer"
                            >
                                <ZoomOut size={18} />
                            </button>

                            <input
                                type="range"
                                min={MIN_ZOOM}
                                max={MAX_ZOOM}
                                step="0.01"
                                value={zoom}
                                onChange={(event) => changeZoom(Number(event.target.value))}
                                className="w-full accent-blue-600"
                                aria-label="Zoom"
                            />

                            <button
                                type="button"
                                onClick={() => changeZoom(zoom * 1.15)}
                                className="rounded-xl p-2 text-slate-500 hover:bg-slate-100"
                                aria-label="Zoomer"
                            >
                                <ZoomIn size={18} />
                            </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-3 text-xs text-slate-500">
                            <span className="inline-flex items-center gap-1.5">
                                <Move size={14} />
                                Glisser pour déplacer
                            </span>

                            <button
                                type="button"
                                onClick={recenter}
                                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800"
                            >
                                <Crosshair size={14} />
                                Centrer automatiquement
                            </button>
                        </div>
                    </>
                )}

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        onClick={confirm}
                        disabled={!image || failed || saving}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        <Check size={17} />
                        Valider le recadrage
                    </button>
                </div>
            </div>
        </div>
    );
}

/**
 * Cherche le dessin réel du logo (sans marges transparentes ni fond uni) et renvoie
 * le zoom et le décalage qui le placent au centre du cercle, en le remplissant.
 */
function autoFit({ img, width, height }) {
    const fallback = { zoom: 1, offset: { x: 0, y: 0 } };

    try {
        const size = 400;
        const ratio = size / Math.max(width, height);
        const cw = Math.max(1, Math.round(width * ratio));
        const ch = Math.max(1, Math.round(height * ratio));
        const canvas = document.createElement("canvas");
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, cw, ch);
        const { data } = ctx.getImageData(0, 0, cw, ch);

        /*
         * Fond à ignorer : la couleur des quatre coins, s'ils sont opaques (logo
         * posé sur un carré blanc, par exemple). Si les coins sont transparents,
         * tout ce qui est visible compte, y compris un disque blanc qui fait
         * partie du badge.
         */
        const pixel = (x, y) => data.slice((y * cw + x) * 4, (y * cw + x) * 4 + 4);
        const corners = [pixel(0, 0), pixel(cw - 1, 0), pixel(0, ch - 1), pixel(cw - 1, ch - 1)];
        const background = corners.every((c) => c[3] > 24)
            ? [0, 1, 2].map((k) => corners.reduce((sum, c) => sum + c[k], 0) / 4)
            : null;

        let minX = cw;
        let minY = ch;
        let maxX = -1;
        let maxY = -1;

        for (let y = 0; y < ch; y++) {
            for (let x = 0; x < cw; x++) {
                const i = (y * cw + x) * 4;
                const visible = data[i + 3] > 24;
                const isBackground =
                    background &&
                    Math.abs(data[i] - background[0]) + Math.abs(data[i + 1] - background[1]) + Math.abs(data[i + 2] - background[2]) < 40;

                if (visible && !isBackground) {
                    if (x < minX) minX = x;
                    if (x > maxX) maxX = x;
                    if (y < minY) minY = y;
                    if (y > maxY) maxY = y;
                }
            }
        }

        if (maxX < 0) return fallback;

        // Boîte du dessin, en pixels de l'image d'origine
        const box = {
            x: minX / ratio,
            y: minY / ratio,
            width: (maxX - minX + 1) / ratio,
            height: (maxY - minY + 1) / ratio,
        };

        const base = VIEW / Math.max(width, height);
        const zoom = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, (VIEW * 0.98) / (Math.max(box.width, box.height) * base)));
        const s = base * zoom;

        // Décalage qui amène le centre du dessin au centre du cercle
        return {
            zoom,
            offset: {
                x: (width / 2 - (box.x + box.width / 2)) * s,
                y: (height / 2 - (box.y + box.height / 2)) * s,
            },
        };
    } catch {
        return fallback;
    }
}
