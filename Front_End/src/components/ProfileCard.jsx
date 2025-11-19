import React, { useState } from "react";
import { FaEdit, FaUpload } from "react-icons/fa";
import { motion } from "framer-motion";

const ProfileCard = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    picture: "https://via.placeholder.com/150",
  });

  const [editData, setEditData] = useState(profileData);
  const [newPicture, setNewPicture] = useState(null);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handlePictureChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPicture(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setProfileData({ ...editData, picture: newPicture || profileData.picture });
    setNewPicture(null);
    setIsEditing(false);
  };

  return (
    <motion.div
      className="bg-white shadow-md p-6 rounded-lg flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative">
        <img
          src={newPicture || profileData.picture}
          alt="Profile"
          className="w-24 h-24 rounded-full mb-4"
        />
        {isEditing && (
          <label
            htmlFor="upload-picture"
            className="absolute bottom-0 right-0 bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 transition cursor-pointer border-none"
          >
            <FaUpload />
            <input
              id="upload-picture"
              type="file"
              accept="image/*"
              onChange={handlePictureChange}
              className="hidden"
            />
          </label>
        )}
        {!isEditing && (
          <button
            onClick={handleEditToggle}
            className="absolute bottom-0 right-0 bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 transition"
          >
            <FaEdit />
          </button>
        )}
      </div>
      {isEditing ? (
        <div className="w-full">
          <input
            type="text"
            name="name"
            value={editData.name}
            onChange={handleInputChange}
            className="w-full p-2 bg-white border border-gray-300 rounded mb-2 focus:outline-none"
            placeholder="Name"
          />
          <input
            type="email"
            name="email"
            value={editData.email}
            onChange={handleInputChange}
            className="w-full p-2 bg-white border border-gray-300 rounded mb-2 focus:outline-none"
            placeholder="Email"
          />
          <button
            onClick={handleSave}
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 border-none transition focus:outline-none"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold text-gray-800">{profileData.name}</h2>
          <p className="text-gray-600">{profileData.email}</p>
        </>
      )}
    </motion.div>
  );
};

export default ProfileCard;
