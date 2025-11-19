import React from "react";

const OrdersTable = () => {
  const dummyOrders = [
    { id: 1, customer: "John Doe", amount: "$149.99", status: "Delivered" },
    { id: 2, customer: "Jane Smith", amount: "$89.99", status: "Processing" },
    { id: 3, customer: "Emily Johnson", amount: "$199.99", status: "Cancelled" },
  ];

  return (
    <table className="w-full bg-white rounded shadow text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2">Order ID</th>
          <th className="px-4 py-2">Customer</th>
          <th className="px-4 py-2">Amount</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {dummyOrders.map((order) => (
          <tr key={order.id} className="border-t">
            <td className="px-4 py-2">#{order.id}</td>
            <td className="px-4 py-2">{order.customer}</td>
            <td className="px-4 py-2">{order.amount}</td>
            <td className="px-4 py-2">{order.status}</td>
            <td className="px-4 py-2">
              <button className="text-green-600 hover:underline mr-4">View</button>
              <button className="text-red-600 hover:underline">Cancel</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrdersTable;
