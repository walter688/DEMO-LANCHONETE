import React from 'react';
import { useStoreConfig } from '../../stores/useStoreConfig';

const StoreSettings: React.FC = () => {
  const { config, updateConfig, setIsOpen } = useStoreConfig();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold mb-4">Configurações da Loja</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Nome da Loja</label>
          <input
            type="text"
            value={config.name}
            onChange={(e) => updateConfig({ name: e.target.value })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Logo URL</label>
          <input
            type="text"
            value={config.logo}
            onChange={(e) => updateConfig({ logo: e.target.value })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Horário de Abertura</label>
          <input
            type="time"
            value={config.openingTime}
            onChange={(e) => updateConfig({ openingTime: e.target.value })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Horário de Fechamento</label>
          <input
            type="time"
            value={config.closingTime}
            onChange={(e) => updateConfig({ closingTime: e.target.value })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Valor Mínimo do Pedido</label>
          <input
            type="number"
            value={config.minimumOrderValue}
            onChange={(e) => updateConfig({ minimumOrderValue: Number(e.target.value) })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Taxa de Entrega</label>
          <input
            type="number"
            value={config.deliveryFee}
            onChange={(e) => updateConfig({ deliveryFee: Number(e.target.value) })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Distância Máxima de Entrega (km)</label>
          <input
            type="number"
            value={config.maxDeliveryDistance}
            onChange={(e) => updateConfig({ maxDeliveryDistance: Number(e.target.value) })}
            className="w-full p-2 border rounded-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Telefone</label>
          <input
            type="text"
            value={config.phone}
            onChange={(e) => updateConfig({ phone: e.target.value })}
            className="w-full p-2 border rounded-lg"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Endereço</label>
        <input
          type="text"
          value={config.address}
          onChange={(e) => updateConfig({ address: e.target.value })}
          className="w-full p-2 border rounded-lg"
        />
      </div>

      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={config.isOpen}
            onChange={(e) => setIsOpen(e.target.checked)}
            className="form-checkbox h-5 w-5 text-red-800"
          />
          <span>Loja Aberta</span>
        </label>
      </div>

      <button
        className="w-full py-3 bg-red-800 text-white rounded-lg hover:bg-red-700"
      >
        Salvar Alterações
      </button>
    </div>
  );
};

export default StoreSettings;