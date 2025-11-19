import React, { useState } from "react";
import { motion } from "framer-motion";
import { AiOutlineDashboard, AiOutlineSetting } from "react-icons/ai";
import { FaStore, FaUsers, FaClipboardList, FaChartBar } from "react-icons/fa";
import { IoMdClose, IoMdMenu } from "react-icons/io";
import { Title } from "chart.js";

const Sidebar = ({ activeSection, setActiveSection, setIsSidebarOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    setIsSidebarOpen(!isOpen); // Update the parent state
  };

  return (
    <motion.div
      animate={{ width: isOpen ? "250px" : "90px" }}
      className="bg-emerald-700 h-screen text-white shadow-md fixed overflow-hidden transition-all duration-300"
    >
      {/* Sidebar Toggle Button */}
      <button
        onClick={toggleSidebar}
        className={`absolute top-4 right-[-20px] bg-emerald-600 text-white rounded-md shadow-lg p-2 hover:border-none ${
          isOpen ? "w-10 h-10 mr-10" : "w-8 h-8 mr-16"
        } flex items-center justify-center transition-all duration-300`}
      >
        {isOpen ? (
          <IoMdClose size="20px" />
        ) : (
          <IoMdMenu size="16px" />
        )}
      </button>

      {/* Sidebar Menu */}
      <ul className="mt-16 space-y-4">
        <li
          onClick={() => setActiveSection("dashboard")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "dashboard" && "bg-emerald-600"
          }`}
          Title="Dashboard"
        >
          <AiOutlineDashboard
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Dashboard</span>}
        </li>
        <li
          onClick={() => setActiveSection("sellers")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "sellers" && "bg-emerald-600"
          }`}
          Title="Sellers"
        >
          <FaStore
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Sellers</span>}
        </li>
        <li
          onClick={() => setActiveSection("buyers")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "buyers" && "bg-emerald-600"
          }`}
            Title="Buyers"
        >
          <FaUsers
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Buyers</span>}
        </li>
        <li
          onClick={() => setActiveSection("subscriptions")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "subscriptions" && "bg-emerald-600"
          }`}
            Title="Subscriptions"
        >
          <FaClipboardList
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Subscriptions</span>}
        </li>
        <li
          onClick={() => setActiveSection("reports")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "reports" && "bg-emerald-600"
          }`}
            Title="Reports"
        >
          <FaChartBar
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Reports</span>}
        </li>
        <li
          onClick={() => setActiveSection("settings")}
          className={`flex items-center space-x-4 cursor-pointer p-3 hover:bg-emerald-600 ${
            activeSection === "settings" && "bg-emerald-600"
          }`}
            Title="Settings"
        >
          <AiOutlineSetting
            size={isOpen ? "24px" : "28px"}
            className="transition-all duration-300"
          />
          {isOpen && <span className="text-sm">Settings</span>}
        </li>
      </ul>
    </motion.div>
  );
};

export default Sidebar;
