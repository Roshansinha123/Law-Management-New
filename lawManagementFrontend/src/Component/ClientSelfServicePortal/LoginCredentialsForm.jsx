import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import BreadCrumb from "../BreadCrumb";
import CaseManagementPortal from "./CaseManagementPortal";
import DocumentUploadViewing from "./DocumentUploadViewing";
import InvoicePaymentTracking from "./InvoicePaymentTracking";
import { useNavigate } from "react-router-dom";

const LoginCredentialsForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success"); // success, error, info

  const [formData, setFormData] = useState({
    client_id: "",
    client_name: "",
    email: "",
    phone_number: "",
    username: "",
    password: "",
    account_status: "",
  });

  const steps = [
    "Login Credentials",
    "Case Status Tracking",
    "Document Upload And Viewing",
    "Invoice And Payment Tracking",
  ];

  const breadcrumbPaths = [
    { label: "Login Credentials", link: true },
    { label: steps[step - 1], link: false },
  ];

  // Toast display function
  const displayToast = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Fetch client list on component mount
  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
        );

        if (!response.ok) throw new Error("Failed to fetch clients.");
        const responseData = await response.json();

        // Handle both possible API response formats (direct array or data.results)
        let clientsData;
        if (Array.isArray(responseData)) {
          clientsData = responseData;
        } else if (responseData.data && Array.isArray(responseData.data)) {
          clientsData = responseData.data;
        } else if (
          responseData.results &&
          Array.isArray(responseData.results)
        ) {
          clientsData = responseData.results;
        } else {
          clientsData = [];
          console.error("Unexpected API response format:", responseData);
        }

        console.log("Clients data fetched:", clientsData);
        setClients(clientsData);
        displayToast("Clients loaded successfully!", "info");
      } catch (err) {
        console.error("Error fetching clients:", err);
        setError(err.message);
        displayToast("Failed to load clients", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  // Filter clients based on search text
  useEffect(() => {
    if (searchText.trim()) {
      const filtered = clients.filter((client) => {
        // Get the actual client data, handling both direct data and nested data format
        const data = client.data || client;

        return (
          data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.created_at?.includes(searchText) ||
          data.date_created?.includes(searchText)
        );
      });
      setFilteredClients(filtered);
      setShowClientDropdown(filtered.length > 0);
    } else {
      setFilteredClients([]);
      setShowClientDropdown(false);
    }
  }, [searchText, clients]);

  // Handle client selection and fetch details
  const handleSelectClient = async (caseId) => {
    try {
      setLoading(true);
      displayToast("Loading client details...", "info");

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch client details. Status: ${response.status}`
        );
      }

      const responseData = await response.json();

      if (responseData.records && responseData.records.length > 0) {
        const clientRecord = responseData.records[0];

        // Auto-fill form with client data
        setFormData((prev) => ({
          ...prev,
          client_id: clientRecord.client_id || "",
          client_name: clientRecord.client_name || "",
          email: clientRecord.email || "",
          phone_number: clientRecord.phone_number || "",
          username: clientRecord.username || "",
          account_status: clientRecord.account_status || "Active",
        }));

        displayToast("Client details loaded successfully!", "success");
      } else {
        console.error("No records found in API response");
        setError("No client records found for this case ID.");
        displayToast("No client records found for this case ID", "error");
      }

      setShowClientDropdown(false);
    } catch (err) {
      console.error("Error fetching client:", err);
      setError(`Error fetching client data: ${err.message}`);
      displayToast(`Error fetching client data: ${err.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      displayToast("Creating client login...", "info");

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/client-login-create/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = await response.json();
      console.log("Client login created successfully:", responseData);

      displayToast("Client login created successfully!", "success");

      // Optionally reset form or update with response data
      setFormData((prev) => ({
        ...prev,
        ...responseData,
      }));
    } catch (err) {
      console.error("Error creating client login:", err);
      setError(`Failed to create client login: ${err.message}`);
      displayToast("Failed to create client login. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Get toast background color based on type
  const getToastBgColor = () => {
    switch (toastType) {
      case "success":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      case "info":
        return "bg-blue-500";
      default:
        return "bg-green-500";
    }
  };

  // Step content rendering
  const renderStepContent = () => {
    if (step === 1) {
      return (
        <>
          {/* Toast Notification */}
          {showToast && (
            <div
              className={`fixed top-4 right-4 ${getToastBgColor()} text-white px-6 py-3 rounded-md shadow-lg z-50 transition-all duration-300 transform`}
            >
              <div className="flex items-center space-x-2">
                <span>{toastMessage}</span>
                <button
                  onClick={() => setShowToast(false)}
                  className="ml-4 text-white hover:text-gray-200"
                >
                  ×
                </button>
              </div>
            </div>
          )}

          <div className="flex justify-between mt-10 mb-5">
            {/* Search Bar */}
            <div className="flex items-center mb-6 gap-2 max-w-md w-full">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  id="searchText"
                  type="text"
                  placeholder="Search by ID, Name, Case Number, or Date"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300 "
                />
                <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

                {/* Client Dropdown */}
                {showClientDropdown && (
                  <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredClients.map((client) => {
                      // Handle both direct data and nested data format
                      const data = client.data || client;

                      return (
                        <div
                          key={data.case_id || data.id}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => handleSelectClient(data.case_id)}
                        >
                          <div className="font-medium">{data.client_name}</div>
                          <div className="text-sm text-gray-600">
                            Client ID: {data.client_id} | Case ID:{" "}
                            {data.case_id || "N/A"}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* manage table  */}
            
          </div>

          {loading && <div className="mb-4 text-blue-500">Loading...</div>}
          {error && <div className="mb-4 text-red-500">{error}</div>}

          <form className="grid grid-cols-1 gap-6 w-full">
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Client ID</label>
    <input
      type="text"
      name="client_id"
      value={formData.client_id}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Client ID"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Client Name</label>
    <input
      type="text"
      name="client_name"
      value={formData.client_name}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Client Name"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Email</label>
    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Email"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Phone Number</label>
    <input
      type="text"
      name="phone_number"
      value={formData.phone_number}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Phone Number"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Login Username</label>
    <input
      type="text"
      name="username"
      value={formData.username}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Username"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Password</label>
    <input
      type="password"
      name="password"
      value={formData.password}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
      placeholder="Enter Password"
    />
  </div>
  <div className="flex items-center gap-[40px] w-full">
    <label className="w-[150px] font-medium text-gray-700">Account Status</label>
    <select
      name="account_status"
      value={formData.account_status}
      onChange={handleChange}
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
    >
      <option value="">Select Status</option>
      <option value="Active">Active</option>
      <option value="Inactive">Inactive</option>
    </select>
  </div>
</form>

        </>
      );
    }

    if (step === 2) {
      return <CaseManagementPortal />;
    }

    if (step === 3) {
      return <DocumentUploadViewing />;
    }

    if (step === 4) {
      return <InvoicePaymentTracking />;
    }

    return null;
  };

  // Buttons for navigation between steps
  const renderButtons = () => {
    if (step === 1) {
      return (
        <div className="flex justify-center space-x-4 mb-8 mt-25">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
          >
            {loading ? "Saving..." : "Save"}
          </button>
          <button
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
            onClick={() => setStep(2)}
          >
            Next
          </button>
        </div>
      );
    }

    if (step === 2 || step === 3 || step === 4) {
      return (
        <div className="flex justify-center space-x-4 mb-8 mt-25">
          <button
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
            onClick={() => setStep(step - 1)}
          >
            Back
          </button>
          <button
            onClick={step === 1 ? handleSubmit : undefined}
            disabled={loading}
             className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
          >
            {loading ? "Saving..." : "Save"}
          </button>
          {step < 4 && (
            <button
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
             
              onClick={() => setStep(step + 1)}
            >
              Next
            </button>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <div className="bg-gray-100 p-4">
      <BreadCrumb paths={breadcrumbPaths} />
      <div className="flex justify-end mb-5">
      <span>
              <button
                onClick={() => navigate("/manage-portal")}
                className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
              >
                Manage Portal
              </button>
            </span>
      </div>
      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {steps.map((label, index) => (
          <button
            key={index}
            type="button"
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
              step === index + 1
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
            onClick={() => setStep(index + 1)}
          >
            {label}
          </button>
        ))}
      </div>
      

      <div className="px-4">{renderStepContent()}</div>

      {renderButtons()}
    </div>
  );
};

export default LoginCredentialsForm;