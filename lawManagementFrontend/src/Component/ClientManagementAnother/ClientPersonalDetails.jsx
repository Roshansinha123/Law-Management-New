import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientPersonalDetails = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Personal Details");

  const tabs = [
    "Personal Details",
    "Identity Proof Upload",
    "Residential Information",
    "Legal History Details",
    "Criminal Record",
    "Terms Of Engagement",
  ];

  const countryCodes = [
    "+1 (USA)",
    "+44 (UK)",
    "+91 (India)",
    "+61 (Australia)",
    "+81 (Japan)",
    "+49 (Germany)",
    "+33 (France)",
    "+86 (China)",
    "+971 (UAE)",
    "+92 (Pakistan)",
  ];

  const [formData, setFormData] = useState({
    client_id: "",
    client_name: "",
    date_of_birth: "",
    gender: "",
    marital_status: "",
    phone_number: "",
    country_code: "",
    email: "",
    nationality: "",
    national_id: "",
    emergency_contact_person: "",
    emergency_contact_relation: "",
    emergency_contact_phone: "",
  });

  useEffect(() => {
    const storedData = localStorage.getItem("clientData");
    if (storedData) {
      const parsedData = JSON.parse(storedData);

      setFormData((prev) => ({
        ...prev,
        ...parsedData,
      }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    try {
      localStorage.setItem("clientData", JSON.stringify(formData));
      toast.success("Client Data saved successfully");
    } catch (error) {
      console.error("Failed to save data:", error);
      toast.error("Failed to save client data.");
    }
  };

  const handleNext = () => {
    if (!formData.client_name || !formData.date_of_birth) {
      alert("Please fill in all required fields.");
      return;
    }

    // ✅ CHANGED: Navigate with state instead of localStorage
    navigate("/identity-proof-upload", {
      state: {
        clientName: formData.client_name,
        clientDOB: formData.date_of_birth,
      },
    });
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
      <div className="text-xl text-gray-600 mb-4">
        <span className="cursor-pointer hover:underline">
          Client Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Register New Client
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Personal Details</span>
        <div className="flex justify-end">
          <span>
            <button
              onClick={() => navigate("/manage-client")}
              className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
            >
              Manage Client
            </button>
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${activeTab === tab
              ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
              : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-6">Personal Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Client ID</label>
              <input
                type="text"
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                disabled
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Client Name</label>
              <input
                type="text"
                name="client_name"
                placeholder="Enter full name"
                value={formData.client_name}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Email</label>
              <input
                type="email"
                name="email"
                placeholder="e.g., name@example.com"
                value={formData.email}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Phone</label>
              <div className="flex flex-1 gap-2">
                <select
                  name="country_code"
                  value={formData.country_code}
                  onChange={handleChange}
                  className="w-32 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Code</option>
                  {countryCodes.map((code, i) => (
                    <option key={i} value={code.split(" ")[0]}>
                      {code}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  name="phone_number"
                  placeholder="Enter Your 10 Digit Number"
                  value={formData.phone_number}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Date of Birth</label>
              <input
                type="date"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Marital Status</label>
              <select
                name="marital_status"
                value={formData.marital_status}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option value="">Select status</option>
                <option value="Single">Single</option>
                <option value="Married">Married</option>
                <option value="Divorced">Divorced</option>
              </select>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Nationality</label>
              <input
                type="text"
                name="nationality"
                placeholder="Enter nationality"
                value={formData.nationality}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Nationality ID</label>
              <input
                type="text"
                name="national_id"
                placeholder="Enter national ID"
                value={formData.national_id}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Emergency Contact Person
              </label>
              <input
                type="text"
                name="emergency_contact_person"
                placeholder="Enter contact person's name"
                value={formData.emergency_contact_person}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Emergency Contact Relation
              </label>
              <input
                type="text"
                name="emergency_contact_relation"
                placeholder="e.g., Father, Friend"
                value={formData.emergency_contact_relation}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Emergency Contact Phone
              </label>
              <input
                type="text"
                name="emergency_contact_phone"
                placeholder="Enter contact number"
                value={formData.emergency_contact_phone}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex justify-center gap-4">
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

export default ClientPersonalDetails;
