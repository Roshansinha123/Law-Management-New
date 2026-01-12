import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientLegalHistoryDetails = () => {
  const [activeTab, setActiveTab] = useState("Legal History Details");

  const tabs = [
    "Personal Details",
    "Identity Proof Upload",
    "Residential Information",
    "Legal History Details",
    "Criminal Record",
    "Terms Of Engagement",
  ];

  const [formData, setFormData] = useState({
    legalHistory: "false", // "true" or "false"
    case_number: "",
    case_title: "",
    case_type: "",
    court_name: "",
    filing_date: "",
    opposing_party_name: "",
    lawyers_name: "",
    legal_document_file: null,
    case_summaries: "",
    final_judgment_date: "",
    remarks: "",
    current_status: "",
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

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem("legalHistoryDetails", JSON.stringify(formData));
      toast.success("Legal History Details saved successfully");
    } catch (error) {
      console.error("Failed to save data:", error);
      toast.error("Failed to save Legal History Details data.");
    }
  };

  const handleNext = () => {
    // Save the form data to localStorage
    const storedData = localStorage.getItem("clientData");
    const parsedData = storedData ? JSON.parse(storedData) : {};
    const updatedData = {
      ...parsedData,
      ...formData,
    };
    localStorage.setItem("clientData", JSON.stringify(updatedData));
    console.log("Updated Client Data:", updatedData);
    navigate("/client-criminal-record");
  };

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

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" />
      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Client Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Register New Client
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Legal History Details</span>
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
      <h2 className="text-lg font-semibold mb-4">Legal History Details</h2>

      {/* Checkboxes */}
      <div className="flex gap-4 mb-6 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="w-4 h-4"
            checked={formData.legalHistory === "false"}
            onChange={() => setFormData({ ...formData, legalHistory: "false" })}
          />
          No Past Case Available
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            className="w-4 h-4"
            checked={formData.legalHistory === "true"}
            onChange={() => setFormData({ ...formData, legalHistory: "true" })}
          />
          Add New Case
        </label>
      </div>

      {/* Conditional Rendering */}
      {formData.legalHistory === "false" ? (
        <div className="text-center text-lg font-semibold text-gray-600 mt-10">
          NO PAST CASES AVAILABLE
        </div>
      ) : formData.legalHistory === "true" ? (
        <>
          {/* Form Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Case Number/FIR Number
                </label>
                <input
                  type="text"
                  name="case_number"
                  value={formData.case_number}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">Case Type</label>
                <select
                  name="case_type"
                  value={formData.case_type}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option>Select Case Type</option>
                  <option>Criminal</option>
                  <option>Civil</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">Filing Date</label>
                <input
                  type="date"
                  name="filing_date"
                  value={formData.filing_date}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Lawyer’s Name & Firm
                </label>
                <input
                  type="text"
                  name="lawyers_name"
                  value={formData.lawyers_name}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Case Summaries
                </label>
                <input
                  type="text"
                  name="case_summaries"
                  value={formData.case_summaries}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Current Status
                </label>
                <select
                  name="current_status"
                  value={formData.current_status}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option>Select</option>
                  <option>Open</option>
                  <option>Closed</option>
                  <option>In Progress</option>
                </select>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">Case Title</label>
                <input
                  type="text"
                  name="case_title"
                  value={formData.case_title}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">Court Name</label>
                <input
                  type="text"
                  name="court_name"
                  value={formData.court_name}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Opposing Party Name
                </label>
                <input
                  type="text"
                  name="opposing_party_name"
                  value={formData.opposing_party_name}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Legal Documents Upload
                </label>
                <input
                  type="file"
                  name="legal_document_file"
                  onChange={handleFileChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">
                  Final Judgment Date
                </label>
                <input
                  type="date"
                  name="final_judgment_date"
                  value={formData.final_judgment_date}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 text-sm font-medium">Remarks</label>
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  rows="4"
                ></textarea>
              </div>
            </div>
          </div>
        </>
      ) : null}
      {/* Buttons */}
      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => navigate("/client-residential-information")}
          className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
        >
          Previous
        </button>
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
        >
          Save
        </button>
        <button
          onClick={handleNext}
          className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ClientLegalHistoryDetails;
