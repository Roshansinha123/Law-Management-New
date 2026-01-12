import React from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ searchTerm, onSearch, placeholder }) => {
  return (
    <div className="relative">
      <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
      <input
        type="text"
        placeholder={placeholder || "Search..."}
        className="border px-3 py-2 rounded w-80 pl-10"
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
