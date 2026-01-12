/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LegalFormCreation = () => {
      const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(
    "Legal Form and Auto-form Submission"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // Form state
  const [formData, setFormData] = useState({
    form_id: "",
    template_name: "Select",
    form_type: "Select",
    filled_by: "",
    client_name: "",
    case_number: "",
    court_name: "Select",
    template_content: "",
    placeholders_used: "",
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
      "form_id",
      "filled_by",
      "client_name",
      "case_number",
      "template_content",
      "placeholders_used",
    ];

    for (let field of requiredFields) {
      if (!formData[field] || formData[field].trim() === "") {
        return false;
      }
    }

    if (
      formData.template_name === "Select" ||
      formData.form_type === "Select" ||
      formData.court_name === "Select"
    ) {
      return false;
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
        form_id: formData.form_id,
        template_name: formData.template_name,
        form_type: formData.form_type,
        filled_by: formData.filled_by,
        client_name: formData.client_name,
        case_number: formData.case_number,
        court_name: formData.court_name,
        template_content: formData.template_content,
        placeholders_used: formData.placeholders_used,
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/legal-form-create/`,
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
        showToast("Legal form created successfully!", "success");
        console.log("Success:", responseData);

        // Reset form after successful submission
        setFormData({
          form_id: "",
          template_name: "Select",
          form_type: "Select",
          filled_by: "",
          client_name: "",
          case_number: "",
          court_name: "Select",
          template_content: "",
          placeholders_used: "",
        });
      } else {
        const errorData = await response.json();
        showToast("Failed to create form. Please try again.", "error");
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

  const templateOptions = [
    "Select",
    "Form A",
    "Form B",
    "Form C",
    "Petition Template",
    "Notice Template",
  ];
  const formTypeOptions = [
    "Select",
    "Civil",
    "Criminal",
    "Family",
    "Corporate",
    "Tax",
  ];
  const courtOptions = [
    "Select",
    "Delhi District Court",
    "Mumbai High Court",
    "Supreme Court",
    "Kolkata High Court",
    "Chennai High Court",
  ];

  const formFields = [
    {
      label: "Template Name",
      field: "template_name",
      type: "select",
      options: templateOptions,
    },
    {
      label: "Form ID",
      field: "form_id",
      type: "text",
      placeholder: "0124",
    },
    {
      label: "Form Type",
      field: "form_type",
      type: "select",
      options: formTypeOptions,
    },
    {
      label: "Client Name",
      field: "client_name",
      type: "text",
      placeholder: "abcd",
      isBlue: true,
    },
    {
      label: "Case Number",
      field: "case_number",
      type: "text",
      placeholder: "0124",
    },
    {
      label: "Court Name",
      field: "court_name",
      type: "select",
      options: courtOptions,
    },
    {
      label: "Filled By",
      field: "filled_by",
      type: "text",
      placeholder: "Enter advocate name",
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
        <span className="mr-1 hover:underline"> Compliance & Regulatory</span> <span> &nbsp;❯&nbsp; Legal Form and
        Auto-form Submission </span>
      </div>
       <div className="flex justify-end mb-8">
          <span>
            <button
              onClick={() => navigate("/manage-legal-form")}
              className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
            >
              Manage Legal Form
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
      <div className="w-full mt-10 space-y-6">
        {/* Input Fields */}
        {formFields.map((field, index) => (
          <div key={index} className="flex items-center gap-3">
            <label
              className={`w-48 text-sm font-medium ${
                field.isBlue ? "" : ""
              }`}
            >
              {field.label}
            </label>
            {field.type === "select" ? (
              <select
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
                value={formData[field.field]}
                onChange={(e) => handleInputChange(field.field, e.target.value)}
              >
                {field.options.map((opt, i) => (
                  <option key={i} value={opt}>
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

        {/* Template Content */}
        <div className="flex items-start gap-3">
          <label className="w-48 text-sm font-medium pt-2">
            Template Content(Raw)
          </label>
          <textarea
            placeholder="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga..."
            value={formData.template_content}
            onChange={(e) =>
              handleInputChange("template_content", e.target.value)
            }
            rows={6}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none resize-vertical"
          />
        </div>

        {/* Placeholder Used */}
        <div className="flex items-center gap-3">
          <label className="w-48 text-sm font-medium">Placeholder Used</label>
          <input
            type="text"
            placeholder="Dummy"
            value={formData.placeholders_used}
            onChange={(e) =>
              handleInputChange("placeholders_used", e.target.value)
            }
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
        <button
          type="button"
          onClick={submitForm}
          disabled={isSubmitting}
          className="bg-[#2B4B65] hover:bg-[#3d5469] text-white px-4 py-2 rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="bg-white hover:bg-gray-100 border border-gray-400 px-4 py-2 rounded text-sm"
          onClick={() => navigate("/government-compilance-form")}
        >
          Next
        </button>
      </div>

      {/* Loading overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-[#2B4B65]"></div>
              <span>Creating form...</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LegalFormCreation;
