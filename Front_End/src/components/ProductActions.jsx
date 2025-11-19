import React from "react";

const ProductActions = ({ onAdd }) => {
  return (
    <div className="mb-6 flex justify-end space-x-4">
      <button
        onClick={onAdd}
        className="bg-emerald-600 hover:bg-emerald-700 border-none text-white px-4 py-2 rounded-md"
      >
        Add Product
      </button>
    </div>
  );
};

export default ProductActions;
