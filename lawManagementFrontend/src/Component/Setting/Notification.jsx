import React, { useState } from "react";

export default function Notification() {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchError, setSearchError] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const handleFilterClick = (filter) => setActiveFilter(filter);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearchError(value.trim() === "" ? "Search term cannot be empty." : "");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div className="w-full md:w-1/2">
          <input
            type="text"
            name="search"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search here"
            className="border border-[#BABABA] bg-white rounded px-4 py-2 w-full"
          />
          {searchError && (
            <span className="text-sm text-red-600 mt-1 block">
              {searchError}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", "Unread", "Mark as read", "Deleted"].map((filter) => (
            <button
              key={filter}
              onClick={() => handleFilterClick(filter)}
              className={`px-3 py-1 text-sm rounded border ${
                activeFilter === filter
                  ? "bg-[#2B4B65] text-white"
                  : "border-[#BABABA] text-black"
              } hover:bg-[#2B4B65] hover:text-white transition`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="font-semibold text-lg mb-2">Priority Alerts</h2>

        <div className="border-l-4 md:w-2/3 w-full flex flex-col md:flex-row justify-between border-yellow-500 bg-yellow-100 p-4 mb-4 rounded">
          <div>
            <p className="font-medium">New Account Request</p>
            <p>John Smith (ID: EMP001)</p>
            <p className="text-sm text-gray-500 mb-2">
              Assistant Advocate - Civil
            </p>
            <p className="text-xs text-gray-400 mb-2">Requested 2 hours ago</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0 items-center">
            <button className="bg-green-600 h-10 text-white px-4 rounded hover:bg-green-700">
              Approve
            </button>
            <button className="border h-10 border-[#BABABA] px-4 rounded hover:bg-[#2B4B65] hover:text-white">
              Reject
            </button>
          </div>
        </div>

        <div className="border-l-4 md:w-2/3 w-full flex flex-col md:flex-row justify-between border-red-500 bg-red-100 p-4 rounded">
          <div>
            <p className="font-medium">Account Deactivation Request</p>
            <p>Sarah Johnson (ID: EMP045)</p>
            <p className="text-sm text-gray-500 mb-2">Legal Firm - Legal</p>
            <p className="text-xs text-gray-400 mb-2">
              Requested 30 minutes ago
            </p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0 items-center">
            <button className="bg-yellow-600 h-10 text-white px-4 rounded hover:bg-yellow-700">
              Process
            </button>
            <button className="border h-10 border-[#BABABA] px-4 rounded hover:bg-[#2B4B65] hover:text-white">
              View Details
            </button>
          </div>
        </div>
      </div>

      <div className="w-full md:w-2/3 border border-gray-300 px-4 py-4 rounded">
        <h2 className="font-semibold text-lg mb-4">Notification History</h2>

        <div className="flex flex-col gap-4">
          <div>
            <div className="flex justify-between">
              <div>
                <span className="font-medium text-green-700">
                  Michael Brown (EMP089)
                </span>{" "}
                - Account Creation -{" "}
                <span className="text-green-600">Completed</span>
              </div>
              <p className="text-gray-800 text-xs">2 hours ago</p>
            </div>
            <p className="text-gray-500 text-xs">Processed By - Admin User</p>
          </div>

          <div>
            <div className="flex justify-between">
              <div>
                <span className="font-medium text-green-700">
                  Emily Wilson (EMP076)
                </span>{" "}
                - Password Reset -{" "}
                <span className="text-green-600">Completed</span>
              </div>
              <p className="text-gray-800 text-xs">5 hours ago</p>
            </div>
            <p className="text-gray-500 text-xs">Processed By - System</p>
          </div>
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <button className="bg-[#2B4B65] text-white hover:bg-[#1f3a4d] px-6 py-2 rounded">
          Back
        </button>
      </div>
    </div>
  );
}
