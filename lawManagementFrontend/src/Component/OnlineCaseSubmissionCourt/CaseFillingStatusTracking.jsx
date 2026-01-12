import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CaseFilingStatusTracking = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Case Filing Status Tracking");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    filing_case_id: "",
    filing_case_title: "",
    court_level: "",
    filing_court_name: "",
    filing_case_type: "",
    filing_status_date: "",
    current_status: "",
    next_hearing_date: "",
    judge_assigned: "",
    last_updated_at: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const filingNumber = localStorage.getItem("filingNumber") || "FILING-7890";
    const apiUrl = `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/update-courtcasefiling/${filingNumber}/`;

    try {
      const response = await fetch(apiUrl, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const responseData = await response.json();
      console.log("Update successful:", responseData);
      toast.success("Case details updated successfully!");

      setFormData({
        ...formData,
        filing_case_id: responseData.filing_case_id,
        filing_case_title: responseData.filing_case_title,
        court_level: responseData.court_level,
        filing_court_name: responseData.filing_court_name,
        filing_case_type: responseData.filing_case_type,
        current_status: responseData.current_status,
        judge_assigned: responseData.judge_assigned,
      });
    } catch (error) {
      console.error("Error updating case details:", error);
      toast.error("Failed to update case details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-4">
        <span className="cursor-pointer hover:underline">
          Online Submission Court Form
        </span>
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">{activeTab}</span>
      </div>

      {/* Manage Case Button */}
      <div className="flex justify-end mb-6">
        <button
          onClick={() => navigate("/manage-case-filling")}
          className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
        >
          Manage Case Filling
        </button>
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

      {/* Form */}
      <div className="bg-gray-100 mt-20">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form Rows - Horizontal layout */}
          <div className="space-y-6">
            {/* Row 1 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Case ID</label>
                <input
                  type="text"
                  name="filing_case_id"
                  placeholder="Enter case ID (e.g., FC-2025-00123)"
                  value={formData.filing_case_id}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>

              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Case Title</label>
                <input
                  type="text"
                  name="filing_case_title"
                  placeholder="Enter case title (e.g., Ananya Verma vs Vikram Mehra)"
                  value={formData.filing_case_title}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Court Level</label>
                <input
                  type="text"
                  name="court_level"
                  placeholder="Enter court level (e.g., High Court)"
                  value={formData.court_level}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>

              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Court Name</label>
                <input
                  type="text"
                  name="filing_court_name"
                  placeholder="Enter court name (e.g., Delhi High Court)"
                  value={formData.filing_court_name}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Court Type</label>
                <input
                  type="text"
                  name="filing_case_type"
                  placeholder="Enter court type (e.g., Civil)"
                  value={formData.filing_case_type}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>

              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Filing Date</label>
                <input
                  type="date"
                  name="filing_status_date"
                  value={formData.filing_status_date}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>
            </div>

            {/* Row 4 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Current Status</label>
                <input
                  type="text"
                  name="current_status"
                  placeholder="Enter current status (e.g., Under Scrutiny)"
                  value={formData.current_status}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>

              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Next Hearing</label>
                <input
                  type="date"
                  name="next_hearing_date"
                  value={formData.next_hearing_date}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>
            </div>

            {/* Row 5 */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Assigned Judge</label>
                <input
                  type="text"
                  name="judge_assigned"
                  placeholder="Enter judge name (e.g., Justice A.K. Yadav)"
                  value={formData.judge_assigned}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>

              <div className="flex-1 flex items-center">
                <label className="text-sm font-medium w-1/3">Last Updated</label>
                <input
                  type="date"
                  name="last_updated_at"
                  value={formData.last_updated_at}
                  onChange={handleChange}
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-2/3"
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 pt-6 mt-20">
            <button
              type="submit"
              disabled={isLoading}
              className={`bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61] ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/integration-with-government-portal")}
              className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
            >
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CaseFilingStatusTracking;