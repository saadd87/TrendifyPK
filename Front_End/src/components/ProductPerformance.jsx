import React from "react";
import { FaStar, FaBoxes } from "react-icons/fa";

const ProductPerformance = () => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <FaBoxes className="text-3xl text-emerald-600 mr-2" />
        Product Performance
      </h3>
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold text-gray-700">Best Selling Product</h4>
          <p className="text-xl font-bold text-emerald-600">Product A</p>
        </div>
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold text-gray-700">Reviews</h4>
          <p className="text-xl font-bold text-yellow-500">
            <FaStar /> 4.5/5
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold text-gray-700">Stock Left</h4>
          <p className="text-xl font-bold text-red-600">120 Units</p>
        </div>
        <div className="flex flex-col">
          <h4 className="text-lg font-semibold text-gray-700">Sold</h4>
          <p className="text-xl font-bold text-green-600">1,500 Units</p>
        </div>
      </div>
    </div>
  );
};

export default ProductPerformance;
