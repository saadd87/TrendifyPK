import React from "react";
import { BiDetail } from "react-icons/bi";

const ProductSpecifications = ({ specifications }) => {
  if (!Array.isArray(specifications) || specifications.length === 0) {
    return <p className="text-gray-500">No specifications available.</p>;
  }

  return (
    <div className="mt-8 bg-white p-6 rounded shadow-md">
      <h3 className="text-xl font-bold flex items-center space-x-2">
        <BiDetail className="text-emerald-600" />
        <span>Specifications</span>
      </h3>
      <table className="w-full mt-4 border-collapse">
        <tbody>
          {specifications.map((spec, index) => (
            <tr key={index} className="border-b">
              <td className="py-2 font-semibold">{spec.key}</td>
              <td className="py-2">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductSpecifications;
