import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import Slider from "../components/Slider";
import Categories from "../components/Categories";
import ProductSection from "../components/ProductSection";
import BecomeASeller from "../components/becomeaseller";
import Footer from "../components/Footer";
import Laptop from "../assets/laptop.jpg"
import Smartphone from "../assets/smartphone.jpg"
import Headphones from "../assets/headphones.jpg"
import Watch from "../assets/watch.jpg"
import Camera from "../assets/camera.jpg"
import Tablet from "../assets/tablet.jpg"
import { HeaderContext } from "../components/HeaderContext";
import ChatPopup from "../components/ChatPopup";

import axios from "axios";

const Home = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const { searchTerm } = useContext(HeaderContext);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.post("http://localhost:5000/api/home/all-products", {
          page: 1,
          pageSize: 100,
          categoryId: "" // or filter as needed
        });
        const products = res.data.data || [];
        console.log('all product data', res.data.data);
        const formatted = products.map(p => ({
          name: p.ProductName,
          image: p.ImageUrl?.split(",")[0]?.trim() || "", // first image
          price: p.CurrentPrice,
          originalPrice: p.OldPrice || p.CurrentPrice,
          discountedPrice: p.CurrentPrice,
          rating: p.Rating || 0,
          reviewCount: p.ReviewCount || 0,
          category: p.CategoryName || "",
          isDropshipping: p.IsDropshipping || false,
          isFeature: p.IsFeatured,
          isTrending: p.IsTrending,
        }));
        setAllProducts(formatted);
        setFeaturedProducts(formatted.filter(p => p.isFeature));
        setTrendingProducts(formatted.filter(p => p.isTrending));
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };

    fetchProducts();
  }, []);


  useEffect(() => {
    const search = searchTerm?.toLowerCase();

    console.log('all products', allProducts);
    const filtered = allProducts.filter((p) =>
      p.name.toLowerCase().includes(search)
    );

    setFeaturedProducts(filtered.filter((p) => p.isFeature));
    setTrendingProducts(filtered.filter((p) => p.isTrending));
  }, [searchTerm, allProducts]);

  const userRole = "user";
  return (
    <>
      <Header />
      <Slider />
      <Categories />
      <ProductSection title="Featured Products" products={featuredProducts} />
      <ProductSection title="Trending Products" products={trendingProducts} />
      <BecomeASeller />
      <Footer />
      <ChatPopup userRole={userRole} />
    </>
  );
};

export default Home;
