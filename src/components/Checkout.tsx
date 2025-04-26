import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useStoreConfig } from '../stores/useStoreConfig';
import { CreditCard, Wallet, QrCode, BanknoteIcon } from 'lucide-react';
import AddressForm from './AddressForm';
import { Address } from '../types';

const Checkout: React.FC = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { config } = useStoreConfig();
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'credit' | 'debit' | 'pix' | 'cash'>('credit');
  const [isAddressFormOpen, setIsAddressFormOpen] = useState(false);

  const subtotal = getCartTotal();
  const deliveryFee = config.deliveryFee;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      alert('Por favor, selecione um endereço de entrega');
      return;
    }

    // Here you would integrate with your backend to create the order
    const order = {
      items: cartItems,
      total,
      address: selectedAddress,
      paymentMethod,
      status: 'pending',
      createdAt: new Date()
    };

    console.log('Pedido criado:', order);
    clearCart();
    // Redirect to order confirmation
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-8">Finalizar Pedido</h1>

        {/* Delivery Address */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Endereço de Entrega</h2>
          {selectedAddress ? (
            <div className="mb-4">
              <p>{selectedAddress.street}, {selectedAddress.number}</p>
              {selectedAddress.complement && <p>{selectedAddress.complement}</p>}
              <p>{selectedAddress.neighborhood}</p>
              <p>{selectedAddress.city}, {selectedAddress.state}</p>
              <p>{selectedAddress.zipCode}</p>
              <button 
                onClick={() => setIsAddressFormOpen(true)}
                className="text-red-800 hover:text-red-700 mt-2"
              >
                Alterar endereço
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAddressFormOpen(true)}
              className="w-full py-3 bg-red-800 text-white rounded-lg hover:bg-red-700"
            >
              Adicionar endereço
            </button>
          )}
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Forma de Pagamento</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setPaymentMethod('credit')}
              className={`p-4 border rounded-lg flex items-center ${
                paymentMethod === 'credit' ? 'border-red-800 bg-red-50' : 'border-gray-200'
              }`}
            >
              <CreditCard className="mr-2" />
              Cartão de Crédito
            </button>
            <button
              onClick={() => setPaymentMethod('debit')}
              className={`p-4 border rounded-lg flex items-center ${
                paymentMethod === 'debit' ? 'border-red-800 bg-red-50' : 'border-gray-200'
              }`}
            >
              <Wallet className="mr-2" />
              Cartão de Débito
            </button>
            <button
              onClick={() => setPaymentMethod('pix')}
              className={`p-4 border rounded-lg flex items-center ${
                paymentMethod === 'pix' ? 'border-red-800 bg-red-50' : 'border-gray-200'
              }`}
            >
              <QrCode className="mr-2" />
              PIX
            </button>
            <button
              onClick={() => setPaymentMethod('cash')}
              className={`p-4 border rounded-lg flex items-center ${
                paymentMethod === 'cash' ? 'border-red-800 bg-red-50' : 'border-gray-200'
              }`}
            >
              <BanknoteIcon className="mr-2" />
              Dinheiro
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Resumo do Pedido</h2>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxa de entrega</span>
              <span>R$ {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>R$ {total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          disabled={!selectedAddress}
          className="w-full py-4 bg-red-800 text-white rounded-lg font-medium hover:bg-red-700 disabled:bg-gray-400"
        >
          Finalizar Pedido
        </button>
      </div>

      {/* Address Form Modal */}
      {isAddressFormOpen && (
        <AddressForm
          onClose={() => setIsAddressFormOpen(false)}
          onSave={(address) => {
            setSelectedAddress(address);
            setIsAddressFormOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default Checkout;