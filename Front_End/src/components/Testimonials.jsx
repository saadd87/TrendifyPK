import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section className="py-12">
      <h2 className="text-4xl font-bold text-center text-gray-800">What Our Sellers Say</h2>
      <p className="mt-4 text-center text-xl text-gray-600">
        Hear directly from our successful sellers about how TrendifyPK has helped grow their businesses.
      </p>
      <div className="flex justify-center space-x-12 mt-12">
        <div className="text-center p-8 bg-white shadow-lg rounded-lg w-96 hover:scale-105 transform transition-all duration-300">
          <FaQuoteLeft className="text-emerald-600 text-4xl mb-4" />
          <p className="text-lg text-gray-700 italic">"TrendifyPK helped me grow my online business in no time!"</p>
          <p className="mt-2 text-gray-600 font-semibold">- Seller 1</p>
        </div>
        <div className="text-center p-8 bg-white shadow-lg rounded-lg w-96 hover:scale-105 transform transition-all duration-300">
          <FaQuoteLeft className="text-emerald-600 text-4xl mb-4" />
          <p className="text-lg text-gray-700 italic">"The platform's marketing tools are a game-changer for my business."</p>
          <p className="mt-2 text-gray-600 font-semibold">- Seller 2</p>
        </div>
      </div>
      {/* Additional Testimonials Section */}
      <div className="mt-12 text-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">Join Our Thriving Community</h3>
        <p className="text-lg text-gray-600">
          Be part of a community of successful entrepreneurs and businesses that are transforming the e-commerce industry in Pakistan.
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
