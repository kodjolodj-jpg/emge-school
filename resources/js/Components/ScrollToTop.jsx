import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { t } from "../lib/i18n";

export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 400);
        };

        window.addEventListener('scroll', handleScroll);

        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label={t("Retour en haut de la page")}
            title={t("Retour en haut")}
            className={`
                fixed bottom-6 right-6 z-50
                flex h-12 w-12 items-center justify-center
                rounded-full
                bg-blue-600 text-white
                shadow-lg
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-blue-700
                hover:shadow-xl
                focus:outline-none
                focus:ring-4
                focus:ring-blue-200
                ${
                    isVisible
                        ? 'translate-y-0 opacity-100'
                        : 'pointer-events-none translate-y-4 opacity-0'
                }
            `}
        >
            <ArrowUp size={22} strokeWidth={2.5} />
        </button>
    );
}