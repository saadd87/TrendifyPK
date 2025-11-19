import React from "react";
import { FaStar } from "react-icons/fa";

const ProductReviews = ({ reviews }) => {
  return (
    <div className="mt-8 bg-gray-50 p-6 rounded shadow-md">
      <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
      {reviews.map((review, index) => (
        <div key={index} className="border-b pb-4 mb-4">
          <h4 className="font-semibold">{review.name}</h4>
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

export default ProductReviews;
