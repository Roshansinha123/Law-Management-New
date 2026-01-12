import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RoleBasedAccess = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Role-Based Access");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    role_id: "",
    role_name: "",
    description: "",
    created_at: "",
    access_id: "",
    feature_name: "",
    access_type: "",
    assigned_by: "",
    assigned_on: "",
  });

  const tabs = [
    "Role-Based Access",
    "Task Assignment",
    "Messaging System"
  ];

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('roleBasedAccessData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else if (type === "checkbox" || type === "radio") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      // Format dates
      const formattedData = {
        ...formData,
        created_at: formData.created_at ? new Date(formData.created_at).toISOString() : "",
        assigned_on: formData.assigned_on ? new Date(formData.assigned_on).toISOString() : "",
      };

      // Save to localStorage
      localStorage.setItem('roleBasedAccessData', JSON.stringify(formattedData));
      
      // For demo purposes, we'll just log and show success
      console.log("Form submitted:", formattedData);
      alert("Role access saved successfully!");
      setLoading(false);
      
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.message || "Failed to save role access");
      setLoading(false);
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "Role-Based Access":
        navigate("/lawyer-staff-management");
        break;
      case "Task Assignment":
        navigate("/task-assignment-tracking");
        break;
      case "Messaging System":
        navigate("/internal-messaging-system");
        break;
      default:
        break;
    }
  };

  return (
    <div className="p-4 md:p-8 mx-auto bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-1">
        <h1 className="text-gray-700 font-semibold text-xl mb-10">
          <button 
            onClick={() => navigate(-1)}
            className="text-xl font-bold hover:text-[#2B4B65] mr-2"
          >
          </button>
          <span>
            Lawyer And Staff Management &nbsp;❯&nbsp; 
            <span className="text-[#2B4B65]">{activeTab}</span>
          </span>
        </h1>
      </div>
       <div className="flex justify-end mb-8">
              <button
                type="button"
                onClick={() => navigate("/manage-lawyer")}
                className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded text-sm"
              >
                Manage Lawyer
              </button>
            </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-10">
        {tabs.map((label) => (
          <button
            key={label}
            type="button"
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
              activeTab === label
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
            onClick={() => handleTabClick(label)}
          >
            {label}
          </button>
        ))}
      </div>
      

      {/* Form Content - Only shown for Role-Based Access tab */}
      {activeTab === "Role-Based Access" && (
        <form onSubmit={handleSubmit} className="bg-gray-100 ">
          <div className="space-y-6">
            

            <div className="grid grid-cols-1 gap-6">
              {/* Form fields with horizontal layout */}
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Role ID</label>
                <input
                  type="text"
                  name="role_id"
                  value={formData.role_id}
                  onChange={handleInputChange}
                  placeholder="Enter Role Id"
                  className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Role Name</label>
                <select
                  name="role_name"
                  value={formData.role_name}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select Name</option>
                  <option value="Lawyer">Lawyer</option>
                  <option value="Client">Client</option>
                  <option value="Paralegal">Paralegal</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>

              <div className="flex items-start">
                <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-3/4 border  border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  placeholder="Enter description..."
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Created At</label>
                <input
                  type="date"
                  name="created_at"
                  value={formData.created_at}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Access ID</label>
                <input
                  type="text"
                  name="access_id"
                  value={formData.access_id}
                  onChange={handleInputChange}
                  placeholder="Enter Access ID"
                  className="w-3/4 border  border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Feature Name</label>
                <select
                  name="feature_name"
                  value={formData.feature_name}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select</option>
                  <option value="Case Management">Case Management</option>
                  <option value="Document Upload">Document Upload</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Access Type</label>
                <select
                  name="access_type"
                  value={formData.access_type}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select</option>
                  <option value="Read/Write">Read/Write</option>
                  <option value="Read Only">Read Only</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Assigned By</label>
                <select
                  name="assigned_by"
                  value={formData.assigned_by}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select</option>
                  <option value="Admin">Admin</option>
                  <option value="Super Admin">Super Admin</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">Assigned On</label>
                <input
                  type="datetime-local"
                  name="assigned_on"
                  value={formData.assigned_on}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-2 bg-red-100 text-red-700 rounded text-sm">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-30">
              <button
                type="submit"
                className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : "Save "}
              </button>
              <button
                type="button"
                className="border border-gray-400  px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
                onClick={() => navigate("/task-assignment-tracking")}
              >
               Next
              </button>
              
            </div>
          </div>
        </form>
      )}

      {/* Empty states for other tabs */}
      {activeTab !== "Role-Based Access" && (
        <div className="mt-10 p-8 text-center bg-white rounded-lg shadow">
          <p className="text-gray-600">{activeTab} content will be displayed here</p>
        </div>
      )}
    </div>
  );
};

export default RoleBasedAccess;