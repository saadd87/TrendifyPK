import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product.ProductId}`);
  };
  const firstImageUrl = product.ImageUrl?.split(",")[0]?.trim();

  return (
    <div onClick={handleClick} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <img src={firstImageUrl} alt={product.ProductName} className="w-full h-48 object-cover rounded-md" />
      <h3 className="text-lg font-semibold mt-2">{product.ProductName}</h3>
      <p className="text-gray-500 mt-1">{product.Description}</p>
      <p className="text-emerald-600 font-semibold mt-2">Rs.{product.CurrentPrice}</p>
      <button className="bg-emerald-600 text-white px-4 py-2 rounded-md mt-4 w-full">Add to Cart</button>
    </div>
  );
};

export default ProductCard;
