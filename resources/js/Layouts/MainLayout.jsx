import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/ScrollToTop';
import PageMeta from '../Components/PageMeta';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-white">
            <PageMeta />

            <a
                href="#contenu"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-blue-700 focus:shadow-lg"
            >
                Aller au contenu
            </a>

            <Navbar />

            <main id="contenu">
                {children}
            </main>

            <Footer />

            <ScrollToTop />
        </div>
    );
}