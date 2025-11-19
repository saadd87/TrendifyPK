import React, { useState } from "react";
import { FaTrashAlt, FaHeart } from "react-icons/fa";

const Wishlist = () => {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: "5,500 PKR",
      image: "https://images.unsplash.com/photo-1513258496099-48168024aec0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 2,
      name: "Smartphone Stand",
      price: "1,200 PKR",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 3,
      name: "Travel Backpack",
      price: "3,800 PKR",
      image: "https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      price: "6,000 PKR",
      image: "https://images.unsplash.com/photo-1585386959984-a41552232338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 5,
      name: "Smartwatch",
      price: "15,000 PKR",
      image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      price: "2,500 PKR",
      image: "https://images.unsplash.com/photo-1570913826905-d9cb3ea5b2cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    },
  ]);

  const removeItem = (id) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  return (
    <div className="px-4 py-6 sm:px-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
        <FaHeart className="text-emerald-600" /> My Wishlist
      </h1>
      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="bg-white shadow-md rounded-lg overflow-hidden transform transition-transform hover:scale-105 duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h2>
                <p className="text-emerald-600 font-bold">{item.price}</p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg flex items-center justify-center space-x-2 hover:bg-red-600"
                >
                  <FaTrashAlt />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600 text-center text-xl mt-12">
          Your wishlist is empty! Start adding your favorite products.
        </p>
      )}
    </div>
  );
};

export default Wishlist;
