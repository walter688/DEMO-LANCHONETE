import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { MenuItem as MenuItemType, CartItem } from '../types';
import { useCart } from '../context/CartContext';

interface MenuItemProps {
  item: MenuItemType;
}

const MenuItem: React.FC<MenuItemProps> = ({ item }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [showOptions, setShowOptions] = useState(false);

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      ...item,
      quantity,
      specialInstructions: specialInstructions.trim() || undefined
    };
    
    addToCart(cartItem);
    // Reset after adding to cart
    setQuantity(1);
    setSpecialInstructions('');
    setShowOptions(false);
  };

  const incrementQuantity = () => {
    setQuantity(prev => Math.min(prev + 1, 10));
  };

  const decrementQuantity = () => {
    setQuantity(prev => Math.max(prev - 1, 1));
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110" 
        />
        {item.popular && (
          <div className="absolute top-3 right-3 bg-amber-400 text-white text-xs font-bold px-2 py-1 rounded-full">
            Popular
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
        
        <div className="flex justify-between items-center mb-3">
          <span className="text-lg font-bold text-red-800">${item.price.toFixed(2)}</span>
          
          {!showOptions ? (
            <button 
              onClick={() => setShowOptions(true)}
              className="px-3 py-1.5 bg-red-800 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={decrementQuantity}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="font-medium text-sm w-5 text-center">{quantity}</span>
              <button 
                onClick={incrementQuantity}
                className="p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
          )}
        </div>
        
        {showOptions && (
          <div className="mt-3 border-t pt-3">
            <label className="block text-sm text-gray-700 mb-1">
              Special Instructions:
            </label>
            <textarea
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="Any special requests..."
              className="w-full text-sm border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-1 focus:ring-red-700"
              rows={2}
            />
            <div className="flex justify-between">
              <button 
                onClick={() => setShowOptions(false)}
                className="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleAddToCart}
                className="px-3 py-1 bg-red-800 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        )}
        
        {item.tags && (
          <div className="flex flex-wrap gap-1 mt-2">
            {item.tags.map(tag => (
              <span 
                key={tag} 
                className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenuItem;