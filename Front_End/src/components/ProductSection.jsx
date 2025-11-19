import React, { useState } from "react";
import { FaStar, FaHeart, FaShoppingCart } from "react-icons/fa";
import { GoFlame } from "react-icons/go";
import { useNavigate } from "react-router-dom";

const ProductSection = ({ title, products }) => {
    const navigate = useNavigate();

    // State for heart and cart icons
    const [liked, setLiked] = useState(Array(products.length).fill(false));
    const [addedToCart, setAddedToCart] = useState(Array(products.length).fill(false));

    // Handle heart click
    const handleHeartClick = (index) => {
        const newLiked = [...liked];
        newLiked[index] = !newLiked[index];
        setLiked(newLiked);
    };

    // Handle cart click
    const handleCartClick = (index) => {
        const newAddedToCart = [...addedToCart];
        newAddedToCart[index] = !newAddedToCart[index];
        setAddedToCart(newAddedToCart);
    };

    // Navigate to product details page
    const handleProductClick = (productId) => {
        navigate(`/product/${productId}`);
    };

    return (
        <section className="my-0 px-4 py-12 bg-white flex flex-col">
            {/* Title */}
            <h1 className="text-black text-3xl font-bold mb-10 flex items-center">
                {title}
                <GoFlame className="text-red-500 text-xl ml-2" />
            </h1>

            {/* Centered Content */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-7xl">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="relative border rounded-lg p-3 shadow-md hover:shadow-xl flex flex-col items-center bg-white cursor-pointer"
                        onClick={() => handleProductClick(product.id)} // Navigate on click
                    >
                        {/* Favorite Icon */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent click bubbling
                                handleHeartClick(index);
                            }}
                            className={`absolute top-3 right-3 p-3 bg-transparent border-none focus:outline-none hover:text-red-600 hover:scale-110 transition-transform duration-200 ${
                                liked[index] ? "text-red-600" : "text-gray-400"
                            } transition-all duration-300`}
                        >
                            <FaHeart size={20} />
                        </button>

                        {/* Product Image */}
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-60 object-cover rounded mb-2"
                        />

                        {/* Product Details */}
                        <h3 className="text-lg font-semibold text-center">{product.name}</h3>

                        {/* Reviews */}
                        <div className="flex items-center mt-0">
                            {Array.from({ length: product.rating }, (_, i) => (
                                <FaStar key={i} className="text-yellow-500 text-sm mr-1" />
                            ))}
                            <span className="text-gray-500 text-sm ml-1">
                                ({product.reviewCount} reviews)
                            </span>
                        </div>

                        {/* Prices */}
                        <div className="flex items-center mt-2">
                            <span className="text-black font-bold text-lg mr-2">
                                Rs.{product.discountedPrice}
                            </span>
                            <span className="line-through text-red-600 text-sm">
                                Rs.{product.originalPrice}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex mt-4 w-full space-x-2">
                            <button
                                className="flex-1 bg-emerald-600 text-white py-2 rounded hover:bg-emerald-700 hover:scale-95 transition-transform duration-300 border-none focus:outline-none"
                                onClick={(e) => {
                                    e.stopPropagation(); // Prevent click bubbling
                                }}
                            >
                                Buy Now
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation(); // Prevent click bubbling
                                    handleCartClick(index);
                                }}
                                className={`bg-gray-300 text-gray-600 p-2 rounded hover:bg-gray-400  hover:scale-110 transition-transform duration-200 border-none focus:outline-none ${
                                    addedToCart[index] ? "bg-green-500 text-white" : ""
                                }`}
                            >
                                <FaShoppingCart />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductSection;
