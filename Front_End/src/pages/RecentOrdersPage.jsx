import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/DashboardHeader";
import Footer from "../components/Footer";
import RecentOrdersList from "../components/RecentOrdersList";
import OrderSearchBar from "../components/OrderSearchBar";

const RecentOrdersPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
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

        {/* Content */}
        <div className="p-4 lg:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
            <p className="text-gray-600">Track and manage your recent orders efficiently.</p>
          </div>
          <OrderSearchBar onSearch={handleSearch} />
          <RecentOrdersList searchTerm={searchTerm} />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default RecentOrdersPage;
