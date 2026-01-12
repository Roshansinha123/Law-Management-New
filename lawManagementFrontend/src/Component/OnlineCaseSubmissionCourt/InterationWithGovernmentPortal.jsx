import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";

const IntegrationWithGovernmentPortal = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(
    "Integration with Government Portals"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [filingNumber, setFilingNumber] = useState("");

  // Initialize form data with API field names
  const [formData, setFormData] = useState({
    gov_case_id: "",
    gov_case_number: "",
    court_portal_source: "",
    gov_court_name: "",
    auto_fetched_status: "",
    gov_hearing_date: "",
    gov_judge_name: "",
    order_document_url: "",
    court_fees_paid: "",
    payment_receipt_url: "",
  });

  // Get filing number from local storage on component mount
  useEffect(() => {
    const storedFilingNumber = localStorage.getItem("filingNumber");
    if (storedFilingNumber) {
      setFilingNumber(storedFilingNumber);
    } else {
      // toast.error("Filing number not found. Please go back and fill form again");
    }
  }, [navigate]);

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
    if (!filingNumber) {
      toast.error("Filing number is missing");
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/update-courtcasefiling/${filingNumber}/`,
        formData
      );

      if (response.status === 200) {
        toast.success("Government portal information saved successfully!");
        // Remove filing number from local storage after successful API call
        // localStorage.removeItem("filingNumber");
      } else {
        toast.error("Failed to save information");
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error(
        error.response?.data?.message || "An error occurred while saving"
      );
    } finally {
      setIsLoading(false);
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
        <span className="font-semibold text-black">{activeTab}</span>
      </div>
      <div className="flex justify-end mb-8">
        <span>
          <button
            onClick={() => navigate("/manage-government-portal")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Government Portal
          </button>
        </span>
      </div>
      {/* Filing Number Display */}
      {filingNumber && (
        <div className="mb-4 bg-blue-50 p-3 rounded border border-blue-200">
          <span className="font-medium">Filing Number:</span> {filingNumber}
        </div>
      )}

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

      {/* Form */}
      <div className="bg-gray-100 mt-15">
        <div className="space-y-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Government Case ID
              </label>
              <input
                type="text"
                name="gov_case_id"
                placeholder="Enter government case ID"
                value={formData.gov_case_id}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Government Case Number
              </label>
              <input
                type="text"
                name="gov_case_number"
                placeholder="Enter government case number"
                value={formData.gov_case_number}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Court Portal Source
              </label>
              <input
                type="text"
                name="court_portal_source"
                placeholder="Enter portal source"
                value={formData.court_portal_source}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Government Court Name
              </label>
              <input
                type="text"
                name="gov_court_name"
                placeholder="Enter government court name"
                value={formData.gov_court_name}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Auto-Fetched Status
              </label>
              <input
                type="text"
                name="auto_fetched_status"
                placeholder="Enter status"
                value={formData.auto_fetched_status}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Government Hearing Date
              </label>
              <input
                type="date"
                name="gov_hearing_date"
                value={formData.gov_hearing_date}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Government Judge Name
              </label>
              <input
                type="text"
                name="gov_judge_name"
                placeholder="Enter government judge name"
                value={formData.gov_judge_name}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Order Document URL
              </label>
              <input
                type="text"
                name="order_document_url"
                placeholder="Enter document URL"
                value={formData.order_document_url}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Court Fees Paid
              </label>
              <input
                type="text"
                name="court_fees_paid"
                placeholder="Enter court fee status"
                value={formData.court_fees_paid}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>

            <div className="flex items-center">
              <label className="text-sm font-medium w-1/3">
                Payment Receipt URL
              </label>
              <input
                type="text"
                name="payment_receipt_url"
                placeholder="Enter receipt URL"
                value={formData.payment_receipt_url}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm flex-1"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-25 flex justify-center gap-4">
            <button
              className={`bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61] ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save"}
            </button>
            <button
              className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntegrationWithGovernmentPortal;