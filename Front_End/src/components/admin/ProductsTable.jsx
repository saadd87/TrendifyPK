import React from "react";

const ProductsTable = () => {
  const dummyProducts = [
    { id: 1, name: "Bluetooth Headphones", price: "$49.99", status: "Active" },
    { id: 2, name: "Wireless Earbuds", price: "$39.99", status: "Inactive" },
    { id: 3, name: "Smartwatch", price: "$99.99", status: "Featured" },
  ];

  return (
    <table className="w-full bg-white rounded shadow text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2">Product</th>
          <th className="px-4 py-2">Price</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {dummyProducts.map((product) => (
          <tr key={product.id} className="border-t">
            <td className="px-4 py-2">{product.name}</td>
            <td className="px-4 py-2">{product.price}</td>
            <td className="px-4 py-2">{product.status}</td>
            <td className="px-4 py-2">
              <button className="text-red-600 hover:underline mr-4">Delete</button>
              <button className="text-blue-600 hover:underline">Edit</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ProductsTable;
