import React from "react";

const Settings = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <form className="bg-white shadow-md rounded-lg p-6">
        <div className="mb-4">
          <label className="block text-gray-700">Platform Name:</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 bg-white"
            defaultValue="TrendifyPK"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Admin Email:</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-lg p-2 bg-white"
            defaultValue="admin@trendifypk.com"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700">Default Subscription Fee:</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 bg-white"
            defaultValue="$30/month"
          />
        </div>
        <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-800">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;
