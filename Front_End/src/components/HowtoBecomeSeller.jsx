import React from "react";

const HowToBecomeSeller = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-800 px-4 sm:px-8">How to Become a Seller</h2>
      <p className="mt-4 text-lg sm:text-xl text-center text-gray-600 px-4 sm:px-8">Getting started on TrendifyPK is simple and fast. Follow these steps to start your journey.</p>
      <div className="flex flex-wrap justify-center gap-12 mt-12">
        <div className="text-center bg-white p-8 shadow-lg rounded-lg w-full sm:w-1/3 lg:w-1/4 transform transition-all hover:scale-105 duration-300">
          <h3 className="text-2xl font-semibold text-gray-800">Step 1: Sign Up</h3>
          <p className="mt-4 text-gray-700">Create an account and provide basic information about your business.</p>
        </div>
        <div className="text-center bg-white p-8 shadow-lg rounded-lg w-full sm:w-1/3 lg:w-1/4 transform transition-all hover:scale-105 duration-300">
          <h3 className="text-2xl font-semibold text-gray-800">Step 2: Set Up Your Store</h3>
          <p className="mt-4 text-gray-700">Customize your store, add products, and make it ready for customers.</p>
        </div>
        <div className="text-center bg-white p-8 shadow-lg rounded-lg w-full sm:w-1/3 lg:w-1/4 transform transition-all hover:scale-105 duration-300">
          <h3 className="text-2xl font-semibold text-gray-800">Step 3: Start Selling</h3>
          <p className="mt-4 text-gray-700">Launch your store, and start attracting buyers with TrendifyPK’s marketing tools.</p>
        </div>
      </div>
      <div className="mt-12 text-center">
        <button className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-all duration-300">
          Start Your Journey
        </button>
      </div>
    </section>
  );
};

export default HowToBecomeSeller;
