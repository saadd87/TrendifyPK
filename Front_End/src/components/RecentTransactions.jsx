import React from "react";
import { FaHistory, FaDollarSign } from "react-icons/fa";

const RecentTransactions = () => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        <FaHistory className="text-3xl text-emerald-600 mr-2" />
        Recent Transactions
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <p className="text-lg text-gray-700">Order #12345</p>
            <p className="text-sm text-gray-500">1 hour ago</p>
          </div>
          <div className="flex flex-col">
            <p className="text-lg text-gray-700">Amount</p>
            <p className="text-xl font-bold text-emerald-600">$200</p>
          </div>
        </div>
        {/* Add more transactions as needed */}
      </div>
    </div>
  );
};

export default RecentTransactions;
