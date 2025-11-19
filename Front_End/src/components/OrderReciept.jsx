import React from "react";

const OrderReceipt = ({ total, shipping, grandTotal }) => (
  <div className="bg-white shadow-md p-6 rounded-lg">
    <h3 className="text-xl font-semibold text-gray-800 mb-4">Order Receipt</h3>
    <div className="flex justify-between text-gray-700 mb-2">
      <span>Subtotal:</span>
      <span>{total.toFixed(2)} PKR</span>
    </div>
    <div className="flex justify-between text-gray-700 mb-2">
      <span>Shipping:</span>
      <span>{shipping.toFixed(2)} PKR</span>
    </div>
    <hr className="my-2" />
    <div className="flex justify-between text-gray-800 font-bold text-lg">
      <span>Total:</span>
      <span>{grandTotal.toFixed(2)} PKR</span>
    </div>
  </div>
);

export default OrderReceipt;