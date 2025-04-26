import React from 'react';
import { menuItems } from '../data/menuData';
import { Clock, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const SpecialsSection: React.FC = () => {
  const { addToCart } = useCart();
  
  // Find popular items for the specials section
  const popularItems = menuItems.filter(item => item.popular).slice(0, 3);

  const handleAddToCart = (itemId: string) => {
    const item = menuItems.find(item => item.id === itemId);
    if (item) {
      addToCart({
        ...item,
        quantity: 1
      });
    }
  };

  return (
    <section id="specials" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Promoções do Dia</h2>
            <p className="text-gray-600">Nossos itens mais populares que os clientes adoram</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center">
            <Clock className="text-red-800 mr-2" size={20} />
            <span className="text-gray-600">Ofertas por Tempo Limitado</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-56 object-cover" 
                />
                <div className="absolute top-4 right-4 bg-red-700 text-white px-3 py-1 rounded-full font-medium text-sm flex items-center">
                  <Tag size={14} className="mr-1" />
                  Promoção
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-red-800">R$ {item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddToCart(item.id)}
                    className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Pedir Agora
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialsSection;