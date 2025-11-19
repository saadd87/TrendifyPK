import React from "react";
import { FaDollarSign, FaShoppingCart, FaChartLine } from "react-icons/fa";

const SalesOverview = () => {
  const data = [
    { title: "Total Sales", value: "$50,000", icon: <FaDollarSign className="text-3xl text-emerald-600" /> },
    { title: "Orders", value: "1,200", icon: <FaShoppingCart className="text-3xl text-emerald-600" /> },
    { title: "Earnings", value: "$15,000", icon: <FaChartLine className="text-3xl text-emerald-600" /> },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {data.map((item, index) => (
        <div key={index} className="bg-white shadow-lg p-6 rounded-lg flex items-center space-x-6">
          <div>{item.icon}</div>
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-gray-600">{item.title}</h3>
            <p className="text-2xl font-bold text-emerald-600">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SalesOverview;
