import React from "react";
import { motion } from "framer-motion";

const StoreBanner = () => {
  return (
    <motion.div
      className="bg-cover bg-center h-72 flex items-center justify-center"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/3183164/pexels-photo-3183164.jpeg')",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="text-center text-white bg-black bg-opacity-50 p-4 rounded">
        <h1 className="text-4xl font-bold">TechGadgets Store</h1>
        <p className="mt-2 text-lg">
          Your one-stop shop for the latest in tech, gadgets, and electronics.
        </p>
      </div>
    </motion.div>
  );
};

export default StoreBanner;
