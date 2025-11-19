import React from "react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-center">
      <h2 className="text-4xl sm:text-5xl font-bold px-4 sm:px-8">Ready to Grow Your Business?</h2>
      <p className="mt-4 text-lg sm:text-xl px-4 sm:px-8">Join TrendifyPK today and start selling to millions of potential customers.</p>
      <div className="mt-8">
        <Link to="/sellerregistration" className="px-10 py-4 bg-white no-underline text-emerald-500 font-bold rounded-lg hover:text-emerald-700 transition-all duration-300">
          Join Now
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
