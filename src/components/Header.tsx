import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { getItemsCount } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Pesquisando por:', searchQuery);
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <h1 
              onClick={() => navigate('/')}
              className="text-2xl font-bold text-red-800 cursor-pointer"
            >
              Tasty Bites
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <button onClick={() => scrollToSection('home')} className="font-medium hover:text-red-700 transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('menu')} className="font-medium hover:text-red-700 transition-colors">
              Cardápio
            </button>
            <button onClick={() => scrollToSection('specials')} className="font-medium hover:text-red-700 transition-colors">
              Promoções
            </button>
            <button onClick={() => scrollToSection('about')} className="font-medium hover:text-red-700 transition-colors">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="font-medium hover:text-red-700 transition-colors">
              Contato
            </button>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                placeholder="Buscar no cardápio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-transparent"
              />
              <Search 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
                size={18} 
              />
            </form>
          </div>

          {/* User and Cart */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => navigate('/admin')}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <User size={22} />
            </button>
            <button 
              onClick={() => navigate('/cart')}
              className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ShoppingBag size={22} />
              {getItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-700 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {getItemsCount()}
                </span>
              )}
            </button>
            <button 
              className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg mt-2 py-4 px-6 absolute w-full">
          <form onSubmit={handleSearch} className="relative mb-4">
            <input
              type="text"
              placeholder="Buscar no cardápio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-transparent"
            />
            <Search 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              size={18} 
            />
          </form>
          <nav className="flex flex-col space-y-3">
            <button onClick={() => scrollToSection('home')} className="font-medium hover:text-red-700 transition-colors py-2 border-b border-gray-100 text-left">
              Início
            </button>
            <button onClick={() => scrollToSection('menu')} className="font-medium hover:text-red-700 transition-colors py-2 border-b border-gray-100 text-left">
              Cardápio
            </button>
            <button onClick={() => scrollToSection('specials')} className="font-medium hover:text-red-700 transition-colors py-2 border-b border-gray-100 text-left">
              Promoções
            </button>
            <button onClick={() => scrollToSection('about')} className="font-medium hover:text-red-700 transition-colors py-2 border-b border-gray-100 text-left">
              Sobre
            </button>
            <button onClick={() => scrollToSection('contact')} className="font-medium hover:text-red-700 transition-colors py-2 text-left">
              Contato
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;