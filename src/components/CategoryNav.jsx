import React from 'react';

const categories = ["All", "Fresh Fruits", "Leafy Vegetables", "Ready to Cook", "Exotics"];

const CategoryNav = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Explore Categories</h2>
      <div className="flex overflow-x-auto pb-4 hide-scrollbar gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 shadow-sm ${
              selectedCategory === category
                ? 'bg-pluckk-green text-white ring-2 ring-offset-2 ring-pluckk-green'
                : 'bg-white text-gray-600 hover:bg-green-50 hover:text-pluckk-green border border-gray-200'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryNav;
