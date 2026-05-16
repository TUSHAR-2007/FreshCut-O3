import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryNav from './components/CategoryNav';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import LocationModal from './components/LocationModal';
import { products as initialProducts } from './data/mockData';

function App() {
  const [location, setLocation] = useState(null);
  const [isLocationChecked, setIsLocationChecked] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Check location on mount
  useEffect(() => {
    const savedLocation = localStorage.getItem('pluckk_location');
    if (savedLocation) {
      setLocation(savedLocation);
    }
    setIsLocationChecked(true);
  }, []);

  const handleUpdateQuantity = (productId, newQuantity) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(item => item.product.id === productId);
      
      if (existingItemIndex >= 0) {
        if (newQuantity <= 0) {
          // Remove item
          return prevCart.filter(item => item.product.id !== productId);
        } else {
          // Update quantity
          const newCart = [...prevCart];
          newCart[existingItemIndex] = {
            ...newCart[existingItemIndex],
            quantity: newQuantity
          };
          return newCart;
        }
      } else if (newQuantity > 0) {
        // Add new item
        const product = initialProducts.find(p => p.id === productId);
        if (product) {
          return [...prevCart, { product, quantity: newQuantity }];
        }
      }
      return prevCart;
    });
  };

  const filteredProducts = initialProducts.filter(p => {
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchLower) || (p.hindiName && p.hindiName.toLowerCase().includes(searchLower));
    return matchesCategory && matchesSearch;
  });

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (!isLocationChecked) return null; // Avoid flicker

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {!location && <LocationModal setLocation={setLocation} />}
      
      {location && (
        <>
          <Header 
            location={location} 
            setIsCartOpen={setIsCartOpen} 
            cartItemCount={cartItemCount}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          
          <main className="flex-grow pb-24">
            <Hero />
            <CategoryNav 
              selectedCategory={selectedCategory} 
              setSelectedCategory={setSelectedCategory} 
            />
            <ProductGrid 
              products={filteredProducts} 
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
            />
          </main>
          
          <CartDrawer 
            isOpen={isCartOpen}
            setIsOpen={setIsCartOpen}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
          />
        </>
      )}
    </div>
  );
}

export default App;
