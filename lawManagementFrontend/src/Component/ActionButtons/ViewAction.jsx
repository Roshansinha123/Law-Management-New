import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewClientDetails = ({ clientId = "01234" }) => {
  const [formData, setFormData] = useState({
    clientId: "",
    clientName: "",
    contact: "",
    practice: "",
    lawyer: "",
  });

  const [isEditable, setIsEditable] = useState(false);
  const baseUrl = import.meta.env.VITE_APP_BASE_URL;

  // Fetch client data on component mount
  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const response = await axios.get(`${baseUrl}/client/get-client/${clientId}/`);
        setFormData(response.data);
      } catch (error) {
        console.error("Error fetching client data:", error);
      }
    };
    fetchClientData();
  }, [clientId, baseUrl]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = async () => {
    try {
      const response = await axios.put(
        `${baseUrl}/client/update-client/${formData.clientId}/`,
        formData
      );
      console.log("Client updated:", response.data);
      setIsEditable(false);
    } catch (error) {
      console.error("Error updating client:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Breadcrumb */}
      <div className="text-gray-600 mb-6 text-md sm:text-base">
        <span className="mr-2 cursor-pointer hover:underline">← Client Management</span>
        <span className="mx-1">▴</span>
        <span className="mr-2">Manage Client</span>
        <span className="mx-1">▴</span>
        <span className="font-semibold">View</span>
      </div>

      {/* Header and Edit Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
          View Client Details
        </h2>
        <button
          onClick={() => setIsEditable(true)}
          className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-[#3a5a75]"
        >
          Edit
        </button>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-gray-600 block mb-1">Client ID</label>
          <input
            type="text"
            name="clientId"
            value={formData.clientId}
            onChange={handleChange}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Client Name</label>
          <input
            type="text"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            readOnly={!isEditable}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Contact Number</label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            readOnly={!isEditable}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Legal Practice</label>
          <input
            type="text"
            name="practice"
            value={formData.practice}
            onChange={handleChange}
            readOnly={!isEditable}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Lawyer Assigned</label>
          <input
            type="text"
            name="lawyer"
            value={formData.lawyer}
            onChange={handleChange}
            readOnly={!isEditable}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-100">
          Previous
        </button>
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded hover:bg-[#3a5a75]"
        >
          Save
        </button>
        <button className="border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-100">
          Back to home
        </button>
      </div>
    </div>
  );
};

export default ViewClientDetails;
