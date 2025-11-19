import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaGift, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import { motion } from "framer-motion";

const CartSummary = ({ total, shipping }) => {
  const navigate = useNavigate();
  const [discount, setDiscount] = useState(0);
  const [couponCode, setCouponCode] = useState("");
  const [isCouponValid, setIsCouponValid] = useState(null);

  const grandTotal = total + shipping - discount;

  const handleCheckout = () => {
    navigate("/checkout", { state: { total, shipping, grandTotal } });
  };

  const handleApplyCoupon = () => {
    // Example coupon codes for validation
    const validCoupons = {
      SAVE10: 10, // $10 discount
      SAVE20: 20, // $20 discount
    };

    if (validCoupons[couponCode]) {
      setDiscount(validCoupons[couponCode]);
      setIsCouponValid(true);
    } else {
      setDiscount(0);
      setIsCouponValid(false);
    }
  };

  return (
    <motion.div
      className="bg-white shadow-md p-6 rounded-lg"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Order Summary</h3>
      
      {/* Subtotal */}
      <div className="flex justify-between text-gray-700 mb-2">
        <span>Subtotal:</span>
        <span>{total.toFixed(2)} PKR</span>
      </div>

      {/* Shipping */}
      <div className="flex justify-between text-gray-700 mb-2">
        <span>Shipping:</span>
        <span>{shipping.toFixed(2)} PKR</span>
      </div>

      {/* Discount */}
      {discount > 0 && (
        <motion.div
          className="flex justify-between text-green-600 font-semibold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span>Discount:</span>
          <span>-{discount.toFixed(2)} PKR</span>
        </motion.div>
      )}

      <hr className="my-2" />

      {/* Total */}
      <div className="flex justify-between text-gray-800 font-bold text-lg">
        <span>Total:</span>
        <span>{grandTotal.toFixed(2)} PKR</span>
      </div>

      {/* Coupon Code Section */}
      <div className="mt-4">
        <div className="flex items-center space-x-2">
          <FaGift className="text-emerald-600 text-lg" />
          <input
            type="text"
            placeholder="Enter Coupon Code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            className="flex-grow border bg-white border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <button
            onClick={handleApplyCoupon}
            className="bg-emerald-600 text-white px-4 py-2 rounded-md shadow-md hover:bg-emerald-700 transition border-none"
          >
            Apply
          </button>
        </div>

        {/* Validation Message */}
        {isCouponValid === true && (
          <motion.div
            className="text-green-600 flex items-center mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FaCheckCircle className="mr-2" />
            Coupon applied successfully!
          </motion.div>
        )}
        {isCouponValid === false && (
          <motion.div
            className="text-red-600 flex items-center mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FaTimesCircle className="mr-2" />
            Invalid coupon code. Try again!
          </motion.div>
        )}
      </div>

      {/* Checkout Button */}
      <button
        onClick={handleCheckout}
        className="w-full bg-emerald-600 text-white py-2 mt-4 rounded hover:bg-emerald-700 border-none focus:outline-none"
      >
        Proceed to Checkout
      </button>
    </motion.div>
  );
};

export default CartSummary;
