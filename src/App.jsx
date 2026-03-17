import { useState, useCallback } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CartSidebar from './components/CartSidebar';
import Toast from './components/Toast';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

export const App = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', key: 0 });

  const showToast = useCallback((message) => {
    setToast({ message, key: Date.now() });
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header onCartClick={() => setCartOpen(true)} />
      <CartSidebar
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onToast={showToast}
      />

      <Routes>
        <Route path="/" element={<Home onToast={showToast} />} />
        <Route path="/nosotros" element={<About />} />
        <Route path="/productos" element={<Products onToast={showToast} />} />
        <Route path="/contacto" element={<Contact />} />
      </Routes>

      <Footer />

      <Toast
        key={toast.key}
        message={toast.message}
        onClose={() => setToast({ message: '', key: 0 })}
      />
    </BrowserRouter>
  );
};