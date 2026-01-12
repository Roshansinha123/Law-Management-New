import React from "react";

const AddNew = ({ entityName, onClick }) => {
  return (
    <button
      className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-gray-700"
      onClick={onClick}
    >
      Add New {entityName}
    </button>
  );
};

export default AddNew;
