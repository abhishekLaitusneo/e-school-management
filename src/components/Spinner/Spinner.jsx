import React from "react";

const Spinner = ({ size = "sm", color = "white" }) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-8 h-8 border-3",
  };

  const colorClasses = {
    white: "border-white border-t-transparent",
    gray: "border-gray-500 border-t-transparent",
    blue: "border-blue-500 border-t-transparent",
  };

  return (
    <div
      className={`animate-spin rounded-full ${sizeClasses[size]} ${colorClasses[color]}`}
    />
  );
};

export default Spinner;
