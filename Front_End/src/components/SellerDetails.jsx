import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaWarehouse, FaPhone, FaMapMarkerAlt, FaEdit } from "react-icons/fa";

const SellerDetails = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [details, setDetails] = useState({
    storeName: "Doe's Emporium",
    phone: "+1 234 567 890",
    location: "123 Main Street, New York, NY",
  });

  const [editDetails, setEditDetails] = useState(details);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditDetails({ ...editDetails, [name]: value });
  };

  const handleSave = () => {
    setDetails(editDetails);
    setIsEditing(false);
  };

  return (
    <motion.div
      className="bg-white shadow-md p-6 rounded-lg"
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Seller Details</h2>
        <button
          onClick={handleEditToggle}
          className="bg-emerald-600 text-white px-3 py-1 rounded hover:bg-emerald-700 transition border-none"
        >
          <FaEdit />
        </button>
      </div>
      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            name="storeName"
            value={editDetails.storeName}
            onChange={handleInputChange}
            className="w-full p-2 border bg-white border-gray-300 rounded"
            placeholder="Store Name"
          />
          <input
            type="text"
            name="phone"
            value={editDetails.phone}
            onChange={handleInputChange}
            className="w-full p-2 border bg-white border-gray-300 rounded"
            placeholder="Phone"
          />
          <input
            type="text"
            name="location"
            value={editDetails.location}
            onChange={handleInputChange}
            className="w-full p-2 border bg-white border-gray-300 rounded"
            placeholder="Location"
          />
          <button
            onClick={handleSave}
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 transition border-none"
          >
            Save
          </button>
        </div>
      ) : (
        <ul className="space-y-2">
          <li className="flex items-center space-x-2 text-gray-700">
            <FaWarehouse />
            <span>{details.storeName}</span>
          </li>
          <li className="flex items-center space-x-2 text-gray-700">
            <FaPhone />
            <span>{details.phone}</span>
          </li>
          <li className="flex items-center space-x-2 text-gray-700">
            <FaMapMarkerAlt />
            <span>{details.location}</span>
          </li>
        </ul>
      )}
    </motion.div>
  );
};

export default SellerDetails;
