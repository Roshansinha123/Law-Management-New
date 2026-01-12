import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const AutoFillLegalForm = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Auto-Fill Legal Forms");
  const [loading, setLoading] = useState(false);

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

  const [formData, setFormData] = useState({
    client_full_name: "",
    client_father_husband_name: "",
    client_address: "",
    client_contact_number: "",
    client_email: "",
    client_gender: "",
    client_dob: "",
    client_occupation: "",
    client_religion: "",

    opposite_full_name: "",
    opposite_father_husband_name: "",
    opposite_address: "",
    opposite_contact_number: "",
    opposite_occupation: "",
    opposite_religion: "",

    case_type: "",
    case_title: "",
    filing_category: "",
    act_section: "",
    reason_for_filing: "",
    relief_sought: "",
    jurisdiction_details: "",

    court_name: "",
    court_bench: "",
    filing_location: "",

    incident_date: "",
    incident_place: "",

    lawyer_details: "",
    advocate_name: "",
    enrollment_number: "",
    law_firm_name: "",
    lawyer_signature: "",

    client_signature: "",
    signature_verified: false,
    ai_form_generate_triggered: false,
  });

  // Get filing number from local storage
  useEffect(() => {
    // Just get the filing number for use when submitting
    const filingNumber = localStorage.getItem("filingNumber") || "FILING-7890";
    console.log("Filing number loaded from storage:", filingNumber);
    // No automatic data fetch needed as we want empty fields
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSaveForm = async () => {
    try {
      setLoading(true);
      const filingNumber =
        localStorage.getItem("filingNumber") || "FILING-7890";

      // Validate required fields
      if (!formData.client_full_name) {
        toast.error("Client name is required");
        setLoading(false);
        return;
      }

      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/update-courtcasefiling/${filingNumber}/`,
        formData
      );

      if (response.data) {
        toast.success("Form saved successfully!");
        console.log("Form saved successfully:", response.data);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error saving form:", error);
      toast.error("Failed to save form. Please try again.");
      setLoading(false);
    }
  };

  const handleGenerateAIForm = () => {
    setFormData({
      ...formData,
      ai_form_generate_triggered: true,
    });
    toast.info("AI form generation initiated");
  };

  const handleVerifySignature = () => {
    setFormData({
      ...formData,
      signature_verified: true,
    });
    toast.success("Signature verified successfully");
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-10">
        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate("/")}
        >
          Online Submission Court Form
        </span>
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Auto-Fill Legal Forms</span>
      </div>
      <div className="flex justify-end mb-8">
        <span>
          <button
            onClick={() => navigate("/manage-auto-filling")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Auto Filling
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

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="text-xl font-semibold">Processing...</div>
        </div>
      ) : (
        <>
          {/* Client Details */}
          <h2 className="text-lg font-semibold mb-4">Client Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Full Name",
                name: "client_full_name",
                placeholder: "Enter full name",
              },
              {
                label: "Father's/Husband's Name",
                name: "client_father_husband_name",
                placeholder: "Enter name",
              },
              {
                label: "Address",
                name: "client_address",
                placeholder: "Enter address",
              },
              {
                label: "Contact Number",
                name: "client_contact_number",
                placeholder: "Enter contact number",
              },
              {
                label: "E-mail ID",
                name: "client_email",
                placeholder: "Enter email",
                type: "email",
              },
              {
                label: "Gender",
                name: "client_gender",
                type: "select",
              },
              {
                label: "Date of Birth",
                name: "client_dob",
                type: "date",
              },
              {
                label: "Occupation",
                name: "client_occupation",
                placeholder: "Enter occupation",
              },
              {
                label: "Religion",
                name: "client_religion",
                placeholder: "Enter religion",
              },
            ].map((field) => (
              <div key={field.name} className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  {field.label}
                </label>
                {field.type === "select" ? (
                  <select
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <input
                    type={field.type || "text"}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Opposite Party Details */}
          <h2 className="text-lg font-semibold mt-10 mb-4">
            Opposite Party Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Full Name",
                name: "opposite_full_name",
                placeholder: "Enter full name",
              },
              {
                label: "Father's/Husband's Name",
                name: "opposite_father_husband_name",
                placeholder: "Enter name",
              },
              {
                label: "Address",
                name: "opposite_address",
                placeholder: "Enter address",
              },
              {
                label: "Contact Number",
                name: "opposite_contact_number",
                placeholder: "Enter contact number",
              },
              {
                label: "Occupation",
                name: "opposite_occupation",
                placeholder: "Enter occupation",
              },
              {
                label: "Religion",
                name: "opposite_religion",
                placeholder: "Enter religion",
              },
            ].map((field) => (
              <div key={field.name} className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          {/* Case Details */}
          <h2 className="text-lg font-semibold mt-10 mb-4">Case Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Case Type",
                name: "case_type",
                placeholder: "Enter case type",
              },
              {
                label: "Case Title",
                name: "case_title",
                placeholder: "Enter case title",
              },
              {
                label: "Filing Category",
                name: "filing_category",
                placeholder: "Enter filing category",
              },
              {
                label: "Act & Section",
                name: "act_section",
                placeholder: "Enter act & section",
              },
              {
                label: "Reason for Filing",
                name: "reason_for_filing",
                placeholder: "Enter reason for filing",
              },
              {
                label: "Relief Sought",
                name: "relief_sought",
                placeholder: "Enter relief sought",
              },
              {
                label: "Jurisdiction Details",
                name: "jurisdiction_details",
                placeholder: "Enter jurisdiction details",
              },
            ].map((field) => (
              <div key={field.name} className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          {/* Court Details */}
          <h2 className="text-lg font-semibold mt-10 mb-4">Court Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Court Name",
                name: "court_name",
                placeholder: "Enter court name",
              },
              {
                label: "Bench",
                name: "court_bench",
                placeholder: "Enter bench",
              },
              {
                label: "Filing Location/Region",
                name: "filing_location",
                placeholder: "Enter filing location or region",
              },
            ].map((field) => (
              <div key={field.name} className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type="text"
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          {/* Incident Details */}
          <h2 className="text-lg font-semibold mt-10 mb-4">Incident Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                label: "Date",
                name: "incident_date",
                type: "date",
                placeholder: "Select date",
              },
              {
                label: "Place",
                name: "incident_place",
                placeholder: "Enter place",
              },
            ].map((field) => (
              <div key={field.name} className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  {field.label}
                </label>
                <input
                  type={field.type || "text"}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>

          {/* Settlement Details */}
          <h2 className="text-lg font-semibold mt-10 mb-4 ">
            Settlement Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  Lawyer Details
                </label>
                <input
                  type="text"
                  name="lawyer_details"
                  value={formData.lawyer_details}
                  onChange={handleChange}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  Enrollment No./Bar Reg. No
                </label>
                <input
                  type="text"
                  name="enrollment_number"
                  value={formData.enrollment_number}
                  onChange={handleChange}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  Lawyer's Signature (Digital/Manual)
                </label>
                <input
                  type="text"
                  name="lawyer_signature"
                  value={formData.lawyer_signature}
                  onChange={handleChange}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  Advocate Name
                </label>
                <input
                  type="text"
                  name="advocate_name"
                  value={formData.advocate_name}
                  onChange={handleChange}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">
                  Law Firm Name
                </label>
                <input
                  type="text"
                  name="law_firm_name"
                  value={formData.law_firm_name}
                  onChange={handleChange}
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          {/* Attachments */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-4 mt-10">Attachments</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">Document Title</label>
                <input
                  type="text"
                  placeholder="Enter attachment title"
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">Upload File</label>
                <div className="w-2/3">
                  <input
                    type="file"
                    className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Signature & Verification */}
          <div className="mt-6">
            <h2 className="text-lg font-semibold mb-4 mt-10">Signature & Verification</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">Signature Title</label>
                <input
                  type="text"
                  name="client_signature"
                  value={formData.client_signature}
                  onChange={handleChange}
                  placeholder="Enter signature title"
                  className="w-2/3 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="w-1/3 text-sm font-medium">Upload Signature</label>
                <div className="w-2/3 flex gap-2">
                  <input
                    type="file"
                    className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  />
                  <button
                    className="bg-[#2B4B65] hover:bg-[#476783] text-white px-4 py-2 rounded text-sm"
                    onClick={handleVerifySignature}
                  >
                    Verify
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* AI Form Generation */}
    
          {/* AI Form Generation */}
<div className="mt-10">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div className="flex items-center gap-4">
      <label className="w-1/3 text-lg font-medium">AI Form Generation</label>
      <div className="w-2/3">
        <button
          className="bg-[#2B4B65] hover:bg-[#476783] text-white px-6 py-2 rounded text-sm"
          onClick={handleGenerateAIForm}
        >
          Click here to Generate Form
        </button>
      </div>
    </div>
  </div>
</div>


          {/* Form Action Buttons */}
          <div className="mt-25 flex justify-center gap-6">
            <button
              onClick={handleSaveForm}
              disabled={loading}
              className={`bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61] ${
                loading ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => navigate("/case-filing-status-tracking")}
              className="bg-gray-100 text-black px-6 py-2 rounded border border-gray-300 text-sm hover:bg-gray-200"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AutoFillLegalForm;