import React from 'react';

const Filters = ({ selectedCategories, onCategoryChange }) => {
  const categories = ['Electronics', 'Clothing', 'Furniture', 'Books']; // Example categories

  return (
    <div className="w-full sm:w-full p-4 bg-gray-100 rounded-lg">
      <h2 className="text-lg font-semibold mb-4 text-black">Filter by Categories</h2>
      {categories.map((category) => (
        <div key={category} className="flex items-center mb-3">
          <input
            type="checkbox"
            id={category}
            checked={selectedCategories.includes(category)}
            onChange={() => onCategoryChange(category)}
            className="mr-2"
          />
          <label htmlFor={category} className="text-gray-600">
            {category}
          </label>
        </div>
      ))}
    </div>
  );
};

export default Filters;
