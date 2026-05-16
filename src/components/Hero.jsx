import React from 'react';

const Hero = () => {
  return (
    <div className="relative bg-pluckk-green overflow-hidden mx-4 sm:mx-6 lg:mx-8 mt-6 rounded-2xl shadow-lg">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1200&h=400"
          alt="Fresh Produce Background"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pluckk-green to-transparent opacity-90"></div>
      </div>
      
      <div className="relative px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 lg:w-2/3">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
          Farm Fresh Produce <br className="hidden sm:block"/> Delivered in 12 Hours.
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-green-50 max-w-xl font-medium">
          Directly from farms to your doorstep. Experience the crunch of true freshness.
        </p>
        <div className="mt-8">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-bold bg-white text-pluckk-green shadow-sm uppercase tracking-wide">
            Flat 20% off on first orders
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;
