import React from "react";
import { FaLaptop, FaHeadphones, FaMobileAlt, FaTabletAlt } from "react-icons/fa";

const categories = [
  { name: "Laptops", icon: <FaLaptop className="text-emerald-600" /> },
  { name: "Headphones", icon: <FaHeadphones className="text-emerald-600" /> },
  { name: "Mobile Phones", icon: <FaMobileAlt className="text-emerald-600" /> },
  { name: "Tablets", icon: <FaTabletAlt className="text-emerald-600" /> },
];

const StoreCategories = () => {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Shop by Categories</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-4 border rounded shadow-sm hover:shadow-lg transition-shadow"
          >
            {category.icon}
            <h3 className="mt-2 font-semibold">{category.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StoreCategories;
