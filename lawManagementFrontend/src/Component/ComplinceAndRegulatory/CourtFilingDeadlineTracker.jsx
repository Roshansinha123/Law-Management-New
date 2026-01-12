/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CourtFilingDeadlineTracker = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Court Filling Deadline Tracker");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // Form state
  const [formData, setFormData] = useState({
    tracker_id: "",
    case_id: "",
    client_name: "",
    advocate_name: "",
    court_name: "Select",
    case_type: "Select",
    filing_type: "Select",
    filing_deadline_date: "",
    days_remaining: "",
    status_indicator: "Select",
    reminder_schedule: "Select",
    document_preparation_status: "Select",
    last_document_updated: "",
    remarks: "",
    final_filing_status: "Select",
    action: "",
  });

  const tabs = [
  "Lawyer License Renewal Form",
    "Court Filling Deadline Tracker",
    "Legal Form and Auto-form Submission",
    "Government Complince Report",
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

  const validateForm = () => {
    const requiredFields = [
      "tracker_id",
      "case_id",
      "client_name",
      "advocate_name",
      "filing_deadline_date",
      "days_remaining",
      "last_document_updated",
    ];

    for (let field of requiredFields) {
      if (!formData[field] || formData[field].trim() === "") {
        return false;
      }
    }

    const selectFields = [
      "court_name",
      "case_type",
      "filing_type",
      "status_indicator",
      "reminder_schedule",
      "document_preparation_status",
      "final_filing_status",
    ];

    for (let field of selectFields) {
      if (formData[field] === "Select") {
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
        tracker_id: formData.tracker_id,
        case_id: formData.case_id,
        client_name: formData.client_name,
        advocate_name: formData.advocate_name,
        court_name: formData.court_name,
        case_type: formData.case_type,
        filing_type: formData.filing_type,
        filing_deadline_date: formData.filing_deadline_date,
        days_remaining: formData.days_remaining,
        status_indicator: formData.status_indicator,
        reminder_schedule: formData.reminder_schedule,
        document_preparation_status: formData.document_preparation_status,
        last_document_updated: formData.last_document_updated,
        remarks: formData.remarks,
        final_filing_status: formData.final_filing_status,
        action: formData.action,
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/filing-deadline-create/`,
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
        showToast(
          "Court filing deadline tracker submitted successfully!",
          "success"
        );
        console.log("Success:", responseData);

        // Reset form after successful submission
        setFormData({
          tracker_id: "",
          case_id: "",
          client_name: "",
          advocate_name: "",
          court_name: "Select",
          case_type: "Select",
          filing_type: "Select",
          filing_deadline_date: "",
          days_remaining: "",
          status_indicator: "Select",
          reminder_schedule: "Select",
          document_preparation_status: "Select",
          last_document_updated: "",
          remarks: "",
          final_filing_status: "Select",
          action: "",
        });
      } else {
        const errorData = await response.json();
        showToast("Failed to submit form. Please try again.", "error");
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

  const handleActionClick = (action) => {
    if (action === "Approved") {
      setFormData((prev) => ({
        ...prev,
        action: "Approved and ready for filing",
      }));
      submitForm();
    } else if (action === "Rejected") {
      showToast("Please check your information before submitting", "error");
    }
  };

  const courtOptions = [
    "Select",
    "Delhi High Court",
    "Supreme Court of India",
    "Mumbai High Court",
    "Calcutta High Court",
    "Madras High Court",
  ];
  const caseTypeOptions = [
    "Select",
    "Civil",
    "Criminal",
    "Commercial",
    "Family",
    "Constitutional",
  ];
  const filingTypeOptions = [
    "Select",
    "Petition",
    "Appeal",
    "Application",
    "Writ",
    "Review",
  ];
  const statusOptions = [
    "Select",
    "Pending",
    "In Progress",
    "Completed",
    "Overdue",
  ];
  const reminderOptions = [
    "Select",
    "Daily",
    "Weekly",
    "3 Days Before",
    "1 Week Before",
    "Custom",
  ];
  const documentStatusOptions = [
    "Select",
    "Not Started",
    "In Progress",
    "Completed",
    "Under Review",
  ];
  const filingStatusOptions = [
    "Select",
    "Not Filed",
    "Filed",
    "Under Process",
    "Rejected",
    "Accepted",
  ];

  const formFields = [
    {
      label: "Tracker ID",
      field: "tracker_id",
      type: "text",
      placeholder: "Enter Tracker ID",
    },
    {
      label: "Case ID",
      field: "case_id",
      type: "text",
      placeholder: "Enter Case ID",
    },
    {
      label: "Client Name",
      field: "client_name",
      type: "text",
      placeholder: "Enter Client Name",
    },
    {
      label: "Court Name",
      field: "court_name",
      type: "select",
      options: courtOptions,
    },
    {
      label: "Advocate Name",
      field: "advocate_name",
      type: "text",
      placeholder: "Enter Advocate Name",
    },
    {
      label: "Case Type",
      field: "case_type",
      type: "select",
      options: caseTypeOptions,
    },
    {
      label: "Filing Type",
      field: "filing_type",
      type: "select",
      options: filingTypeOptions,
    },
    {
      label: "Filing Deadline Date",
      field: "filing_deadline_date",
      type: "date",
    },
    {
      label: "Days Remaining",
      field: "days_remaining",
      type: "text",
      placeholder: "Enter Remaining days",
    },
    {
      label: "Status Indicator",
      field: "status_indicator",
      type: "select",
      options: statusOptions,
    },
    {
      label: "Reminder Schedule",
      field: "reminder_schedule",
      type: "select",
      options: reminderOptions,
    },
    {
      label: "Document Preparation Status",
      field: "document_preparation_status",
      type: "select",
      options: documentStatusOptions,
    },
  ];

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
        <span className="mr-1 hover:underline">Compliance & Regulatory</span>  <span> &nbsp;❯&nbsp; Court Filing
        Deadline Tracker </span>
      </div>

       <div className="flex justify-end mb-8">
          <span>
            <button
              onClick={() => navigate("/manage-court-filling")}
              className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
            >
              Manage Court Filling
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

      {/* Form */}
      <div className="space-y-5 w-full mt-10">
        {formFields.map((field, i) => (
          <div key={i} className="flex items-center gap-3">
            <label className="w-52 text-sm font-medium">{field.label}</label>
            {field.type === "select" ? (
              <select
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
                value={formData[field.field]}
                onChange={(e) => handleInputChange(field.field, e.target.value)}
              >
                {field.options.map((opt, index) => (
                  <option key={index} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.field]}
                onChange={(e) => handleInputChange(field.field, e.target.value)}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
              />
            )}
          </div>
        ))}

        {/* Last Document Update Row */}
        <div className="flex items-center gap-3">
          <label className="w-52 text-sm font-medium">
            Last Documents Updated
          </label>
          <input
            type="date"
            value={formData.last_document_updated}
            onChange={(e) =>
              handleInputChange("last_document_updated", e.target.value)
            }
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
          />
        </div>

        {/* Remarks */}
        <div className="flex w-full items-start gap-3">
          <label className="w-52 text-sm font-medium pt-2">Remarks</label>
          <textarea
            rows={3}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
            placeholder="Enter remarks..."
            value={formData.remarks}
            onChange={(e) => handleInputChange("remarks", e.target.value)}
          />
        </div>

        {/* Final Filing Status */}
        <div className="flex items-center gap-3">
          <label className="w-52 text-sm font-medium">
            Final Filing Status
          </label>
          <select
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
            value={formData.final_filing_status}
            onChange={(e) =>
              handleInputChange("final_filing_status", e.target.value)
            }
          >
            {filingStatusOptions.map((opt, index) => (
              <option key={index} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Action Field */}
        <div className="flex items-center gap-3">
          <label className="w-52 text-sm font-medium">Action</label>
          <input
            type="text"
            placeholder="Enter action to be taken"
            value={formData.action}
            onChange={(e) => handleInputChange("action", e.target.value)}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-4 mt-20">
        <button
            type="button"
            className="bg-white hover:bg-gray-100 border border-gray-400 px-6 py-2 rounded text-sm"
            onClick={() => navigate("/court-filling-deadline-tracker")}
          >
            Previous
          </button>
        <div className="relative">
          <select
            className="bg-[#2B4B65] hover:bg-[#3d5469] border text-white rounded px-3 py-2 text-md focus:outline-none appearance-none"
            onChange={(e) => {
              if (e.target.value !== "Action") {
                handleActionClick(e.target.value);
              }
            }}
            defaultValue="Action"
            disabled={isSubmitting}
          >
            <option value="Action">Action</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
        <button
          type="button"
          className="bg-white hover:bg-gray-100 border border-gray-400 px-4 py-2 rounded text-sm"
          onClick={() => navigate("/legal-form-auto-submission")}
        >
         next
        </button>
      </div>

      {/* Loading overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#2B4B65]"></div>
              <span>Submitting form...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourtFilingDeadlineTracker;
