import React from 'react';
import { Plus, Minus } from 'lucide-react';

const ProductCard = ({ product, quantity, onUpdateQuantity }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
      <div className="relative h-48 w-full bg-gray-50 group">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.tag && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-pluckk-green shadow-sm">
            {product.tag}
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
          {product.category}
        </div>
        <h3 className="text-gray-900 font-bold text-lg mb-1 leading-tight line-clamp-2">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4">{product.weight}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black text-gray-900">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
              )}
            </div>
          </div>
          
          <div className="h-10">
            {quantity > 0 ? (
              <div className="flex items-center justify-between bg-pluckk-green text-white rounded-lg w-24 h-full px-1 shadow-sm font-bold">
                <button 
                  onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                  className="p-1 hover:bg-green-600 rounded-md transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span>{quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                  className="p-1 hover:bg-green-600 rounded-md transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => onUpdateQuantity(product.id, 1)}
                className="h-full px-5 bg-white border-2 border-pluckk-green text-pluckk-green font-bold rounded-lg hover:bg-green-50 transition-colors duration-200"
              >
                Add
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
