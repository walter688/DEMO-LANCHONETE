import React, { useState } from 'react';
import MenuItem from './MenuItem';
import FoodCategories from './FoodCategories';
import { menuItems } from '../data/menuData';
import { MenuItem as MenuItemType } from '../types';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter menu items based on active category and search query
  const filteredItems: MenuItemType[] = menuItems.filter(item => {
    // Filter by category
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    
    // Filter by search query
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.tags && item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-2">Nosso Cardápio</h2>
        <p className="text-gray-600 text-center mb-8">Descubra suas novas comidas favoritas</p>
        
        {/* Categories */}
        <FoodCategories 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
        
        {/* Menu Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-500 text-lg">Nenhum item encontrado. Tente outra categoria ou pesquisa.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;