import React, { useState } from 'react';
import { useStoreConfig } from '../../stores/useStoreConfig';
import { Settings, Package, Clock, Users } from 'lucide-react';
import StoreSettings from './StoreSettings';
import ProductManager from './ProductManager';
import OrderManager from './OrderManager';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'settings' | 'products' | 'orders'>('settings');
  const { config } = useStoreConfig();

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Painel Administrativo</h1>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
              config.isOpen ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              <Clock className="w-4 h-4 mr-1" />
              {config.isOpen ? 'Aberto' : 'Fechado'}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex items-center px-4 py-2 rounded-lg ${
              activeTab === 'settings' 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Settings className="w-5 h-5 mr-2" />
            Configurações
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`flex items-center px-4 py-2 rounded-lg ${
              activeTab === 'products' 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Package className="w-5 h-5 mr-2" />
            Produtos
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center px-4 py-2 rounded-lg ${
              activeTab === 'orders' 
                ? 'bg-red-800 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Users className="w-5 h-5 mr-2" />
            Pedidos
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-6">
          {activeTab === 'settings' && <StoreSettings />}
          {activeTab === 'products' && <ProductManager />}
          {activeTab === 'orders' && <OrderManager />}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;