import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientTermsOfEngagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Terms Of Engagement");
  const [formData, setFormData] = useState({
    specific_Assignment: "",
    fees_structure: "",
    start_date: "",
    end_date: "",
    current_status: "",
    legal_Practice: "",
  });

  useEffect(() => {
    // Load saved data from localStorage if available
    const savedData = localStorage.getItem("clientData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData((prev) => ({
        ...prev,
        ...parsedData,
      }));
    }
  }, []);

  const [loading, setLoading] = useState(false);

  const tabs = [
    "Personal Details",
    "Identity Proof Upload",
    "Residential Information",
    "Legal History Details",
    "Criminal Record",
    "Terms Of Engagement",
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "Personal Details":
        navigate("/client-personal-details");
        break;
      case "Identity Proof Upload":
        navigate("/identity-proof-upload");
        break;
      case "Residential Information":
        navigate("/client-residential-information");
        break;
      case "Legal History Details":
        navigate("/client-legal-history-details");
        break;
      case "Criminal Record":
        navigate("/client-criminal-record");
        break;
      case "Terms Of Engagement":
        navigate("/terms-of-engagement");
        break;
      default:
        break;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Function to clear the form
  const clearForm = () => {
    setFormData({
      specific_Assignment: "",
      fees_structure: "",
      start_date: "",
      end_date: "",
      current_status: "",
      legal_Practice: "",
    });
  };

  const handleSave = async () => {
    try {
      setLoading(true);

      // Retrieve all form parts
      const clientData = JSON.parse(localStorage.getItem("clientData") || "{}");
      const identityProofData = JSON.parse(localStorage.getItem("identityProofData") || "{}");
      const clientResidentialInfo = JSON.parse(localStorage.getItem("clientResidentialInfo") || "{}");
      const legalHistoryDetails = JSON.parse(localStorage.getItem("legalHistoryDetails") || "{}");
      const criminalRecord = JSON.parse(localStorage.getItem("criminalRecord") || "{}");

      const combinedData = {
        ...clientData,
        ...identityProofData,
        ...clientResidentialInfo,
        ...legalHistoryDetails,
        ...criminalRecord,
        ...formData,
      };

      const formDataToSend = new FormData();

      // Handle file fields correctly
      const fileFields = ["photo", "aadhaar_file", "pan_file", "legal_document_file"];

      for (const key in combinedData) {
        const value = combinedData[key];

        if (fileFields.includes(key)) {
          if (value && typeof value === "object" && value instanceof File) {
            // If it's already a File object (from input)
            formDataToSend.append(key, value);
          } else if (value && typeof value === "string" && value.startsWith("data:")) {
            // If it's a base64 string (from FileReader)
            const mimeMatch = value.match(/^data:(.*);base64,/);
            const mimeType = mimeMatch ? mimeMatch[1] : "application/octet-stream";
            const ext = mimeType.split("/")[1];
            const file = base64ToFile(value, `${key}.${ext}`, mimeType);
            formDataToSend.append(key, file);
          }
          // Else: skip appending the file entirely if it's null/empty
        } else {
          // Append all other fields
          if (value !== undefined && value !== null) {
            formDataToSend.append(key, value);
          }
        }
      }

      // API call
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/register-client/`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Form submitted successfully:", response.data);
      // Cleanup
      clearForm();
      localStorage.removeItem("clientData");
      localStorage.removeItem("identityProofData");
      localStorage.removeItem("clientResidentialInfo");
      localStorage.removeItem("legalHistoryDetails");
      localStorage.removeItem("criminalRecord");

      toast.success("Client registration successfully");
      navigate("/manage-client");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Submission failed. See console for details.");
    } finally {
      setLoading(false);
    }
  };

  // Helper to convert base64 string to File
  const base64ToFile = (base64, filename, mimeType) => {
    const byteString = atob(base64.split(",")[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    return new File([ab], filename, { type: mimeType });
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Breadcrumb */}
      <ToastContainer position="top-right" />
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Client Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Register New Client
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Terms of Engagement</span>
      </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${activeTab === tab
              ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold mb-4">Terms of Engagement</h2>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">
              Specific Assignment
            </label>
            <textarea
              name="specific_Assignment"
              value={formData.specific_Assignment}
              onChange={handleChange}
              rows={8}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              placeholder="Type your assignment..."
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Start Date</label>
            <input
              type="date"
              name="start_date"
              value={formData.start_date}
              onChange={handleChange}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Current Status</label>
            <select
              name="current_status"
              value={formData.current_status}
              onChange={handleChange}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">Select</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Fees Structure</label>
            <textarea
              name="fees_structure"
              value={formData.fees_structure}
              onChange={handleChange}
              rows={6}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              placeholder="Type fees structure..."
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">End Date</label>
            <input
              type="date"
              name="end_date"
              value={formData.end_date}
              onChange={handleChange}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Legal Practice</label>
            <select
              name="legal_Practice"
              value={formData.legal_Practice}
              onChange={handleChange}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            >
              <option value="">Select</option>
              <option value="civil">Civil</option>
              <option value="criminal">Criminal</option>
            </select>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-30 flex justify-center gap-4">
        <button
          onClick={() => navigate("/client-criminal-record")}
          className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
        >
          Previous
        </button>
        <button
          onClick={handleSave}
          disabled={loading}
          className={`px-6 py-2 rounded text-sm text-white ${loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-[#2B4B65] hover:bg-[#334c61]"
            }`}
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
};

export default ClientTermsOfEngagement;