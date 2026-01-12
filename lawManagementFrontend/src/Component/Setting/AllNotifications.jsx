import React, { useState } from 'react';

const notifications = Array(5).fill({
  name: "John Doe",
  company: "Company name",
  message: "Jain Legal Associate Created Account",
  description: "Jain Legal Associate has created an account in the Law Firm System",
  date: "29-April-2025",
  avatar: "https://i.pravatar.cc/100",
});

const AllNotifications = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
    const [searchError, setSearchError] = useState("");
    
  const handleFilterClick = (filter) => setActiveFilter(filter);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearchError(value.trim() === "" ? "Search term cannot be empty" : "");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">

      {/* Search + Filters */}
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex flex-col w-full md:max-w-sm">
          <input
            type="text"
            name="search"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search here"
            className="border border-[#BABABA] bg-white rounded px-4 py-2"
          />
          {searchError && (
            <span className="text-sm text-red-500 mt-1">{searchError}</span>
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

      {/* Notifications List */}
      <div className="space-y-4">
        {notifications.map((note, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-center w-full md:w-2/3 bg-[#2B4B651A] border border-[#E5E7EB] p-4 rounded shadow-sm"
          >
            {/* Avatar & Name */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <img src={note.avatar} alt="avatar" className="w-12 h-12 rounded-full" />
              <div>
                <h4 className="font-semibold text-base">{note.name}</h4>
                <p className="text-sm text-gray-600">{note.company}</p>
              </div>
            </div>

            {/* Message & Buttons */}
            <div className="flex flex-col w-full md:w-auto gap-3 md:ml-6">
              <div>
                <h4 className="font-semibold text-base">{note.message}</h4>
                <p className="text-sm text-gray-600">{note.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="px-4 py-1 bg-[#2B4B65] text-white rounded-xl hover:bg-[#1f3a4d]">
                  Mark as Read
                </button>
                <button className="px-4 py-1 bg-[#2B4B65] text-white rounded-xl hover:bg-[#1f3a4d]">
                  Delete
                </button>
              </div>
            </div>

            {/* Date */}
            <div className="mt-2 md:mt-0 md:ml-auto">
              <span className="text-sm text-gray-500">{note.date}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-8">
        <button className="px-6 py-2 bg-[#2B4B65] text-white rounded hover:bg-[#1f3a4d]">
          Next
        </button>
      </div>
    </div>
  );
};

export default AllNotifications;
