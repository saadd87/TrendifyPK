import React from "react";
import { FaShoppingCart, FaDollarSign, FaChartLine, FaUsers } from "react-icons/fa";

const WhyBecomeSeller = () => {
  return (
    <section className="py-12 bg-gray-100">
      <h2 className="text-4xl font-bold text-center text-gray-800">Why Become a Seller on TrendifyPK?</h2>
      <p className="mt-4 text-center text-xl text-gray-600">
        Join the TrendifyPK marketplace and unlock new opportunities for your business. Here's why you should become a part of our
        growing community.
      </p>
      <div className="flex justify-center space-x-16 mt-12">
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300">
          <FaShoppingCart className="text-5xl text-emerald-600 animate-pulse" />
          <h3 className="text-xl font-semibold">Reach a Larger Audience</h3>
          <p className="text-gray-700">Get your products in front of thousands of potential customers across Pakistan.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300">
          <FaDollarSign className="text-5xl text-emerald-600 animate-pulse" />
          <h3 className="text-xl font-semibold">Earn More Revenue</h3>
          <p className="text-gray-700">Access new revenue streams with minimal upfront investment and enhanced visibility.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300">
          <FaChartLine className="text-5xl text-emerald-600 animate-pulse" />
          <h3 className="text-xl font-semibold">Boost Your Sales</h3>
          <p className="text-gray-700">Leverage powerful marketing tools to skyrocket your sales and customer engagement.</p>
        </div>
      </div>

      {/* Animated section for ease of understanding */}
      <div className="mt-12 text-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Start Selling Today</h3>
        <p className="text-lg text-gray-600">
          It's easy to get started! Join a growing network of sellers and unlock your potential on TrendifyPK.
        </p>
        <button className="mt-6 px-6 py-3 text-white bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 rounded-lg shadow-md">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default WhyBecomeSeller;
