import React from 'react';
import { Search, ShoppingCart, MapPin } from 'lucide-react';

const Header = ({ location, setIsCartOpen, cartItemCount, searchQuery, setSearchQuery }) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b shadow-sm border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Location */}
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0 flex items-center cursor-pointer">
              <span className="text-2xl font-black tracking-tight text-pluckk-green">
                FreshCut O3<span className="text-green-400">.</span>
              </span>
            </div>
            
            {location && (
              <div className="hidden sm:flex items-center text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                <MapPin className="w-4 h-4 mr-1.5 text-pluckk-green" />
                <span className="font-medium">{location}</span>
              </div>
            )}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-pluckk-green focus:border-pluckk-green sm:text-sm transition-colors duration-200"
                placeholder="Search for fresh fruits, veggies (e.g. Seb, Palak)..."
              />
            </div>
          </div>

          {/* Right section: Cart */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-600 hover:text-pluckk-green transition-colors duration-200"
              aria-label="Cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-pluckk-green rounded-full shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
