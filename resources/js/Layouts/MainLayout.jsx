import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ScrollToTop from '../Components/ScrollToTop';

export default function MainLayout({ children }) {
    return (
        <div className="min-h-screen bg-white">
            <Navbar />

            <main>
                {children}
            </main>

            <Footer />

            <ScrollToTop />
        </div>
    );
}