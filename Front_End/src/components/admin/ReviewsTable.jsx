import React from "react";

const ReviewsTable = () => {
  const dummyReviews = [
    { id: 1, user: "John Doe", product: "Headphones", rating: 5, status: "Approved" },
    { id: 2, user: "Jane Smith", product: "Earbuds", rating: 4, status: "Pending" },
    { id: 3, user: "Emily Johnson", product: "Smartwatch", rating: 3, status: "Rejected" },
  ];

  return (
    <table className="w-full bg-white rounded shadow text-left">
      <thead>
        <tr className="bg-gray-100">
          <th className="px-4 py-2">User</th>
          <th className="px-4 py-2">Product</th>
          <th className="px-4 py-2">Rating</th>
          <th className="px-4 py-2">Status</th>
          <th className="px-4 py-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {dummyReviews.map((review) => (
          <tr key={review.id} className="border-t">
            <td className="px-4 py-2">{review.user}</td>
            <td className="px-4 py-2">{review.product}</td>
            <td className="px-4 py-2">{review.rating}</td>
            <td className="px-4 py-2">{review.status}</td>
            <td className="px-4 py-2">
              <button className="text-green-600 hover:underline mr-4">Approve</button>
              <button className="text-red-600 hover:underline">Reject</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ReviewsTable;
