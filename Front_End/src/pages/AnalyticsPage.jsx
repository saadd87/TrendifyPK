import React from "react";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Header from "../components/DashboardHeader";
import Footer from "../components/Footer";
import SalesOverview from "../components/SalesOverview";
import TrafficAnalytics from "../components/TrafficAnalytics";
import ProductPerformance from "../components/ProductPerformance";
import RecentTransactions from "../components/RecentTransactions";

const AnalyticsPage = () => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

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
        <div className="p-4 lg:p-8 bg-white">
          {/* Sales Overview Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <SalesOverview />
          </motion.div>

          {/* Traffic Analytics Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <TrafficAnalytics />
          </motion.div>

          {/* Product Performance Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <ProductPerformance />
          </motion.div>

          {/* Recent Transactions Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <RecentTransactions />
          </motion.div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default AnalyticsPage;
