import React from "react";

const BuyersTable = () => {
  const buyers = [
    { id: 1, name: "John Doe", email: "john.doe@example.com", orders: 5 },
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com", orders: 3 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Buyers Management</h1>
      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-emerald-600 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Name</th>
            <th className="p-4">Email</th>
            <th className="p-4">Orders</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map((buyer) => (
            <tr key={buyer.id} className="hover:bg-gray-100">
              <td className="p-4">{buyer.id}</td>
              <td className="p-4">{buyer.name}</td>
              <td className="p-4">{buyer.email}</td>
              <td className="p-4">{buyer.orders}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BuyersTable;
