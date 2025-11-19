import React from "react";

const ProductList = ({ products, onEdit, onDelete }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {Array.isArray(products) && products.length > 0 ? (
        products.map((product) => (
          <div
            key={product.ProductId}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center"
          >
            <img
              src={(product.ImageUrl?.split(",")[0] || "/default-image.png").trim()}
              alt={product.ProductName}
              className="w-32 h-32 object-cover mb-4 rounded-md"
            />
            <h2 className="text-lg font-bold text-gray-800 mb-2">
              {product.ProductName}
            </h2>
            <p className="text-sm text-gray-600 mb-1">
              Price: <span className="font-medium">Rs.{product.Price}</span>
            </p>
            <p className="text-sm text-gray-600 mb-1">
              Stock: <span className="font-medium">{product.StockQuantity}</span>
            </p>
            <p className="text-sm text-gray-600 mb-1">
              Category: <span className="font-medium">{product.CategoryName}</span>
            </p>
            <p className="text-sm text-gray-600 mb-2">
              {product.Description && product.Description.length > 60
                ? `${product.Description.slice(0, 60)}...`
                : product.Description || "No description"}
            </p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => onEdit(product.ProductId)}
                className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-md"
              >
                <i className="fas fa-edit mr-2"></i>Edit
              </button>
              <button
                onClick={() => onDelete(product.ProductId)}
                className="flex items-center bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md"
              >
                <i className="fas fa-trash mr-2"></i>Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No products available.</p>
      )}


    </div>
  );
};

export default ProductList;
