import React from "react";
import { motion } from "framer-motion";
import { FiBell, FiUser } from "react-icons/fi";

const Header = () => {
  return (
    <header className="flex items-center justify-between bg-white shadow px-6 py-4">
      <motion.h1
        className="text-2xl font-bold text-emerald-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Admin Dashboard
      </motion.h1>
      <div className="flex items-center space-x-4">
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative cursor-pointer"
        >
          <FiBell size={24} className="text-gray-600" />
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          className="relative cursor-pointer"
        >
          <FiUser size={24} className="text-gray-600" />
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
