import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import OrderCard from "../components/buyer/OrderCard";

const orders = [
  {
    id: "12345",
    date: "Jan 1, 2025",
    total: "120.50",
    status: "Delivered",
    items: 3,
  },
  {
    id: "12346",
    date: "Dec 20, 2024",
    total: "75.00",
    status: "Pending",
    items: 2,
  },
  {
    id: "12347",
    date: "Dec 15, 2024",
    total: "200.00",
    status: "Processing",
    items: 5,
  },
];

const OrderHistory = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-gray-100 p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Order History</h1>
        <div>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderHistory;
