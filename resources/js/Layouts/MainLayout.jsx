import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/ScrollToTop';
import PageMeta from '../Components/PageMeta';
import { t } from "../lib/i18n";

export default function MainLayout({ children }) {
    return (
        <div className="site flex min-h-screen flex-col bg-white">
            <PageMeta />

            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-2.5 focus:font-semibold focus:text-blue-800 focus:shadow-lg"
            >
                {t("Aller au contenu")}
            </a>

            <Navbar />

            <main id="contenu" className="flex-1">
                {children}
            </main>

            <Footer />

            <ScrollToTop />
        </div>
    );
}
