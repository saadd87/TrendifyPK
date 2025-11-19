import React from "react";
import { FaSearch } from "react-icons/fa";

const OrderSearchBar = ({ onSearch }) => {
  return (
    <div className="relative mb-6">
      <input
        type="text"
        placeholder="Search orders..."
        className="w-full px-4 py-2 rounded-md border bg-white border-gray-300 focus:outline-none focus:ring focus:ring-emerald-300"
        onChange={(e) => onSearch(e.target.value)}
      />
      <FaSearch className="absolute top-1/2 right-4 transform -translate-y-1/2 text-gray-400" />
    </div>
  );
};

export default OrderSearchBar;
