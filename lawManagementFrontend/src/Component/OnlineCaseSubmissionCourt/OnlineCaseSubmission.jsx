import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OnlineCaseSubmission = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(
    "Online Case Submission(Direct e-filing to Court)"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    client_name: "",
    case_title: "",
    case_type: "",
    filing_category: "",
    filing_description: "",
    court_type: "",
    court_name: "",
    created_at: "",
    submit_to_court_portal: "",
    filing_date: "",
    filing_number: "",
    tracking_id: "",
    assigned_judge: "",
    hearing_date: "",
    status: "",
    receipt_url: "",
  });

  const tabs = [
    "Online Case Submission(Direct e-filing to Court)",
    "Auto-Fill Legal Forms",
    "Case Filing Status Tracking",
    "Integration with Government Portals",
  ];
  
  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "Online Case Submission(Direct e-filing to Court)":
        navigate("/online-case-submission");
        break;
      case "Auto-Fill Legal Forms":
        navigate("/auto-filling-legal-form");
        break;
      case "Case Filing Status Tracking":
        navigate("/case-filing-status-tracking");
        break;
      case "Integration with Government Portals":
        navigate("/integration-with-government-portal");
        break;
      default:
        break;
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/courtcasefiling-create/`,
        formData
      );

      if (response.data?.data?.filing_number) {
        localStorage.setItem("filingNumber", response.data.data.filing_number);
      }
      toast.success("Form saved successfully!");
      setSuccessMessage("Case submitted successfully!");

      setTimeout(() => {
        navigate("/auto-filling-legal-form");
      }, 1500);
    } catch (error) {
      setErrorMessage(
        toast.error("Failed to save form. Please try again."),
        error.response?.data?.message ||
          "An error occurred while submitting the case. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" autoClose={3000} />
      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Online Submission Court Form
        </span>
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">
          Online Case Submission(Direct e-filing to Court)
        </span>
      </div>
     
      <div className="flex justify-end mb-8">
        <span>
          <button
            onClick={() => navigate("/manage-online-case")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Online Case 
          </button>
        </span>
      </div>
      
      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
              activeTab === tab
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Success and Error Messages */}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {errorMessage}
        </div>
      )}

      {/* Form */}
      <div className="mb-10 mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Column 1 */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Client Name</label>
              <input
                type="text"
                name="client_name"
                placeholder="Enter full name"
                value={formData.client_name}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Case Title</label>
              <input
                type="text"
                name="case_title"
                placeholder="Enter case title"
                value={formData.case_title}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Case Type</label>
              <input
                type="text"
                name="case_type"
                placeholder="Enter case type"
                value={formData.case_type}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Filing Category</label>
              <input
                type="text"
                name="filing_category"
                placeholder="Enter filing category"
                value={formData.filing_category}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Court Type</label>
              <select
                name="court_type"
                value={formData.court_type}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              >
                <option value="">Select Court Type</option>
                <option value="High Court">High Court</option>
                <option value="District Court">District Court</option>
              </select>
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Court Name</label>
              <input
                type="text"
                name="court_name"
                placeholder="Enter court name"
                value={formData.court_name}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Created At</label>
              <input
                type="date"
                name="created_at"
                value={formData.created_at}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
            
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Receipt URL</label>
              <input
                type="text"
                name="receipt_url"
                placeholder="Enter receipt link"
                value={formData.receipt_url}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Court Portal</label>
              <input
                type="text"
                name="submit_to_court_portal"
                placeholder="Enter portal link"
                value={formData.submit_to_court_portal}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Filing Date</label>
              <input
                type="date"
                name="filing_date"
                value={formData.filing_date}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Filing Number</label>
              <input
                type="text"
                name="filing_number"
                placeholder="Enter filing number"
                value={formData.filing_number}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Tracking ID</label>
              <input
                type="text"
                name="tracking_id"
                placeholder="Enter tracking ID"
                value={formData.tracking_id}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Assigned Judge</label>
              <input
                type="text"
                name="assigned_judge"
                placeholder="Enter judge name"
                value={formData.assigned_judge}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Hearing Date</label>
              <input
                type="date"
                name="hearing_date"
                value={formData.hearing_date}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="text-sm font-medium w-1/3">Status</label>
              <input
                type="text"
                name="status"
                placeholder="Enter status"
                value={formData.status}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>
        </div>

        {/* Filing Description (full width) */}
        <div className="mt-6 flex items-start gap-4">
          <label className="text-sm font-medium mt-2 w-1/6">Filing Description</label>
          <textarea
            name="filing_description"
            rows={6}
            value={formData.filing_description}
            onChange={handleChange}
            className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
            placeholder="Type your Description..."
          />
        </div>

        {/* Buttons */}
        <div className="mt-25 flex justify-center gap-6">
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`bg-[#2B4B65] text-white px-8 py-2 rounded text-sm hover:bg-[#334c61] ${
              isSubmitting ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
          <button
            onClick={() => navigate("/auto-filling-legal-form")}
            className="border border-gray-400 px-8 py-2 rounded text-sm hover:bg-gray-200"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnlineCaseSubmission;