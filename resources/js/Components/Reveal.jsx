import { useScrollAnimation } from "../Hooks/useScrollAnimation";

const HIDDEN = {
    up: "translate-y-10",
    down: "-translate-y-10",
    left: "-translate-x-12",
    right: "translate-x-12",
    zoom: "scale-[0.94]",
    fade: "",
};

/**
 * Fait apparaître son contenu quand il entre dans l'écran.
 *
 * from : "up" (par défaut), "down", "left", "right", "zoom" ou "fade".
 * delay : décalage en millisecondes, pour faire arriver les cartes en cascade.
 *
 * Les animations sont coupées si l'utilisateur a choisi de les réduire
 * (règle globale dans app.css).
 */
export default function Reveal({ as: Tag = "div", from = "up", delay = 0, className = "", children, ...rest }) {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-[opacity,translate,scale,filter] duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] will-change-transform ${
                isVisible
                    ? "translate-x-0 translate-y-0 scale-100 opacity-100 blur-0"
                    : `${HIDDEN[from] ?? HIDDEN.up} opacity-0 blur-[3px]`
            } ${className}`}
            {...rest}
        >
            {children}
        </Tag>
    );
}
