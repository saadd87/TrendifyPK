import React from 'react';
import { FaTachometerAlt, FaCogs, FaBox, FaChartLine, FaUser, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full bg-white text-black p-4 transition-all duration-300 z-50 ${isOpen ? 'left-0 opacity-100 visible' : '-left-full opacity-0 invisible'}`}
      style={{ transition: 'left 0.3s ease-out, opacity 0.3s ease-out' }}
    >
      {isOpen && (
        <button className="text-2xl mb-4 text-emerald-600 bg-gray-100 hover:bg-gray-300 transition duration-200 border-none" onClick={toggleSidebar}>
          <FaTimes />
        </button>
      )}
      <ul className="pl-0 space-y-4">
        <li>
          <Link to="/dashboard" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
            <FaTachometerAlt />
            <span>Dashboard</span>
          </Link>
        </li>
        <li>
          <Link to="/manage-products" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
            <FaCogs />
            <span>Manage Products</span>
          </Link>
        </li>
        <li>
          <Link to="/orders" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
            <FaBox />
            <span>Orders</span>
          </Link>
        </li>
        <li>
          <Link to="/sales-analytics" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
            <FaChartLine />
            <span>Sales Analytics</span>
          </Link>
        </li>
        <li>
          <Link to="/profile" className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700">
            <FaUser />
            <span>Profile</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
