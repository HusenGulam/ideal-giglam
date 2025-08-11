import React from "react";

const Container = ({ children, className = "container" }) => {
  return (
    <div className={`w-[80%] mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container; 