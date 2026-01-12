// src/components/common/FormButton.jsx
import React from "react";

const FormButton = ({ label, onClick, disabled = false, variant = "primary" }) => {
  const baseStyle = `
    w-[200px] 
    h-[50px] 
    rounded-[10px] 
    px-[10px] 
    py-[10px] 
    transition-all 
    font-medium 
    flex 
    items-center 
    justify-center 
    gap-[10px]
  `;

  const variants = {
    primary: "hover:bg-[#2B4B65] hover:text-white  text-black bg-white border border-balck",
    secondary: "hover:bg-[#2B4B65] hover:text-white   text-black bg-white  border border-balck",
    success: "hover:bg-[#2B4B65] hover:text-white   text-black bg-white  border border-balck",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      {label}
    </button>
  );
};

export default FormButton;
