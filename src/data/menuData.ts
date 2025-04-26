import { FoodCategory, MenuItem } from '../types';

export const categories: FoodCategory[] = [
  { id: 'burgers', name: 'Hambúrgueres', icon: 'burger' },
  { id: 'sandwiches', name: 'Sanduíches', icon: 'sandwich' },
  { id: 'sides', name: 'Acompanhamentos', icon: 'potato' },
  { id: 'drinks', name: 'Bebidas', icon: 'glass' },
  { id: 'desserts', name: 'Sobremesas', icon: 'cake' },
  { id: 'combos', name: 'Combos', icon: 'utensils' }
];

export const menuItems: MenuItem[] = [
  {
    id: 'classic-burger',
    name: 'Hambúrguer Clássico',
    description: 'Hambúrguer de carne, alface, tomate, queijo e nosso molho especial.',
    price: 32.90,
    image: 'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'burgers',
    popular: true,
    tags: ['mais vendido', 'carne']
  },
  {
    id: 'double-deluxe',
    name: 'Duplo Deluxe',
    description: 'Dois hambúrgueres, bacon, queijo duplo, alface, tomate e nosso molho especial.',
    price: 42.90,
    image: 'https://images.pexels.com/photos/2983098/pexels-photo-2983098.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'burgers',
    tags: ['carne', 'bacon']
  },
  {
    id: 'veggie-burger',
    name: 'Veggie Dream',
    description: 'Hambúrguer vegetal, abacate, legumes grelhados e maionese vegana.',
    price: 36.90,
    image: 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'burgers',
    tags: ['vegetariano', 'saudável']
  },
  {
    id: 'chicken-sandwich',
    name: 'Frango Crocante',
    description: 'Peito de frango empanado, alface, maionese e picles no pão brioche.',
    price: 34.90,
    image: 'https://images.pexels.com/photos/5474836/pexels-photo-5474836.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'sandwiches',
    popular: true,
    tags: ['frango', 'crocante']
  },
  {
    id: 'club-sandwich',
    name: 'Club Supreme',
    description: 'Três camadas com peito de peru, bacon, alface, tomate e maionese no pão torrado.',
    price: 38.90,
    image: 'https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'sandwiches',
    tags: ['peru', 'bacon']
  },
  {
    id: 'french-fries',
    name: 'Batata Frita',
    description: 'Batatas crocantes temperadas com nossa mistura especial de sal.',
    price: 14.90,
    image: 'https://images.pexels.com/photos/1893555/pexels-photo-1893555.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'sides',
    popular: true,
    tags: ['crocante', 'clássico']
  },
  {
    id: 'onion-rings',
    name: 'Anéis de Cebola',
    description: 'Anéis de cebola empanados e crocantes servidos com molho especial.',
    price: 16.90,
    image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'sides',
    tags: ['crocante', 'vegetariano']
  },
  {
    id: 'soda',
    name: 'Refrigerante',
    description: 'Seu refrigerante favorito com refil grátis.',
    price: 8.90,
    image: 'https://images.pexels.com/photos/2983100/pexels-photo-2983100.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'drinks',
    tags: ['gelado']
  },
  {
    id: 'milkshake',
    name: 'Milkshake Cremoso',
    description: 'Milkshake batido na hora nos sabores chocolate, baunilha ou morango.',
    price: 16.90,
    image: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'drinks',
    popular: true,
    tags: ['gelado', 'sobremesa']
  },
  {
    id: 'chocolate-cake',
    name: 'Bolo de Chocolate',
    description: 'Bolo de chocolate com cobertura de brigadeiro.',
    price: 18.90,
    image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'desserts',
    tags: ['chocolate', 'doce']
  },
  {
    id: 'combo-burger',
    name: 'Combo Hambúrguer',
    description: 'Hambúrguer clássico com batatas fritas e bebida.',
    price: 48.90,
    image: 'https://images.pexels.com/photos/1600727/pexels-photo-1600727.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'combos',
    popular: true,
    tags: ['promoção', 'refeição']
  }
];