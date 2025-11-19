import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiEdit2, FiSettings } from "react-icons/fi";

const ProfileSection = ({ onSettingsClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [userDetails, setUserDetails] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1 234 567 890",
    address: "123 Main St, Cityville",
    shippingAddress: "456 Elm St, Cityville",
  });

  const handleEditToggle = () => setIsEditing(!isEditing);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  return (
    <motion.div
      className="relative profile-section bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute top-4 right-4 flex space-x-3">
        <button onClick={handleEditToggle} className="bg-gray-200 rounded text-black hover:text-emerald-600 hover:bg-gray-300 border-none">
          <FiEdit2 size={20} />
        </button>
        <button onClick={onSettingsClick} className="bg-gray-200 text-black rounded hover:text-emerald-600 hover:bg-gray-300 border-none">
          <FiSettings size={20} />
        </button>
      </div>

      <div className="flex items-center space-x-4">
        <img
          src="https://randomuser.me/api/portraits/men/75.jpg"
          alt="Profile"
          className="w-20 h-20 rounded-full border-2 border-emerald-600"
        />
        {!isEditing ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{userDetails.name}</h2>
            <p className="text-gray-600">{userDetails.email}</p>
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              name="name"
              value={userDetails.name}
              onChange={handleInputChange}
              className="border p-2 rounded w-full"
              placeholder="Name"
            />
            <input
              type="email"
              name="email"
              value={userDetails.email}
              onChange={handleInputChange}
              className="border p-2 rounded w-full"
              placeholder="Email"
            />
          </div>
        )}
      </div>

      <div className="mt-4 space-y-2">
        {!isEditing ? (
          <>
            <p>
              <span className="font-semibold">Phone:</span> {userDetails.phone}
            </p>
            <p>
              <span className="font-semibold">Address:</span> {userDetails.address}
            </p>
            <p>
              <span className="font-semibold">Default Shipping Address:</span> {userDetails.shippingAddress}
            </p>
          </>
        ) : (
          <>
            <input
              type="text"
              name="phone"
              value={userDetails.phone}
              onChange={handleInputChange}
              className="border p-2 rounded w-full"
              placeholder="Phone"
            />
            <input
              type="text"
              name="address"
              value={userDetails.address}
              onChange={handleInputChange}
              className="border p-2 rounded w-full"
              placeholder="Address"
            />
            <input
              type="text"
              name="shippingAddress"
              value={userDetails.shippingAddress}
              onChange={handleInputChange}
              className="border p-2 rounded w-full"
              placeholder="Default Shipping Address"
            />
          </>
        )}
      </div>
    </motion.div>
  );
};

export default ProfileSection;
