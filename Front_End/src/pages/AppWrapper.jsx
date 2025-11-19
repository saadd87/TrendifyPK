import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/DashboardHeader';
import OverviewSection from '../components/OverviewSection';
import AnalyticsSection from '../components/AnalyticsSection';
import RecentOrders from '../components/RecentOrders';
import ProductManagement from '../components/ProductManagement';

const AppWrapper = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
    // Toggle sidebar visibility
    const toggleSidebar = () => {
      setIsSidebarOpen(!isSidebarOpen);
    };
  
    return (
      <div className="w-screen flex">
        {/* Sidebar */}
        <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        
        {/* Main content */}
        <div className="flex-1 flex flex-col">
          <Header toggleSidebar={toggleSidebar} />
          <OverviewSection />
          <AnalyticsSection />
          <RecentOrders />
          <ProductManagement  />
        </div>
      </div>
    );
  };
  
  export default AppWrapper;