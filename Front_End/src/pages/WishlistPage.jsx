import React from "react";
import Wishlist from "../components/Wishlist";
import Header from "../components/Header";
import Footer from "../components/Footer";

const WishlistPage = () => {
  return (
    <div className="wishlist-page">
      <Header />
      <Wishlist />
      <Footer />
    </div>
  );
};

export default WishlistPage;
