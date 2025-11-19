import React from "react";

const SubscriptionsTable = () => {
  const subscriptions = [
    { id: 1, store: "TechGadgets Store", plan: "Premium", fee: "$50/month", status: "Active" },
    { id: 2, store: "FashionHub", plan: "Standard", fee: "$30/month", status: "Pending" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Subscriptions Management</h1>
      <table className="w-full bg-white shadow-md rounded-lg">
        <thead className="bg-emerald-600 text-white">
          <tr>
            <th className="p-4">ID</th>
            <th className="p-4">Store Name</th>
            <th className="p-4">Plan</th>
            <th className="p-4">Fee</th>
            <th className="p-4">Status</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.map((subscription) => (
            <tr key={subscription.id} className="hover:bg-gray-100">
              <td className="p-4">{subscription.id}</td>
              <td className="p-4">{subscription.store}</td>
              <td className="p-4">{subscription.plan}</td>
              <td className="p-4">{subscription.fee}</td>
              <td className="p-4">{subscription.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubscriptionsTable;
