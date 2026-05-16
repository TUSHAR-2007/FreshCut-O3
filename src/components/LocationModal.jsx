import React, { useState } from 'react';
import { MapPin, AlertCircle } from 'lucide-react';

const APPROVED_CITIES = ['noida', 'chandigarh', 'mohali', 'panchkula'];

const LocationModal = ({ setLocation }) => {
  const [inputCity, setInputCity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const city = inputCity.trim().toLowerCase();
    
    if (APPROVED_CITIES.includes(city)) {
      const formattedCity = city.charAt(0).toUpperCase() + city.slice(1);
      localStorage.setItem('pluckk_location', formattedCity);
      setLocation(formattedCity);
      setError('');
    } else {
      setError('Sorry, we are currently harvesting and delivering only in Noida and the Tricity area.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Heavy Blur Backdrop */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-md"></div>
      
      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border border-gray-100 overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-pluckk-green rounded-full opacity-10 blur-3xl"></div>
        
        <div className="flex justify-center mb-6 relative z-10">
          <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center shadow-inner">
            <MapPin className="w-8 h-8 text-pluckk-green" />
          </div>
        </div>
        
        <div className="text-center mb-8 relative z-10">
          <h2 className="text-2xl font-black text-gray-900 mb-2">Select Your Delivery City</h2>
          <p className="text-gray-500 text-sm font-medium">
            We deliver farm-fresh produce to select locations. Tell us where you are.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <input
              type="text"
              value={inputCity}
              onChange={(e) => {
                setInputCity(e.target.value);
                setError('');
              }}
              placeholder="e.g. Noida, Chandigarh..."
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pluckk-green focus:border-transparent transition-all font-medium text-gray-900 placeholder-gray-400"
              autoFocus
            />
          </div>
          
          {error && (
            <div className="flex items-start p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium">
              <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}
          
          <button
            type="submit"
            className="w-full bg-pluckk-green text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-green-600 hover:shadow-xl transition-all active:scale-[0.98]"
          >
            Confirm Location
          </button>
        </form>
        
        <div className="mt-6 text-center text-xs text-gray-400 font-medium relative z-10">
          Currently serving: Noida • Chandigarh • Mohali • Panchkula
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
