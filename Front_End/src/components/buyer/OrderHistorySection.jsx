import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const OrderHistorySection = () => {
  return (
    <motion.div
      className="order-history-section bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl font-bold text-gray-800">Order History</h2>
      <p className="text-gray-600 mt-2">Check all your past orders.</p>
      <Link
        to="/order-history"
        className="mt-4 inline-block px-6 py-2 no-underline bg-emerald-600 text-white rounded hover:bg-emerald-700 transition"
      >
        View Order History
      </Link>
    </motion.div>
  );
};

export default OrderHistorySection;
