import React from "react";
import { motion } from "framer-motion";

const NoDataState = ({
  title = "No Data Found",
  subtitle = "Nothing to display right now.",
  icon = "?"
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full bg-white rounded-3xl border border-gray-100 shadow-sm py-16 px-6 flex flex-col items-center justify-center text-center"
    >
      {/* Icon */}
      <div className="w-16 h-16 rounded-full border-2 border-gray-200 flex items-center justify-center text-gray-400 text-2xl font-bold mb-5">
        {icon}
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold text-gray-700">
        {title}
      </h2>

      {/* Subtitle */}
      <p className="text-sm text-gray-500 mt-2 max-w-md">
        {subtitle}
      </p>
    </motion.div>
  );
};

export default NoDataState;