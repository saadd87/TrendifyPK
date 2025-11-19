import React from "react";
import { FaShippingFast, FaRegHandshake, FaDollarSign } from "react-icons/fa";

const SellerBenefits = () => {
  return (
    <section className="py-16 lg:py-20 bg-gray-100">
      <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-800 px-4 sm:px-8">Benefits of Selling on TrendifyPK</h2>
      <p className="mt-4 text-lg sm:text-xl text-center text-gray-600 px-4 sm:px-8">Enjoy a wide range of benefits that will help grow your business.</p>
      <div className="flex flex-wrap justify-center gap-12 mt-12">
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaShippingFast className="text-6xl text-emerald-600 animate-pulse" />
          <h3 className="text-2xl font-semibold">Fast Shipping</h3>
          <p className="text-gray-700">Your products will be shipped to customers quickly and reliably through our dropshipping model.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaRegHandshake className="text-6xl text-emerald-600 animate-pulse" />
          <h3 className="text-2xl font-semibold">Build Trust</h3>
          <p className="text-gray-700">Gain trust from customers by offering high-quality products with secure transactions.</p>
        </div>
        <div className="text-center space-y-4 transform transition-all hover:scale-105 duration-300 w-full sm:w-1/3 lg:w-1/4">
          <FaDollarSign className="text-6xl text-emerald-600 animate-pulse" />
          <h3 className="text-2xl font-semibold">Earn More</h3>
          <p className="text-gray-700">Maximize your revenue with minimal investment and access to a growing customer base.</p>
        </div>
      </div>
    </section>
  );
};

export default SellerBenefits;
