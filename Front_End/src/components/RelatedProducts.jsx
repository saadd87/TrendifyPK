import React from "react";
import { Link } from "react-router-dom";

const RelatedProducts = ({ products }) => {

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Related Products</h2>
      <div className="flex space-x-4 overflow-x-auto ">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="no-underline" // Added no-underline class to remove underline
          >
            <div className="w-40 bg-white border rounded shadow p-4">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-32 object-cover mb-2"
              />
              <p className="text-gray-800 font-medium">{product.title}</p>
              <p className="text-emerald-600 font-semibold">
                ${product.price.toFixed(2)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
