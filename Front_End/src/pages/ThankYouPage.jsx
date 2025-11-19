import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/solid"; // Heroicons for professional icons

const ThankYouPage = () => {
  const [showProcessing, setShowProcessing] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProcessing(false);
    }, 3000); // Show processing animation for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleContinueShopping = () => {
    navigate("/"); // Navigate to homepage or shopping page
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <AnimatePresence>
        {showProcessing ? (
          // Processing Animation
          <motion.div
            className="flex flex-col items-center justify-center space-y-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="h-24 w-24 border-t-4 border-emerald-600 rounded-full animate-spin"
              transition={{ duration: 1, repeat: Infinity }}
            />
            <p className="text-lg font-semibold text-emerald-600">Processing your order...</p>
          </motion.div>
        ) : (
          // Thank You Animation
          <motion.div
            className="flex flex-col items-center justify-center space-y-6 bg-white p-6 rounded-lg shadow-md"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 120 }}
            >
              <CheckCircleIcon className="h-16 w-16 text-emerald-600" />
            </motion.div>
            <h1 className="text-2xl font-bold text-gray-800">Thank You for Your Order!</h1>
            <p className="text-gray-600">Your order has been placed successfully.</p>
            <button
              onClick={handleContinueShopping}
              className="bg-emerald-600 text-white py-2 px-6 rounded-md shadow-md hover:bg-emerald-700 border-none transition"
            >
              Continue Shopping
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThankYouPage;
