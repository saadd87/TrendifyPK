// import React from "react";
// import { FaUserCircle } from "react-icons/fa";
// import { FiMenu } from "react-icons/fi";

// const DashboardHeader = ({ toggleSidebar }) => {
//   return (
//     <header className="bg-white shadow-md py-4 px-6 flex justify-between items-center sticky top-0 z-50">
//       <div className="flex items-center">
//         <button
//           className="lg:hidden text-gray-600 hover:text-gray-800 focus:outline-none mr-4"
//           onClick={toggleSidebar}
//         >
//           <FiMenu className="text-2xl" />
//         </button>
//         <h1 className="text-2xl font-bold text-emerald-600">Seller Dashboard</h1>
//       </div>
//       <div className="flex items-center space-x-4">
//         <p className="text-gray-600 ">Welcome, John Doe</p>
//         <FaUserCircle className="text-3xl text-emerald-600" />
//       </div>
//     </header>
//   );
// };

// export default DashboardHeader;
import React from 'react';
import { FaBars } from 'react-icons/fa';

const DashboardHeader = ({ toggleSidebar }) => {
  return (
    <header className="flex justify-between items-center p-4 bg-white text-emerald-600 font-bold">
      <button onClick={toggleSidebar} className="text-2xl bg-gray-100 hover:bg-gray-200 transition duration-200 border-none">
        <FaBars />
      </button>
      <div className="text-xl">Seller Dashboard</div>
    </header>
  );
};

export default DashboardHeader;


