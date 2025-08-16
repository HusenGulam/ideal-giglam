import React from "react";

const Container = ({ children, className = "container" }) => {
  return (
    <div className={`w-[80%] mx-auto ${className} max-[400px]:w-[95%]`}>
      {children}
    </div>
  );
};

export default Container; 