import React from "react";
import { motion } from "framer-motion";

const ProgressBar = ({ step, totalSteps }) => {
  return (
    <div className="flex items-center space-x-2">
      {[...Array(totalSteps)].map((_, index) => (
        <motion.div
          key={index}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: step > index ? 1 : 0.5 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={`h-2 w-44 rounded-full ${
            step > index ? "bg-emerald-600" : "bg-gray-300"
          }`}
        ></motion.div>
      ))}
    </div>
  );
};

export default ProgressBar;
