import React, { useState, useContext } from "react";
import { FaShoppingCart, FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { HeaderContext } from "../components/HeaderContext";
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { searchTerm, setSearchTerm } = useContext(HeaderContext);
  const [suggestions, setSuggestions] = useState([]);
  const [activeIndex, setActiveIndex] = useState(-1); // Tracks the active suggestion index

  // Extensive product list
  const products = [
    "Wireless Headphones",
    "Smartphone",
    "Laptop",
    "Camera",
    "Gaming Console",
    "Smartwatch",
    "Bluetooth Speaker",
    "Tablet",
    "4K TV",
    "Fitness Tracker",
    "Drone",
    "VR Headset",
    "Monitor",
    "Keyboard",
    "Mouse",
    "Router",
    "Power Bank",
    "Smart Bulb",
    "Action Camera",
    "External Hard Drive",
    "SSD Drive",
    "Gaming Chair",
    "Gaming Mouse",
    "Office Chair",
    "Electric Kettle",
    "Microwave Oven",
    "Refrigerator",
    "Air Conditioner",
    "Washing Machine",
    "Dishwasher",
    "Cooktop",
    "Blender",
    "Coffee Maker",
    "Food Processor",
    "Vacuum Cleaner",
    "Hair Dryer",
    "Iron",
    "Water Heater",
    "Heater",
    "Electric Fan",
  ];

  // Handle search input change
  const handleSearchChange = (e) => {
    const input = e.target.value;
    setSearchTerm(input);
    setActiveIndex(-1); // Reset active index on input change

    if (input.length > 0) {
      const filteredSuggestions = products.filter((product) =>
        product.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setActiveIndex((prevIndex) =>
        prevIndex < suggestions.length - 1 ? prevIndex + 1 : prevIndex
      );
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : prevIndex));
    } else if (e.key === "Enter" && activeIndex >= 0) {
      setSearchTerm(suggestions[activeIndex]);
      setSuggestions([]);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    setSearchTerm(suggestion);
    setSuggestions([]);
  };

  return (
    <header className="sticky top-0 z-10 bg-white shadow-md">
      <nav className="flex justify-between items-center px-4 py-2">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-emerald-600 no-underline hover:text-emerald-600">
          TrendifyPK
        </Link>

        {/* Hamburger Menu for Mobile */}
        <button
          className="lg:hidden text-gray-600 text-2xl bg-white border-gray-300 border rounded p-1 focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Links and Search */}
        <div
          className={`flex-col lg:flex lg:flex-row lg:items-center w-full lg:w-auto space-y-4 lg:space-y-0 lg:space-x-4 ${isMenuOpen ? "flex" : "hidden"
            }`}
        >
          {/* Search Bar */}
          <div className="relative w-full max-w-sm mx-auto lg:mx-0">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              className="w-full bg-white border border-gray-300 rounded-full py-2 pl-10 pr-4 text-gray-600 focus:outline-none focus:ring-0"
            />
            <FaSearch className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-500" />

            {/* Suggestions Dropdown */}
            {suggestions.length > 0 && (
              <ul className="absolute left-0 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-40 overflow-y-auto shadow-lg z-10">
                {suggestions.map((product, index) => (
                  <li
                    key={product}
                    className={`px-4 py-2 cursor-pointer ${activeIndex === index ? "bg-gray-400 text-white" : "hover:bg-gray-400 hover:text-white"
                      }`}
                    onMouseDown={() => handleSuggestionClick(product)}
                  >
                    {product}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Navigation Links */}
          <ul className="flex flex-col lg:flex-row lg:space-x-4 space-y-4 lg:space-y-0 items-center">
            <li>
              <Link to="/" className="text-gray-600 no-underline hover:text-emerald-600 transition-transform duration-200 transform hover:scale-105">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="text-gray-600 no-underline hover:text-emerald-600 transition-transform duration-200 transform hover:scale-105">
                Products
              </Link>
            </li>
            {/* <li>
              <Link to="/product-management" className="text-gray-600 no-underline hover:text-emerald-600 transition-transform duration-200 transform hover:scale-105">
                Products Management
              </Link>
            </li> */}
            <li>
              <Link to="/signin" className="bg-emerald-600 no-underline text-white px-6 py-1 rounded-md whitespace-nowrap hover:bg-emerald-700 hover:scale-105 transition-transform duration-200">
                Logout
              </Link>
            </li>
            {/* <li>
              <Link to="/signup" className="bg-emerald-600 no-underline text-white px-6 py-1 rounded-md whitespace-nowrap hover:bg-emerald-700 hover:scale-105 transition-transform duration-200">
                Sign Up
              </Link>
            </li> */}
            <li>
              <Link to="/cart" className="text-gray-600 p-2 hover:text-black transition-transform duration-200">
                <FaShoppingCart />
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
