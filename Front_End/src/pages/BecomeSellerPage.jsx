import React from "react";
import HeroSection from "../components/HeroSection";
import WhyBecomeSeller from "../components/WhyBecomeSeller";
import HowToBecomeSeller from "../components/HowtoBecomeSeller";
import SellerBenefits from "../components/SellerBenefits";
import Testimonials from "../components/Testimonials";
import CTASection from "../components/CTASection";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaHandshake, FaStore, FaUsers } from "react-icons/fa";

const BecomeSellerPage = () => {
  return (
    <div>
      <Header />
      <HeroSection />

      {/* Section: Why Become a Seller */}
      <div className="mx-auto px-8 bg-gray-100 lg:px-20 py-12">
        <WhyBecomeSeller />
      </div>

      {/* Section: How to Become a Seller */}
      <div className="mx-auto px-8 lg:px-20 py-12">
        <HowToBecomeSeller />
      </div>

      {/* Section: Seller Benefits */}
      <div className="mx-auto px-8 bg-gray-100 lg:px-20 py-12">
        <SellerBenefits />
      </div>

      {/* Section: Testimonials */}
      <div className="mx-auto px-8 lg:px-20 py-12">
        <Testimonials />
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-400 py-12">
        <CTASection />
      </div>

      <Footer />
    </div>
  );
};

export default BecomeSellerPage;
