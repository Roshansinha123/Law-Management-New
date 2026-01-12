import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpTrayIcon } from "@heroicons/react/24/outline";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientCriminalRecord = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Criminal Record");
  const [hasCriminalRecord, setHasCriminalRecord] = useState(false);
  const [formData, setFormData] = useState({
    criminal_record: false,
    case_id: "",
    offense: "",
    arrest_date: "",
    criminal_court: "",
    current_status: "",
    opponent_name: "",
    previous_lawyers: "",
    case_summaries_criminal: "",
    document_upload: null,
  });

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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      document_upload: file,
    }));
  };

  const handleCriminalRecordChange = (value) => {
    setHasCriminalRecord(value);
    setFormData((prev) => ({
      ...prev,
      criminal_record: value ? "true" : "false",
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem("criminalRecord", JSON.stringify(formData));
      toast.success("Criminal Record saved successfully");
    } catch (error) {
      console.error("Failed to save data:", error);
      toast.error("Failed to save Criminal Record data.");
    }
  };

  const handleNext = () => {
    // Save the form data to localStorage
    const storedData = localStorage.getItem("clientData");
    const parsedData = storedData ? JSON.parse(storedData) : {};
    const updatedData = {
      ...parsedData,
      ...formData,
      document_upload: null,
    };
    localStorage.setItem("clientData", JSON.stringify(updatedData));
    console.log("Updated Client Data:", updatedData);
    navigate("/terms-of-engagement");
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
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
        <span className="font-semibold text-black">Criminal Record</span>
      </div>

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

      <h2 className="text-lg font-semibold mb-4">Criminal Record</h2>

      <div className="flex items-center gap-6 mb-6">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="criminalRecord"
            value="yes"
            onChange={() => handleCriminalRecordChange(true)}
            checked={hasCriminalRecord === true}
          />
          Yes
        </label>
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="criminalRecord"
            value="no"
            onChange={() => handleCriminalRecordChange(false)}
            checked={hasCriminalRecord === false}
          />
          No
        </label>
      </div>

      {hasCriminalRecord === true ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Case Id</label>
              <input
                type="text"
                name="case_id"
                value={formData.case_id}
                onChange={handleChange}
                placeholder="Enter case ID"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Offence</label>
              <input
                type="text"
                name="offense"
                value={formData.offense}
                onChange={handleChange}
                placeholder="Enter offence"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Arrest Date</label>
              <input
                type="date"
                name="arrest_date"
                value={formData.arrest_date}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Court</label>
              <input
                type="text"
                name="criminal_court"
                value={formData.criminal_court}
                onChange={handleChange}
                placeholder="Enter court name"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Opponent Name</label>
              <input
                type="text"
                name="opponent_name"
                value={formData.opponent_name}
                onChange={handleChange}
                placeholder="Enter opponent name"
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
                <option>Select</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Closed">Closed</option>
                <option value="Appealed">Appealed</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Previous Lawyer
              </label>
              <input
                type="text"
                name="previous_lawyers"
                value={formData.previous_lawyers}
                onChange={handleChange}
                placeholder="Enter lawyer name"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Case Summary</label>
              <input
                type="text"
                name="case_summaries_criminal"
                value={formData.case_summaries_criminal}
                onChange={handleChange}
                placeholder="Enter summary"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Document Upload
              </label>
              <div className="flex-1 flex items-center gap-2 bg-white border border-gray-300 rounded px-3 py-2">
                <ArrowUpTrayIcon className="h-5 w-5 text-gray-500" />
                <input
                  type="file"
                  onChange={handleFileChange}
                  className="flex-1 text-sm text-gray-700 outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      ) : hasCriminalRecord === false ? (
        <div className="text-center text-gray-600 text-sm mt-6">
          No criminal record available.
        </div>
      ) : null}

      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => navigate("/client-legal-history-details")}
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

export default ClientCriminalRecord;
