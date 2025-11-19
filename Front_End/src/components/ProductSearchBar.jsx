import React from "react";

const ProductSearchBar = ({ onSearch }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search products..."
        onChange={(e) => onSearch(e.target.value)}
        className="w-full px-4 py-2 border rounded-md bg-white focus:outline-none focus:ring focus:ring-blue-300"
      />
    </div>
  );
};

export default ProductSearchBar;
