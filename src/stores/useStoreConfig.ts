import { create } from 'zustand';
import { StoreConfig } from '../types';

interface StoreConfigState {
  config: StoreConfig;
  isLoading: boolean;
  updateConfig: (config: Partial<StoreConfig>) => void;
  setIsOpen: (isOpen: boolean) => void;
}

const defaultConfig: StoreConfig = {
  id: '1',
  name: 'Tasty Bites',
  logo: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg',
  isOpen: true,
  openingTime: '11:00',
  closingTime: '23:00',
  minimumOrderValue: 20,
  deliveryFee: 7.90,
  maxDeliveryDistance: 5,
  phone: '(11) 99999-9999',
  address: 'Rua Principal, 123 - Centro, São Paulo'
};

export const useStoreConfig = create<StoreConfigState>((set) => ({
  config: defaultConfig,
  isLoading: false,
  updateConfig: (newConfig) => 
    set((state) => ({ config: { ...state.config, ...newConfig } })),
  setIsOpen: (isOpen) => 
    set((state) => ({ config: { ...state.config, isOpen } }))
}));