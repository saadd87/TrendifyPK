import React from "react";
import { motion } from "framer-motion";
import { FaMoneyBillWave, FaShoppingCart, FaChartLine } from "react-icons/fa";

const OverviewSection = () => {
  const data = [
    { title: "Total Sales", value: "$12,500", icon: <FaMoneyBillWave className="text-2xl text-emerald-600" /> },
    { title: "Orders", value: "350", icon: <FaShoppingCart className="text-2xl text-emerald-600" /> },
    { title: "Earnings", value: "$9,800", icon: <FaChartLine className="text-2xl text-emerald-600" /> },
  ];

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {data.map((item, index) => (
        <div key={index} className="bg-white shadow-md p-4 rounded-md flex items-center space-x-6">
          {/* Icon */}
          <div className="text-4xl">
            {item.icon}
          </div>

          {/* Text */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-gray-600">{item.title}</h3>
            <p className="text-2xl font-bold text-emerald-600">{item.value}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
};

export default OverviewSection;
