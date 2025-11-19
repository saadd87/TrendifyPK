import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBoxOpen, FaShippingFast, FaCheckCircle } from "react-icons/fa";
import OrderItemsPopup from "./OrderItemsPopup";

const OrderCard = ({ order }) => {
  const [isPopupOpen, setPopupOpen] = useState(false);

  const orderDetails = {
    items: [
      { name: "Product A", quantity: 2, price: 40 },
      { name: "Product B", quantity: 1, price: 60 },
    ],
    total: 100,
    tax: 10,
    finalAmount: 110,
  };

  const handlePopupClose = () => setPopupOpen(false);

  const { id, date, total, status, items } = order;

  const statusIcon = {
    Delivered: <FaCheckCircle className="text-emerald-600" size={24} />,
    Pending: <FaShippingFast className="text-yellow-500" size={24} />,
    Processing: <FaBoxOpen className="text-blue-500" size={24} />,
  };

  return (
    <div>
      <motion.div
        className="bg-white p-4 rounded-lg shadow-lg mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h3 className="text-lg font-bold text-gray-800">Order #{id}</h3>
          <p className="text-sm text-gray-600">Date: {date}</p>
          <p className="text-sm text-gray-600">Total: ${total}</p>
        </div>
        <div className="flex items-center space-x-4 mt-3 sm:mt-0">
          {statusIcon[status]}
          <p
            className={`text-sm font-semibold ${
              status === "Delivered"
                ? "text-emerald-600"
                : status === "Pending"
                ? "text-yellow-500"
                : "text-blue-500"
            }`}
          >
            {status}
          </p>
        </div>
        <div className="mt-3 sm:mt-0">
          <button
            className="bg-gray-200 text-emerald-600 rounded hover:no-underline text-sm border-none hover:bg-gray-300"
            onClick={() => setPopupOpen(true)}
          >
            View Items ({items})
          </button>
        </div>
      </motion.div>

      {/* Popup */}
      <OrderItemsPopup
        isOpen={isPopupOpen}
        onClose={handlePopupClose}
        orderDetails={orderDetails}
      />
    </div>
  );
};

export default OrderCard;
