import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EditClientDetails = () => {
  const [formData, setFormData] = useState({
    client_id: "",
    client_name: "",
    phone_number: "",
    legal_Practice: "",
    lawyers_name: "",
  });

  const { client_id } = useParams();
  const navigate = useNavigate();
  const baseUrl = import.meta.env.VITE_APP_BASE_URL;

  // Fetch client data on mount
  useEffect(() => {
    const fetchClientData = async () => {
      try {
        const response = await axios.get(`${baseUrl}/client/get-client/${client_id}/`);
        const data = response.data?.data || response.data;

        setFormData({
          client_id: data.client_id || "",
          client_name: data.client_name || "",
          phone_number: data.phone_number || "",
          legal_Practice: data.legal_Practice || "",
          lawyers_name: data.lawyers_name || "",
          date_of_birth: data.date_of_birth || "",
          gender: data.gender || "",
          email: data.email || "",
          emergency_contact_person: data.emergency_contact_person || "",
          emergency_contact_phone: data.emergency_contact_phone || "",
          emergency_contact_relation: data.emergency_contact_relation || "",
          marital_status: data.marital_status || "",
          national_id: data.national_id || "",
          nationality: data.nationality || "",
        });
      } catch (error) {
        console.error("Error fetching client data:", error);
      }
    };

    if (client_id) fetchClientData();
  }, [client_id, baseUrl]);


  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle save/update
  const handleSave = async () => {
    try {
      const formPayload = new FormData();
      for (const key in formData) {
        formPayload.append(key, formData[key]);
      }
      const response = await axios.put(
        `${baseUrl}/client/update-client/${client_id}/`,
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log(response, "response");
      toast.success("Client details updated successfully!");
      navigate("/manage-client");
    } catch (error) {
      console.error("Error updating client:", error);
      toast.error("Failed to update client. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Breadcrumb */}
      <ToastContainer position="top-right" />
      <div className="text-gray-600 mb-6 text-md sm:text-base">
        <span
          className="mr-2 cursor-pointer hover:underline"
          onClick={() => navigate("/manage-client")}
        >
          ← Client Management
        </span>
        <span className="mx-1">▴</span>
        <span className="mr-2">Manage Client</span>
        <span className="mx-1">▴</span>
        <span className="font-semibold">Edit</span>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-700">
          Edit Client Details
        </h2>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div>
          <label className="text-gray-600 block mb-1">Client ID</label>
          <input
            type="text"
            name="client_id"
            value={formData.client_id}
            readOnly
            className="w-full border rounded px-4 py-2 bg-gray-100"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Client Name</label>
          <input
            type="text"
            name="client_name"
            value={formData.client_name}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Phone Number</label>
          <input
            type="text"
            name="phone_number"
            value={formData.phone_number}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Legal Practice</label>
          <input
            type="text"
            name="legal_Practice"
            value={formData.legal_Practice}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
        <div>
          <label className="text-gray-600 block mb-1">Lawyer Assigned</label>
          <input
            type="text"
            name="lawyers_name"
            value={formData.lawyers_name}
            onChange={handleChange}
            className="w-full border rounded px-4 py-2 bg-white"
          />
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded hover:bg-[#3a5a75]"
        >
          Save
        </button>
        <button
          onClick={() => navigate("/manage-client")}
          className="border border-gray-300 px-6 py-2 rounded text-gray-700 hover:bg-gray-100"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default EditClientDetails;
