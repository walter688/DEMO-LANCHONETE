export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  tags?: string[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  specialInstructions?: string;
}

export type FoodCategory = {
  id: string;
  name: string;
  icon: string;
};

export interface Address {
  id: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface StoreConfig {
  id: string;
  name: string;
  logo: string;
  isOpen: boolean;
  openingTime: string;
  closingTime: string;
  minimumOrderValue: number;
  deliveryFee: number;
  maxDeliveryDistance: number;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'preparing' | 'delivering' | 'completed' | 'cancelled';
  address: Address;
  paymentMethod: 'credit' | 'debit' | 'pix' | 'cash';
  createdAt: Date;
}