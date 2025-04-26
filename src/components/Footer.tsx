import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Tasty Bites</h3>
            <p className="text-gray-400 mb-4">
              Servindo comida deliciosa e de alta qualidade desde 2010. Feito com ingredientes premium e carinho.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Início</a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-white transition-colors">Cardápio</a>
              </li>
              <li>
                <a href="#specials" className="text-gray-400 hover:text-white transition-colors">Promoções</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Sobre Nós</a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">Contato</a>
              </li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={18} className="text-red-500 mr-2 mt-0.5" />
                <span className="text-gray-400">Rua Principal, 123 - Centro, São Paulo</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-red-500 mr-2" />
                <span className="text-gray-400">(11) 99999-9999</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-red-500 mr-2" />
                <span className="text-gray-400">contato@tastybites.com.br</span>
              </li>
              <li className="flex items-start">
                <Clock size={18} className="text-red-500 mr-2 mt-0.5" />
                <div className="text-gray-400">
                  <div>Seg-Qui: 11h - 22h</div>
                  <div>Sex-Sáb: 11h - 23h</div>
                  <div>Domingo: 12h - 21h</div>
                </div>
              </li>
            </ul>
          </div>
          
          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Inscreva-se para receber ofertas especiais e novidades!
            </p>
            <form className="mb-4">
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Seu e-mail" 
                  className="px-4 py-2 w-full bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-red-700 text-gray-200"
                />
                <button
                  type="submit"
                  className="bg-red-800 text-white px-4 py-2 rounded-r-lg hover:bg-red-700 transition-colors"
                >
                  Enviar
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Tasty Bites. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;