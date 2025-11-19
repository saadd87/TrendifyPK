import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold text-green-600">TrendifyPK</h1>
        <div className="flex items-center space-x-6">
          <input
            type="text"
            placeholder="Search products..."
            className="border rounded-full px-4 py-2 w-64"
          />
          <div className="flex space-x-4">
            <button className="bg-green-600 text-white">Account</button>
            <button className="bg-green-600 text-white">Cart</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
