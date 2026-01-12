import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ViewClientDetails = () => {
  const [formData, setFormData] = useState({
    client_id: "",
    client_name: "",
    phone_number: "",
    legal_Practice: "",
    lawyers_name: "",
  });

  const navigate = useNavigate();
  const { client_id } = useParams();

  // Fetch client data on component mount
  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/client/get-client/${client_id}/`);
        setFormData(response.data.data);
      } catch (error) {
        toast.error("Error fetching client data:", error);
      }
    };
    if (client_id) {
      fetchClientData();
    }
  }, [client_id]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Breadcrumb */}
      <ToastContainer position="top-right" />
      <div className="text-gray-600 mb-6 text-md sm:text-base">
        <span className="mr-2 cursor-pointer hover:underline">
          ← Client Management
        </span>
        <span className="mx-1">▴</span>
        <span className="mr-2">Manage Client</span>
        <span className="mx-1">▴</span>
        <span className="font-semibold">View</span>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
          View Client Details
        </h2>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-gray-600 block mb-1">Client ID</label>
          <input
            type="text"
            name="clientId"
            value={formData.client_id}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Client Name</label>
          <input
            type="text"
            name="clientName"
            value={formData.client_name}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Contact Number</label>
          <input
            type="text"
            name="contact"
            value={formData.phone_number}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Legal Practice</label>
          <input
            type="text"
            name="practice"
            value={formData.legal_Practice}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Lawyer Assigned</label>
          <input
            type="text"
            name="lawyer"
            value={formData.lawyers_name}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          disabled
          className="bg-[#2B4B65] text-white px-6 py-2 rounded hover:bg-[#3a5a75]"
        >
          Save
        </button>
        <button
          onClick={() => navigate("/manage-client")}
          className="border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-100"
        >
          Back to home
        </button>
      </div>
    </div>
  );
};

export default ViewClientDetails;
