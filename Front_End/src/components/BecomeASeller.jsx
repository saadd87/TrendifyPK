import React from "react";
import { FaRegUser, FaCartPlus, FaRocket } from "react-icons/fa";
import { Link } from "react-router-dom";

const BecomeASeller = () => {
  return (
    <section className="px-4 py-10 bg-gradient-to-b from-white to-emerald-100">
      <h2 className="text-black text-2xl font-bold mb-6 text-center">
        Become a Seller on TrendifyPK
      </h2>

      {/* Three-Step Roadmap */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-7xl">
        {/* Step 1 */}
        <div className="border rounded-lg shadow-md p-6 text-center bg-white hover:shadow-xl transition-shadow duration-300">
          <div className="bg-blue-500 text-white p-4 rounded-full mb-4 mx-auto w-20 h-20 flex items-center justify-center">
            <FaRegUser size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Sign Up</h3>
          <p className="text-gray-600 mb-4">
            Create your seller account on TrendifyPK by providing your details and business information.
          </p>
        </div>

        {/* Step 2 */}
        <div className="border rounded-lg shadow-md p-6 text-center bg-white hover:shadow-xl transition-shadow duration-300">
          <div className="bg-green-500 text-white p-4 rounded-full mb-4 mx-auto w-20 h-20 flex items-center justify-center">
            <FaCartPlus size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Add Your Products</h3>
          <p className="text-gray-600 mb-4">
            Upload your products with detailed descriptions, pricing, and high-quality images.
          </p>
        </div>

        {/* Step 3 */}
        <div className="border rounded-lg shadow-md p-6 text-center bg-white hover:shadow-xl transition-shadow duration-300">
          <div className="bg-yellow-500 text-white p-4 rounded-full mb-4 mx-auto w-20 h-20 flex items-center justify-center">
            <FaRocket size={40} />
          </div>
          <h3 className="text-lg font-semibold mb-2">Start Selling</h3>
          <p className="text-gray-600 mb-4">
            Begin receiving orders and manage your sales efficiently with TrendifyPK's easy-to-use dashboard.
          </p>
        </div>
      </div>

      {/* Become a Seller Button */}
      <div className="text-center mt-6">
        <Link to="/become-a-seller">
        <button className="bg-emerald-600 text-white py-2 px-6 rounded-md hover:bg-emerald-700 focus:outline-none border-none">
          Become a Seller
        </button>
        </Link>
      </div>
    </section>
  );
};

export default BecomeASeller;
