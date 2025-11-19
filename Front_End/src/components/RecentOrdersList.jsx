import React from "react";
import RecentOrderItem from "./RecentOrderItem";

const RecentOrdersList = ({ searchTerm }) => {
  const orders = [
    {
      orderId: "ORD12345",
      productName: "Wireless Earbuds",
      orderDate: "2025-01-01",
      status: "Shipped",
      price: "$120",
    },
    {
      orderId: "ORD67890",
      productName: "Gaming Keyboard",
      orderDate: "2025-01-02",
      status: "Processing",
      price: "$80",
    },
    {
      orderId: "ORD11223",
      productName: "Smartwatch",
      orderDate: "2025-01-03",
      status: "Delivered",
      price: "$200",
    },
  ];

  // Filter orders based on the search term
  const filteredOrders = orders.filter(
    (order) =>
      order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredOrders.length > 0 ? (
        filteredOrders.map((order, index) => (
          <RecentOrderItem key={index} order={order} />
        ))
      ) : (
        <p className="text-gray-500 text-center col-span-full">
          No orders found matching your search.
        </p>
      )}
    </div>
  );
};

export default RecentOrdersList;
