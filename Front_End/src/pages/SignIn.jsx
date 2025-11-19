
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header";
import Footer from "../components/Footer";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/auth/signin", {
        email,
        password,
      });
      const { message, user } = response.data;
      // localStorage.setItem("token", token);

      localStorage.setItem("user", JSON.stringify(user));

      console.log(message);
      // const { token } = response.data;
      // localstorage.setitem("token", token); 

      navigate("/"); // Redirect to homepage or dashboard
    } catch (error) {
      setErrorMsg(error.response?.data?.error || "Login failed. Try again.");
    }
  };

  return (
    <>
      {/* <Header /> */}
      <div className="relative w-screen flex items-center justify-center min-h-screen bg-gray-100 p-2">
        <div className="w-1/3 bg-white m-4 p-6 rounded-lg shadow-md max-[400px]:w-96">
          <h2 className="text-2xl font-bold text-center text-emerald-600 mb-4">
            Sign In to TrendifyPK
          </h2>

          {errorMsg && <p className="text-red-500 text-center mb-4">{errorMsg}</p>}

          <form onSubmit={handleSignIn}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-emerald-600 hover:underline font-medium hover:text-emerald-700"
              >
                Sign Up
              </Link>
            </p>
            <p className="mt-4 text-gray-600">Or sign in with</p>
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
                  className="h-6 w-6 mr-2"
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

export default SignIn;
