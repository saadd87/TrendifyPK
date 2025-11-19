import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaBuilding,
  FaGlobe,
  FaKey,
  FaStore,
} from "react-icons/fa";
import Footer from "../components/Footer";

const SellerRegistration = () => {
  const [selectedPackage, setSelectedPackage] = useState("");

  const packages = [
    {
      id: "business",
      title: "For Your Business",
      features: [
        "Sell your own products",
        "Access marketing tools",
        "Detailed analytics reports",
        "Priority support",
      ],
      discountedPrice: "3,500 PKR/month",
      originalPrice: "5,000 PKR",
    },
    {
      id: "dropshipping",
      title: "Alibaba Integration",
      features: [
        "Dropship from Alibaba",
        "Automated order management",
        "Profit margin calculator",
        "Real-time inventory sync",
      ],
      discountedPrice: "7,500 PKR/month",
      originalPrice: "10,000 PKR",
    },
  ];

  return (
    <>
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-8 lg:px-24">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Seller Registration
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Join TrendifyPK and grow your business. Choose your preferred package
        and provide the necessary details to get started.
      </p>

      {/* Registration Form */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Personal & Business Information
        </h2>
        <form className="space-y-6">
          {/* Name */}
          <div className="flex items-center space-x-4">
            <FaUser className="text-emerald-600 text-xl" />
            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
          {/* Email */}
          <div className="flex items-center space-x-4">
            <FaEnvelope className="text-emerald-600 text-xl" />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
          {/* Phone */}
          <div className="flex items-center space-x-4">
            <FaPhone className="text-emerald-600 text-xl" />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
          {/* Business Name */}
          <div className="flex items-center space-x-4">
            <FaBuilding className="text-emerald-600 text-xl" />
            <input
              type="text"
              placeholder="Business Name"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
          {/* Website */}
          <div className="flex items-center space-x-4">
            <FaGlobe className="text-emerald-600 text-xl" />
            <input
              type="text"
              placeholder="Website (Optional)"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          {/* Password */}
          <div className="flex items-center space-x-4">
            <FaKey className="text-emerald-600 text-xl" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
          {/* Confirm Password */}
          <div className="flex items-center space-x-4">
            <FaKey className="text-emerald-600 text-xl" />
            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-white border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
        </form>

        {/* Subscription Packages */}
        <h2 className="text-2xl font-semibold text-gray-800 mt-10 mb-4">
          Choose Your Subscription Package
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`p-6 border rounded-lg shadow-lg transform transition-all hover:scale-105 duration-300 cursor-pointer ${
                selectedPackage === pkg.id
                  ? "border-emerald-600 bg-emerald-50"
                  : "border-gray-300"
              }`}
              onClick={() => setSelectedPackage(pkg.id)}
            >
              <FaStore className="text-emerald-600 text-3xl mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {pkg.title}
              </h3>
              <ul className="text-gray-600 mb-4 space-y-1">
                {pkg.features.map((feature, index) => (
                  <li key={index}>• {feature}</li>
                ))}
              </ul>
              <p className="text-lg font-bold text-gray-800">
                {pkg.discountedPrice}
              </p>
              <p className="text-sm text-red-500 line-through">
                {pkg.originalPrice}
              </p>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <div className="mt-10 text-center">
          <button
            type="submit"
            className="px-8 py-3 bg-emerald-600 text-white text-lg font-semibold rounded-lg shadow-lg transform transition-all hover:scale-105 duration-300"
          >
            Register Now
          </button>
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
};

export default SellerRegistration;
