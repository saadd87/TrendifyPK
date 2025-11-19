import React, { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import DashboardOverview from "../components/admin/DashboardOverview";
import SellersTable from "../components/admin/SellersTable";
import BuyersTable from "../components/admin/BuyersTable";
import SubscriptionsTable from "../components/admin/SubscriptionsTable";
import Reports from "../components/admin/Reports";
import Settings from "../components/admin/Settings";

const AdminPage = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
        setIsSidebarOpen={setIsSidebarOpen} 
      />

      {/* Main Content */}
      <div
        className={`p-6 w-full transition-all duration-300 ${
          isSidebarOpen ? "ml-[250px]" : "ml-[70px]"
        }`}
      >
        {activeSection === "dashboard" && <DashboardOverview />}
        {activeSection === "sellers" && <SellersTable />}
        {activeSection === "buyers" && <BuyersTable />}
        {activeSection === "subscriptions" && <SubscriptionsTable />}
        {activeSection === "reports" && <Reports />}
        {activeSection === "settings" && <Settings />}
      </div>
    </div>
  );
};

export default AdminPage;
