import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative h-screen min-h-[600px] max-h-[800px] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url(https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)', 
          filter: 'brightness(0.6)'
        }}
      ></div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fadeIn">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Comida Deliciosa<br />Entregue <span className="text-amber-400">Na Sua Casa</span>
          </h1>
          <p className="text-lg md:text-xl text-white mb-10 max-w-2xl mx-auto">
            Experimente nossos hambúrgueres suculentos, acompanhamentos crocantes e bebidas refrescantes, feitos com ingredientes premium e entregues com cuidado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToMenu}
              className="px-8 py-3 bg-red-800 hover:bg-red-700 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Pedir Agora
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-medium rounded-full hover:bg-white hover:text-red-800 transition-all duration-300">
              Ver Cardápio
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce">
        <button 
          onClick={scrollToMenu}
          className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
        >
          <ChevronDown size={24} />
        </button>
      </div>
    </div>
  );
};

export default Hero;