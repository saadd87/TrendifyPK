import React from 'react';

const ConfirmationPopup = ({ onClose, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-md shadow-md text-center">
        <h3 className="text-xl font-semibold mb-4">Confirm Your Order</h3>
        <p className="text-gray-600 mb-6">Are you sure you want to place this order?</p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={onClose}
            className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300 hover:border-none transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700 hover:border-none transition"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationPopup;
