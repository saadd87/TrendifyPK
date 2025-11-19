import React from "react";

const SellersTable = () => {
  const sellers = [
    { id: 1, name: "TechGadgets Store", email: "techgadgets@example.com", products: 120 },
    { id: 2, name: "FashionHub", email: "fashionhub@example.com", products: 95 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Sellers Management</h1>
      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-emerald-600 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Store Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Products</th>
          </tr>
        </thead>
        <tbody>
          {sellers.map((seller) => (
            <tr key={seller.id} className="hover:bg-gray-100">
              <td className="p-4">{seller.id}</td>
              <td className="p-4">{seller.name}</td>
              <td className="p-4">{seller.email}</td>
              <td className="p-4">{seller.products}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SellersTable;
