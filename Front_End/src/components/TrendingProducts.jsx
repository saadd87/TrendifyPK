import React from "react";

const TrendingProducts = () => {
  const products = [
    {
      name: "Wireless Headphones",
      category: "Electronics",
      price: "Rs. 4,500",
      oldPrice: "Rs. 5,000",
      img: "/assets/images/headphones.jpg",
    },
    // Add more products as needed
  ];

  return (
    <div className="container mx-auto my-12">
      <h3 className="text-2xl font-bold mb-4">Trending Now</h3>
      <div className="grid grid-cols-4 gap-6">
        {products.map((product, index) => (
          <div key={index} className="border rounded-lg p-4">
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-32 object-cover rounded-md mb-4"
            />
            <h4 className="text-lg font-semibold">{product.name}</h4>
            <p className="text-gray-500">{product.category}</p>
            <p className="text-green-600 font-bold">{product.price}</p>
            <p className="text-gray-400 line-through">{product.oldPrice}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingProducts;
