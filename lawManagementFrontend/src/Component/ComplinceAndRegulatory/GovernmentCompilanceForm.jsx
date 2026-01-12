import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const GovernmentComplianceReportForm = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Government Compliance Report");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // Form state
  const [formData, setFormData] = useState({
    compliance_type: "Select",
    jurisdiction: "",
    generated_by: "Select",
    report_period: "",
    checklist_items: "",
    ai_risk_flags: "",
    summary: "",
    submission_status: "Select",
    submission_datetime: "",
    supporting_documents: null,
  });

  const tabs = [
    "Lawyer License Renewal Form",
    "Court Filling Deadline Tracker",
    "Legal Form and Auto-form Submission",
    "Government Compliance Report",
  ];

  // Toast component
  const Toast = ({ show, message, type, onClose }) => {
    if (!show) return null;

    const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";

    React.useEffect(() => {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }, [show, onClose]);

    return (
      <div
        className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center gap-2`}
      >
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-2 text-white hover:text-gray-200 font-bold"
        >
          ×
        </button>
      </div>
    );
  };

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
  };

  const hideToast = () => {
    setToast({ show: false, message: "", type: "" });
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "Lawyer License Renewal Form":
        navigate("/lawyer-license-renewal-form");
        break;
      case "Court Filling Deadline Tracker":
        navigate("/court-filling-deadline-tracker");
        break;
      case "Legal Form and Auto-form Submission":
        navigate("/legal-form-auto-submission");
        break;
      case "Government Complince Report":
        navigate("/government-compilance-form");
        break;
      default:
        break;
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      supporting_documents: file,
    }));
  };

  const validateForm = () => {
    const requiredFields = [
      "compliance_type",
      "jurisdiction",
      "generated_by",
      "report_period",
      "checklist_items",
      "ai_risk_flags",
      "summary",
      "submission_status",
      "submission_datetime",
    ];

    for (let field of requiredFields) {
      if (
        !formData[field] ||
        formData[field].trim() === "" ||
        formData[field] === "Select"
      ) {
        return false;
      }
    }

    return true;
  };

  const submitForm = async () => {
    if (!validateForm()) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = {
        compliance_type: formData.compliance_type,
        jurisdiction: formData.jurisdiction,
        generated_by: formData.generated_by,
        report_period: formData.report_period,
        checklist_items: formData.checklist_items,
        ai_risk_flags: formData.ai_risk_flags,
        summary: formData.summary,
        submission_status: formData.submission_status,
        submission_datetime: new Date(
          formData.submission_datetime
        ).toISOString(),
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/compliance-report-create/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(submitData),
        }
      );

      if (response.ok) {
        const responseData = await response.json();
        showToast("Compliance report submitted successfully!", "success");
        console.log("Success:", responseData);

        // Reset form after successful submission
        setFormData({
          compliance_type: "Select",
          jurisdiction: "",
          generated_by: "Select",
          report_period: "",
          checklist_items: "",
          ai_risk_flags: "",
          summary: "",
          submission_status: "Select",
          submission_datetime: "",
          supporting_documents: null,
        });
      } else {
        const errorData = await response.json();
        showToast("Failed to submit report. Please try again.", "error");
        console.error("Error:", errorData);
      }
    } catch (error) {
      showToast(
        "Network error. Please check your connection and try again.",
        "error"
      );
      console.error("Network error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveClick = () => {
    submitForm();
  };

  // Generate current datetime for submission_datetime field
  const getCurrentDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  React.useEffect(() => {
    // Set current datetime on component mount
    setFormData((prev) => ({
      ...prev,
      submission_datetime: getCurrentDateTime(),
    }));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <Toast
        show={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />

      {/* Breadcrumb */}
      <div className="text-xl text-gray-800 mb-4">
        <span className="mr-1 hover:underline"> Compliance & Regulatory </span> &nbsp;❯&nbsp;  <span> Government
        Compliance Report </span> 
      </div>
      <div className="flex justify-end mb-8">
        <span>
          <button
            onClick={() => navigate("/manage-gov-compilance")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Compilance
          </button>
        </span>
      </div>
      
      {/* Navigation Tabs */}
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

      {/* Form Container */}
      <div className="w-full mt-10">
        <div className="space-y-4 w-full">
          {/* Compliance Type */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Compliance Type
            </label>
            <select
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              value={formData.compliance_type}
              onChange={(e) =>
                handleInputChange("compliance_type", e.target.value)
              }
            >
              <option value="Select">Select</option>
              <option value="Environmental">Environmental</option>
              <option value="Financial">Financial</option>
              <option value="Safety">Safety</option>
              <option value="Legal">Legal</option>
              <option value="Tax">Tax</option>
            </select>
          </div>

          {/* Jurisdiction */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Jurisdiction
            </label>
            <input
              type="text"
              placeholder="ABC"
              value={formData.jurisdiction}
              onChange={(e) =>
                handleInputChange("jurisdiction", e.target.value)
              }
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Generated By */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Generated By
            </label>
            <select
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              value={formData.generated_by}
              onChange={(e) =>
                handleInputChange("generated_by", e.target.value)
              }
            >
              <option value="Select">Select</option>
              <option value="John Doe">John Doe</option>
              <option value="Jane Smith">Jane Smith</option>
              <option value="System Admin">System Admin</option>
            </select>
          </div>

          {/* Report Period */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Report Period
            </label>
            <input
              type="text"
              placeholder="Q1 2025"
              value={formData.report_period}
              onChange={(e) =>
                handleInputChange("report_period", e.target.value)
              }
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              
            />
          </div>

          {/* Checklist Items */}
          <div className="flex items-start gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700 pt-2">
              Checklist Items
            </label>
            <textarea
              placeholder="Dummy"
              value={formData.checklist_items}
              onChange={(e) =>
                handleInputChange("checklist_items", e.target.value)
              }
              rows={3}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          {/* AI Risk Flags */}
          <div className="flex items-start gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700 pt-2">
              AI Risk Flags
            </label>
            <div className="flex-1">
              <textarea
                value={formData.ai_risk_flags}
                onChange={(e) =>
                  handleInputChange("ai_risk_flags", e.target.value)
                }
                rows={4}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"
                placeholder="Enter risk flags here..."
              />
            </div>
          </div>

          {/* AI Generated Summary */}
          <div className="flex items-start gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700 pt-2">
              AI Generated Summary
            </label>
            <div className="flex-1">
              <textarea
                value={formData.summary}
                onChange={(e) => handleInputChange("summary", e.target.value)}
                rows={4}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 resize-none"
                placeholder="AI will generate compliance summary here..."
              />
            </div>
          </div>

          {/* Submission Status */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Submission Status
            </label>
            <select
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              value={formData.submission_status}
              onChange={(e) =>
                handleInputChange("submission_status", e.target.value)
              }
            >
              <option value="Select">Select</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Submission Date & Time */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Submission Date & Time
            </label>
            <input
              type="datetime-local"
              value={formData.submission_datetime}
              onChange={(e) =>
                handleInputChange("submission_datetime", e.target.value)
              }
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Supporting Documents */}
          <div className="flex items-center gap-4 w-full">
            <label className="w-40 text-sm font-medium text-gray-700">
              Supporting Documents
            </label>
            <div className="flex items-center gap-2 flex-1">
              <button
                type="button"
                className="bg-white border border-gray-300 rounded px-3 py-2 text-sm text-gray-600 hover:bg-gray-200"
              >
                Choose File To Upload
              </button>
              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="bg-[#2B4B65] text-white px-3 py-2 rounded text-sm hover:bg-blue-600 cursor-pointer"
              >
                Upload File
              </label>
              {formData.supporting_documents && (
                <span className="text-sm text-gray-600">
                  {formData.supporting_documents.name}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 mt-15">
           <button
            type="button"
            className="bg-white hover:bg-gray-100 border border-gray-400 px-6 py-2 rounded text-sm"
            onClick={() => navigate(-1)}
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleSaveClick}
            disabled={isSubmitting}
            className="bg-[#2B4B65] hover:bg-[#2D3748] text-white px-6 py-2 rounded text-sm font-medium disabled:opacity-50"
          >
            {isSubmitting ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            className="bg-white hover:bg-gray-100 border border-gray-400 px-6 py-2 rounded text-sm"
            onClick={() => console.log("Back button clicked")}
          >
            Back
          </button>
        </div>
      </div>

      {/* Loading overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#2B4B65]"></div>
              <span>Submitting report...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GovernmentComplianceReportForm;