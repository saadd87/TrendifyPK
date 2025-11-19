import React from "react";
import { motion } from "framer-motion";
import { FaBox, FaShippingFast, FaDollarSign } from "react-icons/fa";

const RecentOrderItem = ({ order }) => {
  return (
    <motion.div
      className="bg-white p-4 rounded-md shadow-md hover:shadow-lg transition-shadow"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <FaBox className="text-emerald-600 text-2xl mr-3" />
          <div>
            <h3 className="font-bold text-gray-800">{order.productName}</h3>
            <p className="text-sm text-gray-500">Order ID: {order.orderId}</p>
          </div>
        </div>
        <p className="text-sm text-gray-600">{order.orderDate}</p>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <p className="text-gray-600 flex items-center">
          <FaShippingFast className="mr-2 text-emerald-500" />
          {order.status}
        </p>
        <p className="text-lg font-bold text-emerald-600 flex items-center">
          <FaDollarSign className="mr-1" />
          {order.price}
        </p>
      </div>
    </motion.div>
  );
};

export default RecentOrderItem;
