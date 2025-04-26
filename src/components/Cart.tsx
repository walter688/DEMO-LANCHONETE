import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, ChevronDown, ChevronUp } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
  const [isExpanded, setIsExpanded] = React.useState(false);

  const subtotal = getCartTotal();

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="w-full max-w-md bg-white h-full overflow-auto shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold">Seu Pedido</h2>
          <button 
            onClick={() => navigate('/')}
            className="p-1 rounded-full hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Empty Cart */}
        {cartItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Seu carrinho está vazio</h3>
            <p className="text-gray-500 mb-6">Parece que você ainda não adicionou nenhum item</p>
            <button 
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-red-800 text-white rounded-full hover:bg-red-700 transition-colors"
            >
              Ver Cardápio
            </button>
          </div>
        )}

        {/* Cart Items */}
        {cartItems.length > 0 && (
          <>
            <div className="px-6 py-4">
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex border-b pb-4">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="ml-4 flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <p className="text-gray-500 text-sm">R$ {item.price.toFixed(2)}</p>
                      
                      {item.specialInstructions && (
                        <p className="text-gray-500 text-xs italic mt-1">
                          "{item.specialInstructions}"
                        </p>
                      )}
                      
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center border rounded-md">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 hover:bg-gray-100"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="px-2">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 hover:bg-gray-100"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-medium">
                          R$ {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Optional: Promo Code */}
              <button 
                className="w-full flex justify-between items-center py-3 border-b"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                <span className="font-medium">Adicionar cupom</span>
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              
              {isExpanded && (
                <div className="py-4">
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Digite o código do cupom"
                      className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-1 focus:ring-red-700"
                    />
                    <button className="px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700">
                      Aplicar
                    </button>
                  </div>
                </div>
              )}
              
              {/* Order Summary */}
              <div className="mt-6">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="sticky bottom-0 px-6 py-4 bg-white border-t mt-4">
              <button 
                onClick={handleCheckout}
                className="w-full py-3 bg-red-800 text-white rounded-lg font-medium mb-3 hover:bg-red-700 transition-colors"
              >
                Continuar para Entrega
              </button>
              <button 
                onClick={clearCart}
                className="w-full py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Limpar Carrinho
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;