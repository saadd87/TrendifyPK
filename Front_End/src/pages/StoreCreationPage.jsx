import React from "react";
import StepForm from "../components/StepForm";
import Header from "../components/Header";
import Footer from "../components/Footer";

const StoreCreationPage = () => {
  return (
    <>
    <Header />
    <div className="w-screen min-h-screen bg-gray-50 py-8">
      <h1 className="text-center text-3xl font-bold text-emerald-600 mb-8">
        Create Your Store
      </h1>
      <StepForm />
    </div>
    <Footer />
    </>
  );
};

export default StoreCreationPage;
