// export default ProductInfo;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const inStock = true;

  const navigate = useNavigate();
  const handleQuantityChange = (amount) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };

  const isAddToCartDisabled = !size || !color || quantity < 1 || !inStock;

  const handleAddToCart = () => {
    console.log('product', product);
    if (!product || !product.id) {
      alert("Product data is not available.");
      return;
    }

    const newItem = {
      id: product.id,
      name: product.title,
      price: product.price || product.discountedPrice,
      size,
      color,
      quantity,
      image: product.ImageUrl,
    };

    const existingCart = JSON.parse(localStorage.getItem("cartItems")) || [];

    const index = existingCart.findIndex(
      (item) =>
        item.id === newItem.id &&
        item.size === newItem.size &&
        item.color === newItem.color
    );

    if (index !== -1) {
      existingCart[index].quantity += newItem.quantity;
    } else {
      existingCart.push(newItem);
    }

    localStorage.setItem("cartItems", JSON.stringify(existingCart));
    console.log("✅ Cart updated:", JSON.stringify(existingCart));

    navigate("/cart");

  };



  return (
    <div className="flex flex-col space-y-6">
      {/* Product Title */}
      <h1 className="text-3xl font-bold text-gray-800">{product.ProductName}</h1>

      {/* Price */}
      <div className="flex items-center space-x-4">
        <p className="text-3xl text-emerald-600 font-semibold">PKR {product.price || product.discountedPrice}</p>
      </div>

      {/* Size Selector */}
      <div>
        <h4 className="font-medium text-gray-700">Size:</h4>
        <div className="flex space-x-4 mt-2">
          {["S", "M", "L", "XL"].map((sizeOption) => (
            <button
              key={sizeOption}
              onClick={() => setSize(sizeOption)}
              className={`px-4 py-2 border rounded-md ${size === sizeOption ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-800"} hover:bg-gray-500`}
            >
              {sizeOption}
            </button>
          ))}
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <h4 className="font-medium text-gray-700">Color:</h4>
        <div className="flex space-x-4 mt-2">
          {["Black", "White", "Blue", "Red"].map((colorOption) => (
            <button
              key={colorOption}
              onClick={() => setColor(colorOption)}
              className={`w-8 h-8 rounded-full ${color === colorOption ? "border-4 border-emerald-600" : "border-2 border-gray-300"} hover:border-emerald-600`}
              style={{ backgroundColor: colorOption.toLowerCase() }}
            />
          ))}
        </div>
      </div>

      {/* Quantity Selector */}
      <div>
        <h4 className="font-medium text-gray-700">Quantity:</h4>
        <div className="flex items-center space-x-4 mt-2">
          <button
            onClick={() => handleQuantityChange(-1)}
            className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-500"
          >
            -
          </button>
          <span className="text-xl">{quantity}</span>
          <button
            onClick={() => handleQuantityChange(1)}
            className="bg-gray-300 text-gray-800 px-3 py-1 rounded hover:bg-gray-500"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <div>
        <button
          onClick={handleAddToCart}
          className={`py-2 px-6 rounded ${isAddToCartDisabled ? "bg-gray-300 text-gray-800 cursor-not-allowed" : "bg-emerald-600 text-white hover:bg-emerald-700"}`}
          disabled={isAddToCartDisabled}
        >
          Add to Cart
        </button>

      </div>
    </div>
  );
};

export default ProductInfo;
