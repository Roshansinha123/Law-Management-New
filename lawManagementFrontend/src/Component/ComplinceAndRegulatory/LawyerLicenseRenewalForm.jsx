/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LawyerLicenseRenewalForm = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Lawyer License Renewal Form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  // Form state
  const [formData, setFormData] = useState({
    compliance_id: "",
    lawyer_name: "",
    bar_council_number: "",
    bar_council_name: "",
    license_issue_date: "",
    license_expiry_date: "",
    renewal_due_alert_date: "",
    upload_documents: null,
    bar_council_url: "",
    payment_status: "Select",
    last_renewal_date: "",
    next_renewal_date: "",
    status: "Approved",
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

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      upload_documents: file,
    }));
  };

  const validateForm = () => {
    const requiredFields = [
      "compliance_id",
      "lawyer_name",
      "bar_council_number",
      "bar_council_name",
      "license_issue_date",
      "license_expiry_date",
      "renewal_due_alert_date",
      "bar_council_url",
      "last_renewal_date",
      "next_renewal_date",
    ];

    for (let field of requiredFields) {
      if (!formData[field] || formData[field].trim() === "") {
        return false;
      }
    }

    if (formData.payment_status === "Select") {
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
        compliance_id: formData.compliance_id,
        lawyer_name: formData.lawyer_name,
        bar_council_number: formData.bar_council_number,
        bar_council_name: formData.bar_council_name,
        license_issue_date: formData.license_issue_date,
        license_expiry_date: formData.license_expiry_date,
        renewal_due_alert_date: formData.renewal_due_alert_date,
        bar_council_url: formData.bar_council_url,
        payment_status: formData.payment_status,
        last_renewal_date: formData.last_renewal_date,
        next_renewal_date: formData.next_renewal_date,
        status: formData.status,
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/license-renewal-create/`,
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
        showToast("License renewal form submitted successfully!", "success");
        console.log("Success:", responseData);

        // Reset form after successful submission
        setFormData({
          compliance_id: "",
          lawyer_name: "",
          bar_council_number: "",
          bar_council_name: "",
          license_issue_date: "",
          license_expiry_date: "",
          renewal_due_alert_date: "",
          upload_documents: null,
          bar_council_url: "",
          payment_status: "Select",
          last_renewal_date: "",
          next_renewal_date: "",
          status: "Approved",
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
      setFormData((prev) => ({ ...prev, status: "Approved" }));
      submitForm();
    } else if (action === "Rejected") {
      showToast("Please check your information before submitting", "error");
    }
  };

  const formFields = [
    {
      label: "Compliance ID",
      field: "compliance_id",
      type: "text",
      placeholder: "Enter Compliance ID",
    },
    {
      label: "Lawyer Name",
      field: "lawyer_name",
      type: "text",
      placeholder: "Enter Lawyer Name",
    },
    {
      label: "Bar Council Number",
      field: "bar_council_number",
      type: "text",
      placeholder: "Enter Council Number",
    },
    {
      label: "Bar Council Name",
      field: "bar_council_name",
      type: "text",
      placeholder: "Enter Bar Council Name",
    },
    { label: "License Issue Date", field: "license_issue_date", type: "date" },
    {
      label: "License Expiry Date",
      field: "license_expiry_date",
      type: "date",
    },
    {
      label: "Renewal Due Alert Date",
      field: "renewal_due_alert_date",
      type: "date",
    },
    { label: "Upload Documents", field: "upload_documents", type: "file" },
    {
      label: "Bar Council Link",
      field: "bar_council_url",
      type: "text",
      placeholder: "www.google.com",
    },
    {
      label: "Payment Status",
      field: "payment_status",
      type: "select",
      options: ["Select", "Paid", "Pending", "Failed"],
    },
    { label: "Last Renewal Date", field: "last_renewal_date", type: "date" },
    { label: "Next Renewal Date", field: "next_renewal_date", type: "date" },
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
        <span className="mr-1 hover:underline"> Compliance & Regulatory  </span><span>&nbsp;❯&nbsp; Lawyer License</span>
        Renewal Alerts
      </div>
      <div className="flex justify-end mb-8">
          <span>
            <button
              onClick={() => navigate("/manage-lawyer-license")}
              className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
            >
              Manage Lawyer License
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
      <div className=" space-y-6 w-full mt-10">
        {/* Input Fields */}
        {formFields.map((field, index) => (
          <div key={index} className="flex items-center gap-3">
            <label className="w-48 text-sm font-medium">{field.label}</label>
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
            ) : field.type === "file" ? (
              <input
                type="file"
                onChange={handleFileChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none"
              />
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

        {/* Download Button */}
        <div className="flex items-center gap-3">
          <label className="w-48 text-sm font-medium">
            Download License Copy
          </label>
          <button
            type="button"
            className="bg-[#2B4B65] text-white px-4 py-2 rounded text-sm hover:bg-[#3d5469]"
          >
            Download
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-4 mt-20">
        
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
          onClick={() => navigate("/court-filling-deadline-tracker")}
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

export default LawyerLicenseRenewalForm;
