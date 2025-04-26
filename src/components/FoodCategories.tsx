import React from 'react';
import { categories } from '../data/menuData';
import { Utensils, Coffee, Pizza, Merge as Burger, Salad, IceCream, GlassWater, Sandwich, Rotate3D as Potato, Cake, RotateCw } from 'lucide-react';

interface FoodCategoriesProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const FoodCategories: React.FC<FoodCategoriesProps> = ({ 
  activeCategory, 
  setActiveCategory 
}) => {
  // Map category icons to Lucide components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'burger':
        return <Burger size={24} />;
      case 'sandwich':
        return <Sandwich size={24} />;
      case 'potato':
        return <Potato size={24} />;
      case 'glass':
        return <GlassWater size={24} />;
      case 'cake':
        return <Cake size={24} />;
      case 'utensils':
        return <Utensils size={24} />;
      default:
        return <Pizza size={24} />;
    }
  };

  return (
    <div className="w-full overflow-x-auto py-4 mb-8">
      <div className="flex space-x-2 min-w-max px-4 md:px-0 md:justify-center">
        <button
          onClick={() => setActiveCategory('all')}
          className={`flex flex-col items-center px-5 py-3 rounded-lg transition-all duration-300 ${
            activeCategory === 'all' 
              ? 'bg-red-700 text-white' 
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <RotateCw size={24} className="mb-2" />
          <span className="text-sm font-medium">All</span>
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`flex flex-col items-center px-5 py-3 rounded-lg transition-all duration-300 ${
              activeCategory === category.id 
                ? 'bg-red-700 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="mb-2">{getIcon(category.icon)}</span>
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default FoodCategories;