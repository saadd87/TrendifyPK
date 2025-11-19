import React, { useState } from "react";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { motion } from "framer-motion";

const CartItem = ({ product, onQuantityChange, onRemove }) => {
  const { id, name, price, quantity, image } = product;

  const handleIncrease = () => {
    onQuantityChange(id, quantity + 1);
  };

  const handleDecrease = () => {
    if (quantity > 1) onQuantityChange(id, quantity - 1);
  };

  return (
    <motion.div
      className="flex items-center justify-between bg-white shadow-md p-4 rounded-lg mb-4"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <img
        src={image}
        alt={name}
        className="w-20 h-20 rounded object-cover border border-gray-200"
      />
      <div className="flex flex-col flex-grow px-4">
        <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
        <p className="text-gray-600">${price.toFixed(2)}</p>
      </div>
      <div className="flex items-center">
        <button
          className="bg-gray-200 p-2 rounded hover:bg-gray-300 border-none focus:outline-none"
          onClick={handleDecrease}
        >
          <FaMinus />
        </button>
        <span className="mx-2 text-lg">{quantity}</span>
        <button
          className="bg-gray-200 p-2 rounded hover:bg-gray-300 border-none focus:outline-none"
          onClick={handleIncrease}
        >
          <FaPlus />
        </button>
      </div>
      <button
        className="bg-red-600 text-white p-2 rounded hover:bg-red-700 border-none focus:outline-none ml-4"
        onClick={() => onRemove(id)}
      >
        <FaTrash />
      </button>
    </motion.div>
  );
};

export default CartItem;
