import React from "react";
import { Link } from "react-router-dom";

const ProductManagement = () => {
  return (
    <Link to="/product-management" className="bg-white p-4 shadow-lg rounded-lg cursor-pointer no-underline hover:shadow-xl transition-shadow">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Product Management</h3>
      <p className="text-gray-600">Click to manage your products.</p>
    </Link>
  );
};

export default ProductManagement;
