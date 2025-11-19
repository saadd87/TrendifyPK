import React, { useState } from "react";
import axios from "axios"; // Ensure this has baseURL configured
import ProgressBar from "./ProgressBar";
import { motion } from "framer-motion";

const steps = [
  "Store Details",
  "Address",
  "Payment Setup",
  "Logo & Banner",
  "Review & Submit",
];

const StepForm = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    storeName: "",
    storeDescription: "",
    address: "",
    city: "",
    bankAccount: "",
    taxId: "",
    logo: null,
    banner: null,
  });

  const handleNext = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const handlePrevious = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  const handleSubmit = async () => {
    try {
      const data = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });

      const res = await axios.post("http://localhost:5000/api/store/createStore", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.data.success) {
        alert("Store created successfully!");
        setFormData({
          storeName: "",
          storeDescription: "",
          address: "",
          city: "",
          bankAccount: "",
          taxId: "",
          logo: null,
          banner: null,
        });
        setCurrentStep(0);
      } else {
        alert("Failed to create store.");
      }
    } catch (error) {
      console.error("Error creating store:", error);
      alert("Server error while creating store.");
    }
  };

  const slideVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 100 },
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <ProgressBar step={currentStep} totalSteps={steps.length} />

      <motion.div
        key={currentStep}
        variants={slideVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        transition={{ duration: 0.5 }}
        className="mt-6"
      >
        {currentStep === 0 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Store Details</h2>
            <input
              type="text"
              placeholder="Store Name"
              value={formData.storeName}
              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2 mb-4"
            />
            <textarea
              placeholder="Store Description"
              value={formData.storeDescription}
              onChange={(e) => setFormData({ ...formData, storeDescription: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2"
            ></textarea>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Address</h2>
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2 mb-4"
            />
            <input
              type="text"
              placeholder="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2"
            />
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Payment Setup</h2>
            <input
              type="text"
              placeholder="Bank Account Number"
              value={formData.bankAccount}
              onChange={(e) => setFormData({ ...formData, bankAccount: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2 mb-4"
            />
            <input
              type="text"
              placeholder="Tax ID"
              value={formData.taxId}
              onChange={(e) => setFormData({ ...formData, taxId: e.target.value })}
              className="w-full border bg-gray-200 border-gray-300 rounded px-4 py-2"
            />
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Logo & Banner</h2>
            <input
              type="file"
              onChange={(e) => setFormData({ ...formData, logo: e.target.files[0] })}
              className="mb-4"
            />
            <input
              type="file"
              onChange={(e) => setFormData({ ...formData, banner: e.target.files[0] })}
            />
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Review & Submit</h2>
            <ul className="list-disc ml-6">
              <li>Store Name: {formData.storeName}</li>
              <li>Description: {formData.storeDescription}</li>
              <li>Address: {formData.address}</li>
              <li>City: {formData.city}</li>
              <li>Bank Account: {formData.bankAccount}</li>
              <li>Tax ID: {formData.taxId}</li>
              <li>Logo: {formData.logo?.name}</li>
              <li>Banner: {formData.banner?.name}</li>
            </ul>
          </div>
        )}
      </motion.div>

      <div className="flex justify-between mt-6">
        <button
          onClick={handlePrevious}
          className={`px-4 py-2 rounded ${currentStep === 0
            ? "bg-gray-300 hover:bg-gray-400 cursor-not-allowed border-none"
            : "bg-emerald-600 text-white hover:bg-emerald-700 transition duration-200 border-none"
            }`}
          disabled={currentStep === 0}
        >
          Previous
        </button>
        {currentStep < steps.length - 1 ? (
          <button
            onClick={handleNext}
            className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition duration-200 border-none"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 transition duration-200 border-none"
          >
            Finish Setup
          </button>
        )}
      </div>
    </div>
  );
};

export default StepForm;
