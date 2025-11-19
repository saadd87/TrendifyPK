import React, { useState } from "react";

const ProfileForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit form logic (API call or state update)
    alert("Profile updated successfully!");
  };

  return (
    <div className="bg-white shadow-md p-6 rounded-lg">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Profile Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="bg-white border border-gray-300 rounded-md px-4 py-2 w-full"
            placeholder="Enter your name"
          />
        </div>

        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="bg-white border border-gray-300 rounded-md px-4 py-2 w-full"
            placeholder="Enter your email"
          />
        </div>

        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600">Contact</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            className="bg-white border border-gray-300 rounded-md px-4 py-2 w-full"
            placeholder="Enter your contact number"
          />
        </div>

        <button
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-md w-full"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default ProfileForm;
