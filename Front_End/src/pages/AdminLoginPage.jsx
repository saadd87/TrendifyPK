import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // To navigate to the AdminPage on successful login
import { IoMdLock, IoMdPerson } from "react-icons/io";
import { motion } from "framer-motion";

const AdminLoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle the login logic
  const handleLogin = () => {
    if (username === "aliarham" && password === "1321") {
      navigate("/admindashboard"); // Redirect to Admin Page if credentials are correct
    } else {
      setError("Invalid username or password");
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-white">
      <motion.div
        className="bg-white p-6 rounded-lg shadow-lg w-96 max-w-full"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <h2 className="text-2xl font-semibold text-center text-emerald-700 mb-6">
          Admin Login
        </h2>
        <div className="space-y-4">
          {/* Username Input */}
          <div className="flex items-center border-b-2 border-emerald-700">
            <IoMdPerson size={20} className="text-emerald-700 mr-2" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full py-2 outline-none  bg-white"
            />
          </div>

          {/* Password Input */}
          <div className="flex items-center border-b-2 border-emerald-700">
            <IoMdLock size={20} className="text-emerald-700 mr-2" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full py-2 outline-none  bg-white"
              onKeyDown={handleKeyPress}
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="text-red-500 text-sm text-center mt-2">{error}</div>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            className="w-full bg-emerald-700 text-white py-2 rounded-md hover:bg-emerald-600 mt-4 border-none"
          >
            Login
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLoginPage;
