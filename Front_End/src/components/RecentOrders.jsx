import React from "react";
import { Link } from "react-router-dom";

const RecentOrders = () => {
  return (
    <Link to="/recent-orders" className="bg-white p-4 shadow-lg rounded-lg cursor-pointer no-underline hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Orders</h3>
      <p className="text-gray-600">Click to view recent orders.</p>
    </Link>
  );
};

export default RecentOrders;
