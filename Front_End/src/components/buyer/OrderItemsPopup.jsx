import React from "react";
import { motion } from "framer-motion";
import { IoClose } from "react-icons/io5";

const OrderItemsPopup = ({ isOpen, onClose, orderDetails }) => {
  const { items, total, tax, finalAmount } = orderDetails;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            className="bg-white w-11/12 sm:w-3/4 lg:w-1/2 p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Order Items & Receipt
              </h2>
              <IoClose
                className="text-gray-600 cursor-pointer"
                size={24}
                onClick={onClose}
              />
            </div>

            {/* Items List */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Items
              </h3>
              <ul className="space-y-4 pl-0">
                {items.map((item, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-gray-100 p-4 rounded-md shadow-sm w-full"
                  >
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-700">${item.price}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Receipt */}
            <div className="bg-gray-50 p-4 rounded-md shadow-sm">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Receipt
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <p className="text-gray-600">Subtotal:</p>
                  <p className="text-gray-800 font-medium">${total}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-600">Tax:</p>
                  <p className="text-gray-800 font-medium">${tax}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-600 font-bold">Total:</p>
                  <p className="text-emerald-600 font-bold">${finalAmount}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default OrderItemsPopup;
