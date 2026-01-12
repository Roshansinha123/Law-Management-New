// Dropdown.js
import React from 'react';

const Dropdown = ({ label, name, value, options, onChange }) => {
  return (
    <div className="flex items-center gap-10">
      <label className="w-32 font-medium mr-4">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-[437px] h-[50px] rounded-[10px] border-[1px] border-gray-300 px-[15px] py-[10px] gap-[10px]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
