import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white text-gray-600 text-center py-4 shadow">
      © {new Date().getFullYear()} TrendifyPK. All rights reserved.
    </footer>
  );
};

export default Footer;
