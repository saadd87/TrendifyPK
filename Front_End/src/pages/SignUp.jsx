import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import axios from "../api/axiosConfig"; // your axios baseURL config

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "buyer", // default role
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhoneChange = (value) => {
    setFormData({ ...formData, phone: value });
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post("/users/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        phone: formData.phone,
        role: formData.role,
      });

      alert("Signup successful!");
      navigate("/signin");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed.");
    }
  };

  return (
    <>
      {/* <Header /> */}
      <div className="relative w-screen flex items-center justify-center min-h-screen bg-gray-100 p-2">
        <div className="w-1/3 bg-white mx-2 p-6 rounded-lg shadow-md max-[400px]:w-96">
          <h2 className="text-2xl font-bold text-center text-emerald-600 mb-4">
            Create Your Account
          </h2>

          <form onSubmit={handleSignUp}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-emerald-600"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-emerald-600"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Select Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-emerald-600"
                required
              >
                <option value="buyer">Buyer</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Mobile Number</label>
              <PhoneInput
                country={"pk"}
                value={formData.phone}
                onChange={handlePhoneChange}
                inputStyle={{
                  width: "100%",
                  borderRadius: "0.375rem",
                  border: "1px solid #d1d5db",
                  padding: "0.5rem",
                }}
                containerStyle={{ width: "100%" }}
                dropdownStyle={{ borderRadius: "0.375rem" }}
                placeholder="Enter mobile number"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-emerald-600"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-emerald-600"
                required
              />
            </div>
            {error && <p className="text-red-500 mb-3 text-sm">{error}</p>}
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition duration-200"
            >
              Sign Up
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/signin"
                className="text-emerald-600 hover:underline font-medium hover:text-emerald-700"
              >
                Sign In
              </Link>
            </p>
            <p className="mt-4 text-gray-600">Or sign up with</p>
            <div className="flex justify-center mt-2 space-x-4">
              <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-200 transition">
                <img
                  src="https://img.icons8.com/color/48/google-logo.png"
                  alt="Google Logo"
                  className="h-6 w-6 mr-2"
                />
                Google
              </button>
              <button className="flex items-center px-4 py-2 bg-white border rounded-lg hover:bg-gray-200 transition">
                <img
                  src="https://img.icons8.com/color/48/facebook-new.png"
                  alt="Facebook Logo"
                  className="h-6 w-6 mr-2 "
                />
                Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignUp;
