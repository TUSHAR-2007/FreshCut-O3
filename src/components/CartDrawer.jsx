import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';

const CartDrawer = ({ isOpen, setIsOpen, cart, onUpdateQuantity }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 && subtotal < 299 ? 50 : 0;
  const grandTotal = subtotal + deliveryFee;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900 bg-opacity-50 transition-opacity"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-white">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <ShoppingBag className="w-5 h-5 mr-2 text-pluckk-green" />
            Your Cart ({cart.length})
          </h2>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-10 h-10 text-pluckk-green opacity-50" />
              </div>
              <p className="text-gray-500 font-medium text-lg">Your cart is empty.</p>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-pluckk-green font-bold hover:underline"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                  <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                    <img 
                      src={item.product.imageUrl} 
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 line-clamp-2 leading-tight">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1">{item.product.weight}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-bold text-gray-900">₹{item.product.price * item.quantity}</span>
                      <div className="flex items-center justify-between bg-white border border-gray-200 text-gray-800 rounded-md w-20 h-8 px-1 shadow-sm font-bold">
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 hover:text-pluckk-green transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 hover:text-pluckk-green transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer (Totals & Checkout) */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 bg-white p-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="font-bold text-pluckk-green uppercase text-xs self-center bg-green-50 px-2 py-1 rounded">Free</span>
                ) : (
                  <span className="font-medium text-gray-900">₹{deliveryFee}</span>
                )}
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-orange-500">
                  Add items worth ₹{299 - subtotal} more for FREE delivery.
                </p>
              )}
              <div className="pt-3 border-t border-dashed border-gray-200 flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900">Grand Total</span>
                <span className="text-xl font-black text-pluckk-green">₹{grandTotal}</span>
              </div>
            </div>
            <button 
              onClick={() => {
                alert("Proceeding to payment gateway...");
              }}
              className="w-full bg-pluckk-green text-white font-bold text-lg py-4 rounded-xl shadow-md hover:bg-green-600 transition-colors active:scale-[0.98]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
