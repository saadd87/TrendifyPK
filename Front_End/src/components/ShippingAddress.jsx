import React, { useState, useEffect } from "react";


const ShippingAddress = ({ onAddressChange, onNameChange, onAddressUpdate }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    const isValid = name.trim() !== "" && address.trim() !== "";
    onAddressChange(isValid);
  }, [name, address, onAddressChange]);

  const handleNameChange = (e) => {
    setName(e.target.value);
    onNameChange(e.target.value);
  };

  const handleAddressChange = (e) => {
    setAddress(e.target.value);
    onAddressUpdate(e.target.value);
  };

  return (
    <div className="bg-white p-4 shadow-md rounded-md">
      <h3 className="text-xl font-semibold mb-4">Shipping Address</h3>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Receiver's Name"
          value={name}
          onChange={handleNameChange}
          className="w-full bg-white border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={handleAddressChange}
          className="w-full bg-white border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
        />
      </div>
    </div>
  );
};


export default ShippingAddress;