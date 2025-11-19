import React from "react";
import { motion } from "framer-motion";

const ConfirmationModal = ({ title, message, onConfirm, onCancel }) => {
  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-lg font-bold text-gray-800">{title}</h2>
        <p className="text-gray-600 mt-2">{message}</p>
        <div className="mt-4 flex justify-end space-x-4">
          <button
            onClick={onCancel}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-md border-none"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md border-none"
          >
            Confirm
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ConfirmationModal;
