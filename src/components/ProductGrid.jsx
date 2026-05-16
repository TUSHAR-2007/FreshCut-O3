import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, cart, onUpdateQuantity }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No products found for this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            const cartItem = cart.find(item => item.product.id === product.id);
            const quantity = cartItem ? cartItem.quantity : 0;
            
            return (
              <ProductCard
                key={product.id}
                product={product}
                quantity={quantity}
                onUpdateQuantity={onUpdateQuantity}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
