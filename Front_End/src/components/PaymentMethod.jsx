// PaymentMethod.jsx
import React, { useState } from "react";

const PaymentMethod = ({ onPaymentSelect }) => {
  const [method, setMethod] = useState("");

  const handleSelection = (value) => {
    setMethod(value);
    onPaymentSelect(value);
  };

  return (
    <div className="bg-white p-4 shadow-md rounded-md">
      <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
      <div className="space-y-4">
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="payment"
            value="Credit Card"
            checked={method === "Credit Card"}
            onChange={(e) => handleSelection(e.target.value)}
            className="mr-2"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Credit_card_font_awesome.svg"
            alt="Credit Card"
            className="w-10 h-10"
          />
          <span>Credit Card</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="payment"
            value="PayPal"
            checked={method === "PayPal"}
            onChange={(e) => handleSelection(e.target.value)}
            className="mr-2"
          />
          <img
            src="https://www.paypalobjects.com/webstatic/mktg/logo/pp_cc_mark_111x69.jpg"
            alt="PayPal"
            className="w-10 h-10"
          />
          <span>PayPal</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="radio"
            name="payment"
            value="Cash on Delivery"
            checked={method === "Cash on Delivery"}
            onChange={(e) => handleSelection(e.target.value)}
            className="mr-2"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Cash.svg/512px-Cash.svg.png"
            alt="Cash on Delivery"
            className="w-10 h-10"
          />
          <span>Cash on Delivery</span>
        </label>
      </div>
    </div>
  );
};

export default PaymentMethod;
