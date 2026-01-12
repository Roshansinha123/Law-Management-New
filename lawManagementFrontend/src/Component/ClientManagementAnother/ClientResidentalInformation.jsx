import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientResidentialInformation = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Residential Information");

  const tabs = [
    "Personal Details",
    "Identity Proof Upload",
    "Residential Information",
    "Legal History Details",
    "Criminal Record",
    "Terms Of Engagement",
  ];
  const [formData, setFormData] = useState({
    country: "",
    state: "",
    city: "",
    ward: "",
    location: "",
    postal_address: "",
    postal_code: "",
  });

  useEffect(() => {
    // Load saved data from localStorage if available
    const savedData = localStorage.getItem("clientData");
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData(parsedData);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    // Save the form data to localStorage
    const storedData = localStorage.getItem("clientData");
    const parsedData = storedData ? JSON.parse(storedData) : {};
    const updatedData = {
      ...parsedData,
      ...formData,
    };
    localStorage.setItem("clientData", JSON.stringify(updatedData));
    console.log("Updated Client Data:", updatedData);
    navigate("/client-legal-history-details");
  };

  const handleSave = () => {
    try{
      localStorage.setItem("clientResidentialInfo", JSON.stringify(formData));
      toast.success("client Residential Info Data saved successfully");
    }catch(error){
      console.error("Failed to save data:", error);
      toast.error("Failed to save client Residential Info data.");
    } 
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
        navigate("/client-terms-engagement");
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" />
      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Client Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Register New Client
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">
          Residential Information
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

      {/* Title */}
      <h2 className="text-lg font-semibold mb-6">Residential Information</h2>

      {/* Form Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Country</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Enter current address"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Enter city"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter location"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Postal Address</label>
            <input
              type="text"
              name="postal_address"
              value={formData.postal_address}
              onChange={handleChange}
              placeholder="Enter postal address"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              placeholder="Enter state"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Ward</label>
            <input
              type="text"
              name="ward"
              value={formData.ward}
              onChange={handleChange}
              placeholder="Enter ward"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center">
            <label className="w-48 text-sm font-medium">Postal Code</label>
            <input
              type="text"
              name="postal_code"
              value={formData.postal_code}
              onChange={handleChange}
              placeholder="Enter postal code"
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => navigate("/identity-proof-upload")}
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

export default ClientResidentialInformation;
