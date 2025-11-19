import React from "react";
import Sidebar from "../components/Sidebar";
import DashboardHeader from "../components/DashboardHeader";
import Footer from "../components/Footer";
import ProfileCard from "../components/ProfileCard";
import SellerDetails from "../components/SellerDetails";

const SellerProfilePage = () => {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 bg-gray-100">
        <DashboardHeader />
        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ProfileCard />
            <SellerDetails />
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default SellerProfilePage;
