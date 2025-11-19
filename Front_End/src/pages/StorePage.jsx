import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StoreBanner from "../components/StoreBanner";
import StoreCategories from "../components/StoreCategories";
import FeaturedProducts from "../components/FeaturedProducts";
import CustomerReviews from "../components/CustomerReviews";
import StoreContact from "../components/StoreContact";

const StorePage = () => {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 py-6">
        {/* Store Banner */}
        <StoreBanner />

        {/* Categories Section */}
        <StoreCategories />

        {/* Featured Products */}
        <FeaturedProducts />

        {/* Customer Reviews */}
        <CustomerReviews />

        {/* Store Contact & Policies */}
        <StoreContact />
      </div>
      <Footer />
    </>
  );
};

export default StorePage;
