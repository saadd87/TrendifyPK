import React from 'react';

const OrderSummary = ({ items, deliveryCharge }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0) + deliveryCharge;

  return (
    <div className="bg-white p-4 shadow-md rounded-md">
      <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
      <ul className="divide-y divide-gray-300 mb-4">
        {items.map((item, index) => (
          <li key={index} className="flex justify-between py-2">
            <span>{item.name} x{item.quantity}</span>
            <span>{item.price * item.quantity}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between py-2 font-semibold">
        <span>Delivery Charges</span>
        <span>${deliveryCharge}</span>
      </div>
      <div className="flex justify-between py-2 font-bold text-lg">
        <span>Total</span>
        <span>${total}</span>
      </div>
    </div>
  );
};

export default OrderSummary;