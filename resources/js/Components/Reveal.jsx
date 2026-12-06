import { useScrollAnimation } from "../Hooks/useScrollAnimation";

/**
 * Fait apparaître doucement son contenu quand il entre dans l'écran.
 * Respecte "réduire les animations" grâce aux règles globales de app.css.
 */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
    const { ref, isVisible } = useScrollAnimation();

    return (
        <Tag
            ref={ref}
            style={{ transitionDelay: `${delay}ms` }}
            className={`transition-all duration-700 ease-out ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            } ${className}`}
            {...rest}
        >
            {children}
        </Tag>
    );
}
