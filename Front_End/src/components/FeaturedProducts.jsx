import React from "react";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$49.99",
    image: "https://images.pexels.com/photos/3394652/pexels-photo-3394652.jpeg",
  },
  {
    id: 2,
    name: "Smartwatch",
    price: "$99.99",
    image: "https://images.pexels.com/photos/678247/pexels-photo-678247.jpeg",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: "$29.99",
    image: "https://images.pexels.com/photos/1420703/pexels-photo-1420703.jpeg",
  },
  {
    id: 4,
    name: "Gaming Laptop",
    price: "$799.99",
    image: "https://images.pexels.com/photos/133579/pexels-photo-133579.jpeg",
  },
];

const FeaturedProducts = () => {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Featured Products</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((product) => (
          <motion.div
            key={product.id}
            className="p-4 border rounded shadow-sm hover:shadow-lg transition-shadow"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="mt-2 font-semibold">{product.name}</h3>
            <p className="text-lg text-emerald-600">{product.price}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;
