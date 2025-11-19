import React from "react";
import { FaStoreAlt, FaUsers, FaRocket } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-emerald-400 to-teal-600 text-white text-center py-16 lg:py-20">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight px-4 sm:px-8  md:px-16">Become a Seller on TrendifyPK</h1>
      <p className="mt-4 text-lg sm:text-xl md:text-2xl px-4 sm:px-8">Empower your business and reach new heights with our dropshipping platform.</p>
      <div className="flex flex-wrap justify-center gap-12 mt-10">
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaStoreAlt className="text-6xl text-white" />
          <h3 className="text-2xl font-semibold">Create Your Own Store</h3>
          <p>Set up your store with ease and showcase your products to thousands of potential customers.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaUsers className="text-6xl text-white" />
          <h3 className="text-2xl font-semibold">Reach New Customers</h3>
          <p>Leverage our platform to expand your reach and connect with new buyers.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaRocket className="text-6xl text-white" />
          <h3 className="text-2xl font-semibold">Scale Your Business</h3>
          <p>Use powerful tools to grow your online business and boost sales.</p>
        </div>
      </div>
      <button className="mt-8 px-8 py-3 bg-white text-emerald-600 font-bold rounded-lg hover:bg-emerald-100 transition-all duration-300">
        Get Started Now
      </button>
    </section>
  );
};

export default HeroSection;
