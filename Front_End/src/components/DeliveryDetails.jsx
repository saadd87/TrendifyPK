import React from "react";
import { FaShippingFast } from "react-icons/fa";

const DeliveryDetails = ({ details }) => {
  return (
    <div className="border p-4 rounded shadow-sm bg-gray-50">
      <h3 className="text-xl font-bold flex items-center space-x-2">
        <FaShippingFast className="text-emerald-600" />
        <span>Delivery Details</span>
      </h3>
      <ul className="mt-2 space-y-2">
        <li>
          <strong>Charges:</strong> {details.charges}
        </li>
        <li>
          <strong>Estimated Time:</strong> {details.time}
        </li>
        <li>
          <strong>Region:</strong> {details.region}
        </li>
      </ul>
    </div>
  );
};

export default DeliveryDetails;
