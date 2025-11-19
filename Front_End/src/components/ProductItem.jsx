import React from "react";

const ProductItem = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white shadow-md p-4 rounded-md hover:shadow-lg transition relative">
      <div className="w-full h-32 overflow-hidden rounded-md">
        <img
          src={product.images[0] || "/default-product-image.png"}
          alt={product.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mt-4">
        <h3 className="text-lg font-bold text-gray-800">{product.title}</h3>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <p className="text-green-600 font-bold">{`$${product.price}`}</p>
        <span
          className={`absolute top-2 right-2 px-2 py-1 text-xs rounded-md ${
            product.stockStatus === "In Stock"
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {product.stockStatus}
        </span>
        {product.isAlibabaProduct && (
          <p className="text-yellow-500 text-sm mt-2">Alibaba Product</p>
        )}
      </div>
      <div className="flex justify-between mt-4">
        <button
          onClick={() => onEdit(product)}
          className="text-blue-600 hover:underline"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="text-red-600 hover:underline"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductItem;
