import React, { useState, useEffect } from "react";

const Slider = () => {
  const slides = [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80",
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // 5 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative bg-white h-[400px] overflow-hidden">
      {/* Slider Image */}
      <img
        src={slides[currentSlide]}
        alt="Slider"
        className="w-full h-full object-cover"
      />

      {/* Overlay Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50">
        <h2 className="text-white text-3xl font-bold mb-4">Discover Trendy Products</h2>
        <button className="mt-4 px-6 py-2 bg-emerald-600 text-white rounded font-bold hover:bg-emerald-700 hover:scale-110 transition-transform duration-500 focus:outline-none border-none">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Slider;
