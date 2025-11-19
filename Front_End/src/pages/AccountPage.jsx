import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ProfileSection from "../components/buyer/ProfileSection";
import OrderHistorySection from "../components/buyer/OrderHistorySection";
import SettingsPopup from "../components/buyer/SettingsPopup";

const AccountPage = () => {
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  
    return (
      <div className="account-page bg-gray-100 min-h-screen">
        <Header />
        <div className="container mx-auto p-6 space-y-6">
          <ProfileSection onSettingsClick={() => setIsSettingsOpen(true)} />
          <OrderHistorySection />
        </div>
        <Footer />
        <SettingsPopup isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
      </div>
    );
  };
  
  export default AccountPage;