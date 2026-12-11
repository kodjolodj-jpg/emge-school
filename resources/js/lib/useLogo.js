import { useEffect, useState } from "react";
import { usePage } from "@inertiajs/react";

import { logoUrl } from "./logo";

/*
|--------------------------------------------------------------------------
| Logo recentré
|--------------------------------------------------------------------------
| Un SVG envoyé dans les Paramètres a souvent des marges inégales : le dessin
| paraît alors décalé dans les cadres ronds. On mesure le dessin réel (sans
| le rectangle de fond blanc éventuel) et on recadre le SVG en carré centré sur lui.
| Le résultat est gardé en mémoire pour toute la visite.
*/

const SVG_NS = "http://www.w3.org/2000/svg";
const SHAPES = "path, circle, ellipse, rect, polygon, polyline, line, text, image, use";
const cache = new Map();

export function useLogo() {
    const { settings = {} } = usePage().props;
    const src = logoUrl(settings);
    const [url, setUrl] = useState(() => cache.get(src) ?? src);

    useEffect(() => {
        if (!/\.svg($|\?)/i.test(src)) {
            setUrl(src);
            return;
        }

        let active = true;
        const pending = cache.get(src) ?? centerSvg(src).catch(() => src);

        Promise.resolve(pending)
            .then((centered) => {
                cache.set(src, centered);
                if (active) setUrl(centered);
            })
            .catch(() => setUrl(src));

        return () => {
            active = false;
        };
    }, [src]);

    return url;
}

async function centerSvg(src) {
    const text = await (await fetch(src)).text();
    const doc = new DOMParser().parseFromString(text, "image/svg+xml");
    const root = doc.documentElement;

    if (root.localName !== "svg" || root.namespaceURI !== SVG_NS) {
        return src;
    }

    const svg = document.importNode(root, true);
    svg.setAttribute("width", "600");
    svg.setAttribute("height", "600");
    svg.style.cssText = "position:absolute;left:-10000px;top:0;visibility:hidden;pointer-events:none";
    document.body.appendChild(svg);

    try {
        const box = drawingBox(svg);

        if (!box) {
            return src;
        }

        const size = Math.max(box.width, box.height) * 1.02;
        const x = box.x + box.width / 2 - size / 2;
        const y = box.y + box.height / 2 - size / 2;

        svg.setAttribute("viewBox", `${x} ${y} ${size} ${size}`);
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
        svg.setAttribute("width", "512");
        svg.setAttribute("height", "512");
        svg.removeAttribute("style");

        const blob = new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" });
        return URL.createObjectURL(blob);
    } finally {
        svg.remove();
    }
}

/** Boîte englobante du dessin, dans les coordonnées du SVG, sans les grands fonds blancs. */
function drawingBox(svg) {
    const ctm = svg.getScreenCTM();

    if (!ctm) {
        return null;
    }

    const inverse = ctm.inverse();
    const area = svg.getBoundingClientRect();
    const toUser = (px, py) => new DOMPoint(px, py).matrixTransform(inverse);
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const shape of svg.querySelectorAll(SHAPES)) {
        if (shape.closest("defs, clipPath, mask, symbol, pattern")) {
            continue;
        }

        const rect = shape.getBoundingClientRect();

        if (!rect.width && !rect.height) {
            continue;
        }

        if (isBackground(shape, rect, area)) {
            continue;
        }

        const a = toUser(rect.left, rect.top);
        const b = toUser(rect.right, rect.bottom);
        minX = Math.min(minX, a.x, b.x);
        minY = Math.min(minY, a.y, b.y);
        maxX = Math.max(maxX, a.x, b.x);
        maxY = Math.max(maxY, a.y, b.y);
    }

    return Number.isFinite(minX) ? { x: minX, y: minY, width: maxX - minX, height: maxY - minY } : null;
}

/**
 * Rectangle blanc sans contour qui couvre la moitié du dessin ou plus : c'est un fond.
 * Un disque ou une ellipse blanche, lui, fait partie d'un logo en forme de badge
 * et sert justement de repère pour le centrage : on le garde.
 */
function isBackground(shape, rect, area) {
    if (shape.localName !== "rect") {
        return false;
    }

    const style = getComputedStyle(shape);
    const white = /^(rgb\(255, 255, 255\)|#fff(fff)?|white)$/i.test(style.fill);
    const noStroke = style.stroke === "none" || style.strokeWidth === "0px";

    return white && noStroke && rect.width * rect.height >= area.width * area.height * 0.5;
}
