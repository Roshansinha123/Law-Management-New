import React from "react";

const Tabs = ({ tabs = [], activeTab, onTabChange }) => {
  return (
    <div className="flex space-x-4 border-b border-gray-200 mb-6">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 font-medium transition-colors duration-200 ${activeTab === tab
              ? "border-b-2 border-blue-600 text-blue-600"
              : "text-gray-600 hover:text-blue-600"
            }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
