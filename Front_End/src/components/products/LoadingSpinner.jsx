import React from 'react';

const LoadingSpinner = () => (
  <div className="w-screen flex justify-center items-center h-96 ">
    <div className="spinner-border animate-spin inline-block w-12 h-12 border-4 rounded-full border-t-emerald-600" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
  </div>
);

export default LoadingSpinner;
