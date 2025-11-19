import React, { useState } from "react";
import {
  FaUsers,
  FaShoppingCart,
  FaDollarSign,
  FaChartLine,
  FaBan,
  FaCheck,
} from "react-icons/fa";

const DashboardOverview = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "John Doe", role: "Seller", status: "Active" },
    { id: 2, name: "Jane Smith", role: "Buyer", status: "Blocked" },
    { id: 3, name: "Guest User", role: "Guest", status: "Active" },
  ]);

  const [products, setProducts] = useState([
    { id: 101, name: "Product A", seller: "John Doe", status: "Pending" },
    { id: 102, name: "Product B", seller: "Jane Smith", status: "Approved" },
  ]);

  const [sales, setSales] = useState([]);

  const toggleUserStatus = (userId) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId
          ? { ...user, status: user.status === "Active" ? "Blocked" : "Active" }
          : user
      )
    );
  };

  const toggleProductStatus = (productId) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId
          ? { ...product, status: product.status === "Pending" ? "Approved" : "Pending" }
          : product
      )
    );
  };

  const addSale = (saleName, duration, discount) => {
    setSales((prevSales) => [
      ...prevSales,
      { name: saleName, duration, discount },
    ]);
  };

  return (
    <div className="px-4 py-6 sm:px-8 space-y-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <SummaryCard
          icon={<FaUsers className="text-emerald-600 text-4xl" />}
          title="Total Sellers"
          value="120"
        />
        <SummaryCard
          icon={<FaShoppingCart className="text-emerald-600 text-4xl" />}
          title="Total Buyers"
          value="450"
        />
        <SummaryCard
          icon={<FaDollarSign className="text-emerald-600 text-4xl" />}
          title="Revenue"
          value="80,000 PKR"
        />
      </div>

      {/* User Management */}
      <Section title="Manage Users">
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center bg-white p-4 shadow-md rounded-lg"
            >
              <div>
                <p className="font-bold">{user.name}</p>
                <p>{user.role}</p>
                <p>Status: {user.status}</p>
              </div>
              <button
                onClick={() => toggleUserStatus(user.id)}
                className={`px-4 py-2 rounded text-white ${
                  user.status === "Active" ? "bg-red-500" : "bg-green-500"
                }`}
              >
                {user.status === "Active" ? "Block" : "Unblock"}
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Product Management */}
      <Section title="Manage Products">
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex justify-between items-center bg-white p-4 shadow-md rounded-lg"
            >
              <div>
                <p className="font-bold">{product.name}</p>
                <p>Seller: {product.seller}</p>
                <p>Status: {product.status}</p>
              </div>
              <button
                onClick={() => toggleProductStatus(product.id)}
                className={`px-4 py-2 rounded text-white ${
                  product.status === "Pending" ? "bg-green-500" : "bg-yellow-500"
                }`}
              >
                {product.status === "Pending" ? "Approve" : "Block"}
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Sales Management */}
      <Section title="Create a Sale">
        <SaleForm onAddSale={addSale} />
        <div className="mt-4">
          <h3 className="font-bold">Ongoing Sales</h3>
          {sales.length > 0 ? (
            <ul className="mt-2 space-y-2">
              {sales.map((sale, index) => (
                <li key={index} className="flex justify-between bg-white p-2 rounded shadow-md">
                  <span>{sale.name}</span>
                  <span>Discount: {sale.discount}%</span>
                  <span>Duration: {sale.duration} days</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>No sales currently running.</p>
          )}
        </div>
      </Section>
    </div>
  );
};

const SummaryCard = ({ icon, title, value }) => (
  <div className="bg-white shadow-lg p-6 rounded-lg transform transition-all hover:scale-105 duration-300">
    <div className="flex items-center space-x-4">
      {icon}
      <div>
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <p className="text-2xl font-bold text-gray-600">{value}</p>
      </div>
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <div className="space-y-4">
    <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
    {children}
  </div>
);

const SaleForm = ({ onAddSale }) => {
  const [saleName, setSaleName] = useState("");
  const [duration, setDuration] = useState("");
  const [discount, setDiscount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (saleName && duration && discount) {
      onAddSale(saleName, duration, discount);
      setSaleName("");
      setDuration("");
      setDiscount("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-semibold mb-1">Sale Name</label>
        <input
          type="text"
          value={saleName}
          onChange={(e) => setSaleName(e.target.value)}
          className="w-full border rounded p-2 bg-white"
          placeholder="Enter sale name"
          
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Duration (days)</label>
        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="w-full border rounded p-2 bg-white"
          placeholder="Enter duration"
        />
      </div>
      <div>
        <label className="block font-semibold mb-1">Discount (%)</label>
        <input
          type="number"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          className="w-full border rounded p-2 bg-white"
          placeholder="Enter discount percentage"
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded">
        Add Sale
      </button>
    </form>
  );
};

export default DashboardOverview;
