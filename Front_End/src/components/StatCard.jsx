import React from "react";
import { motion } from "framer-motion";

const StatCard = ({ icon, title, value, color }) => {
  return (
    <motion.div
      className="bg-white p-4 shadow-lg rounded-lg flex items-center space-x-4"
      whileHover={{ scale: 1.05 }}
    >
      <div
        className={`p-3 rounded-full ${color} text-white text-2xl flex items-center justify-center`}
      >
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <p className="text-emerald-600 text-2xl">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;
