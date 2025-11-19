import React from "react";
import { motion } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { FiEdit2 } from "react-icons/fi";

const SettingsPopup = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-lg w-96"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-800">Settings</h2>
              <IoClose
                className="text-gray-600 cursor-pointer"
                size={24}
                onClick={onClose}
              />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Email Notifications</p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-emerald-600 rounded-full peer-checked:bg-emerald-600 after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Push Notifications</p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-emerald-600 rounded-full peer-checked:bg-emerald-600 after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Dark Mode</p>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:ring-emerald-600 rounded-full peer-checked:bg-emerald-600 after:absolute after:top-[2px] after:left-[2px] after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-full"></div>
                </label>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-gray-600">Change Password</p>
                <button className="flex items-center space-x-2 px-3 py-2 bg-gray-200 text-black rounded  hover:bg-gray-300 border-none hover:text-emerald-600">
                  <FiEdit2 />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default SettingsPopup;
