// import React, { useState } from "react";
// import { FaUserCircle, FaBars } from "react-icons/fa";
// import "./SellerDashboard.css"; // Assuming you have a CSS file for additional styling

// const SellerDashboard = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   // Function to toggle sidebar visibility
//   const toggleSidebar = () => {
//     setIsSidebarOpen(!isSidebarOpen);
//   };

//   // Function to close sidebar when clicking outside
//   const closeSidebar = (e) => {
//     if (e.target.closest(".sidebar") || e.target.closest(".toggle-button")) return;
//     setIsSidebarOpen(false);
//   };

//   return (
//     <div className="dashboard" onClick={closeSidebar}>
//       {/* Header */}
//       <header className="dashboard-header flex justify-between items-center px-6 py-4 bg-white shadow-md">
//         <h1 className="text-xl font-bold text-emerald-600">Seller Dashboard</h1>
//         <div className="flex items-center space-x-4">
//           <button
//             className="toggle-button bg-gray-300 p-2 rounded-md"
//             onClick={toggleSidebar}
//           >
//             <FaBars className="text-xl text-emerald-600" />
//           </button>
//           <p className="text-gray-600 hidden sm:block">Welcome, John Doe</p>
//           <FaUserCircle className="text-3xl text-emerald-600" />
//         </div>
//       </header>

//       {/* Sidebar */}
//       <aside
//         className={`sidebar fixed top-0 left-0 h-full bg-emerald-700 text-white shadow-lg transform transition-transform duration-300 ${
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//         }`}
//       >
//         <div className="p-4 text-xl font-bold">Seller Menu</div>
//         <ul className="space-y-4 pl-6">
//           <li className="flex items-center space-x-2">
//             <span>🏠</span> <a href="#" className="hover:underline">Dashboard</a>
//           </li>
//           <li className="flex items-center space-x-2">
//             <span>📦</span> <a href="#" className="hover:underline">Orders</a>
//           </li>
//           <li className="flex items-center space-x-2">
//             <span>📊</span> <a href="#" className="hover:underline">Analytics</a>
//           </li>
//           <li className="flex items-center space-x-2">
//             <span>🔔</span> <a href="#" className="hover:underline">Notifications</a>
//           </li>
//           <li className="flex items-center space-x-2">
//             <span>🚪</span> <a href="#" className="hover:underline">Log Out</a>
//           </li>
//         </ul>
//       </aside>

//       {/* Main Dashboard Content */}
//       <main className="dashboard-content p-6 bg-gray-100">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div className="bg-white p-4 rounded shadow-lg transform hover:scale-105 transition-transform duration-300">
//             <h3 className="text-lg font-bold text-gray-700">Total Sales</h3>
//             <p className="text-2xl font-bold text-emerald-600">$12,500</p>
//           </div>
//           <div className="bg-white p-4 rounded shadow-lg transform hover:scale-105 transition-transform duration-300">
//             <h3 className="text-lg font-bold text-gray-700">Orders</h3>
//             <p className="text-2xl font-bold text-emerald-600">350</p>
//           </div>
//           <div className="bg-white p-4 rounded shadow-lg transform hover:scale-105 transition-transform duration-300">
//             <h3 className="text-lg font-bold text-gray-700">Earnings</h3>
//             <p className="text-2xl font-bold text-emerald-600">$9,800</p>
//           </div>
//         </div>

//         <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           <div className="bg-white p-4 rounded shadow-lg">
//             <h3 className="text-lg font-bold text-gray-700">Recent Orders</h3>
//             <p className="text-gray-600">No recent orders to display.</p>
//           </div>
//           <div className="bg-white p-4 rounded shadow-lg">
//             <h3 className="text-lg font-bold text-gray-700">Product Management</h3>
//             <p className="text-gray-600">Add or manage your products here.</p>
//           </div>
//           <div className="bg-white p-4 rounded shadow-lg">
//             <h3 className="text-lg font-bold text-gray-700">Analytics</h3>
//             <p className="text-gray-600">Visualize your data and track your store's performance.</p>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default SellerDashboard;
import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/DashboardHeader';
import OverviewSection from '../components/OverviewSection';
import AnalyticsSection from '../components/AnalyticsSection';
import RecentOrders from '../components/RecentOrders';
import ProductManagement from '../components/ProductManagement';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';

const SellerDashboardPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Toggle sidebar visibility
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="w-screen h-screen flex">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-40 bg-white">
          <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
        </div>

        {/* Main content sections */}
        <div className="p-4 lg:p-8 bg-white ">
          {/* Overview Section with bottom margin */}
          <div className="mb-8">
            <OverviewSection />
          </div>

          {/* Other Sections in Responsive Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white ">
            <AnalyticsSection />
            <RecentOrders />
            <ProductManagement />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default SellerDashboardPage;
