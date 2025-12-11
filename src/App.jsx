import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AnnouncementBar from './components/AnnouncementBar';
import ConsoleLogger from './components/debug/ConsoleLogger';
import WhatsAppPopup from './components/WhatsAppPopup';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';

// Simple ScrollToTop component
function ScrollToTopWrapper() {
    const [pathname, setPathname] = React.useState(window.location.pathname);

    React.useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}


function App() {
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Note: Header and Footer are inside pages or global? 
    // Usually Header/Footer are global. In my HomePage refactor I removed them, 
    // but ProductPage has them included. 
    // Let's keep Header/Footer global in App.jsx and remove them from ProductPage 
    // to avoid duplication/mounting issues, OR keep them in pages if they differ.
    // Looking at ProductPage I added Header/Footer there.
    // Looking at HomePage refactor, I OMITTED Header/Footer.
    // So I should put Header/Footer in App.jsx.

    return (
        <Router>
            {/* We need a scroll to top behavior on route change */}
            <ScrollToTopWrapper />

            <div className="min-h-screen bg-page text-text-main font-body selection:bg-accent selection:text-black flex flex-col">
                <ConsoleLogger />
                <WhatsAppPopup />
                <AnnouncementBar />

                {/* Header is always visible */}
                <Header onOpenCart={() => setIsCartOpen(true)} />

                <CartDrawer
                    isOpen={isCartOpen}
                    onClose={() => setIsCartOpen(false)}
                />

                <main className="flex-grow">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/product/:id" element={<ProductPage />} />
                    </Routes>
                </main>

                <Footer />
            </div>
        </Router>
    );
}

export default App;
