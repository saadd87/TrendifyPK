import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
  { name: "John Doe", rating: 5, comment: "Amazing store with quality products!" },
  { name: "Jane Smith", rating: 4, comment: "Great selection, but delivery took a bit longer." },
];

const CustomerReviews = () => {
  return (
    <div className="mt-12 bg-gray-50 p-6 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>
      {reviews.map((review, index) => (
        <div key={index} className="border-b pb-4 mb-4">
          <h3 className="font-semibold">{review.name}</h3>
          <div className="flex items-center space-x-1 text-emerald-500">
            {[...Array(review.rating)].map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
          <p className="mt-2 text-gray-700">{review.comment}</p>
        </div>
      ))}
    </div>
  );
};

export default CustomerReviews;
