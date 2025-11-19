import React from "react";
import { FaUsers, FaChartBar } from "react-icons/fa";
import { motion } from "framer-motion";

const TrafficAnalytics = () => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <FaUsers className="text-3xl text-emerald-600 mr-2" />
        Traffic Analytics
      </h3>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700">Unique Visitors</h4>
            <p className="text-2xl font-bold text-emerald-600">12,500</p>
          </div>
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700">Bounce Rate</h4>
            <p className="text-2xl font-bold text-red-600">35%</p>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700">Conversion Rate</h4>
            <p className="text-2xl font-bold text-blue-600">6.2%</p>
          </div>
          <div className="flex flex-col">
            <h4 className="text-lg font-semibold text-gray-700">Average Time</h4>
            <p className="text-2xl font-bold text-green-600">4:32 min</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TrafficAnalytics;
