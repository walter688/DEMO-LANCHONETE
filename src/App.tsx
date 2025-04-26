import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import SpecialsSection from './components/SpecialsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import AdminPanel from './components/Admin/AdminPanel';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <Router>
      <CartProvider>
        <Routes>
          <Route path="/" element={
            <div className="min-h-screen bg-white">
              <Header />
              <Hero />
              <SpecialsSection />
              <MenuSection />
              <AboutSection />
              <ContactSection />
              <Footer />
            </div>
          } />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </CartProvider>
    </Router>
  );
}

export default App;