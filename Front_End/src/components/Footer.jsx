import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-16">
      <div className="container mx-auto text-center">
        {/* Logo and Copyright */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">TrendifyPK</h1>
          <p>&copy; {new Date().getFullYear()} TrendifyPK. All rights reserved.</p>
        </div>

        {/* Navigation Links */}
        <div className="mb-8">
          <ul className="flex justify-center space-x-6">
            <li>
              <a href="/about" className="text-gray-400 hover:text-white">About Us</a>
            </li>
            <li>
              <a href="/privacy-policy" className="text-gray-400 hover:text-white">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms" className="text-gray-400 hover:text-white">Terms of Service</a>
            </li>
            <li>
              <a href="/contact" className="text-gray-400 hover:text-white">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Social Media Links */}
        <div className="mb-8">
          <ul className="flex justify-center space-x-6">
            <li>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <FaFacebook size={24} />
              </a>
            </li>
            <li>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <FaTwitter size={24} />
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <FaInstagram size={24} />
              </a>
            </li>
            <li>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white">
                <FaLinkedin size={24} />
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold">Sign up for our newsletter</h3>
          <form className="mt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-md border-none text-white  focus:outline-emerald-600 transition-transform duration-1000"
            />
            <button className="px-4 py-2 rounded-r-md bg-emerald-600 text-white hover:bg-emerald-700 transition-all border-none focus:outline-none">
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer Bottom */}
        <div className="mt-8">
          <p className="text-gray-400 text-sm">
            TrendifyPK is a platform designed to connect Pakistani shoppers with trending products. Powered by the latest technologies and partnerships.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
