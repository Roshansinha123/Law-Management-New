import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Navigation Buttons */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button className="px-4 py-2 bg-white border rounded shadow">
          Edit Profile
        </button>
        <button className="px-4 py-2 bg-white border rounded shadow">
          Notification
        </button>
        <button className="px-4 py-2 bg-white border rounded shadow">
          Contact Us
        </button>
        <button className="px-4 py-2 bg-white border rounded shadow">
          About Us
        </button>
        <button className="px-4 py-2 bg-blue-500 text-white rounded shadow">
          Term and Conditions
        </button>
        <button className="px-4 py-2 bg-white border rounded shadow">
          Privacy Policy
        </button>
        <button className="px-4 py-2 bg-white border rounded shadow">
          Help
        </button>
      </div>

      {/* Content Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        {/* Simulated Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border p-2 rounded mb-4 bg-gray-50">
          <button className="text-sm px-2 py-1 border rounded">B</button>
          <button className="text-sm px-2 py-1 border rounded italic">I</button>
          <button className="text-sm px-2 py-1 border rounded underline">
            U
          </button>
          {/* Add more simulated toolbar buttons as needed */}
        </div>

        {/* Text Area */}
        <textarea
          className="w-full h-[500px] p-4 border rounded resize-none text-sm"
          defaultValue={`Introduction
Welcome to our website. If you continue to browse and use this website, you are agreeing to comply with and be bound by the following terms and conditions...

[Include the full terms here as shown in the image]`}
        ></textarea>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-4">
          <button className="px-6 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600">
            Update
          </button>
          <button className="px-6 py-2 bg-gray-300 text-gray-800 rounded shadow hover:bg-gray-400">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
