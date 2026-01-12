import React, { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, useLocation } from "react-router-dom";

const WitnessSchedulingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("WitnessSchedulingForm");

  const tabs = [
    "DigitalEvidenceStorage",
    "WitnessSchedulingForm",
    "EvidenceChainOfCustodyForm",
  ];

  // Update active tab based on current route
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("witness-scheduling")) {
      setActiveTab("WitnessSchedulingForm");
    } else if (path.includes("evidence-chain-of-custody")) {
      setActiveTab("EvidenceChainOfCustodyForm");
    } else {
      setActiveTab("DigitalEvidenceStorage");
    }
  }, [location.pathname]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "DigitalEvidenceStorage":
        navigate("/eidence-witness-management");
        break;
      case "EvidenceChainOfCustodyForm":
        navigate("/evidence-chain-of-custody");
        break;
      default:
        // Stay on current page if clicking current tab
        break;
    }
  };

  const [formData, setFormData] = useState({
    witness_id: "",
    case_id: "",
    case_number: "",
    witness_name: "",
    witness_role: "",
    contact_number: "",
    email_id: "",
    scheduled_date: "",
    scheduled_time: "",
    appearance_status: "",
    testimony_recorded_on: "",
    testimony_summary: "",
    submitted_by: "",
    document_file: null,
    video_testimony_link: "",
  });

  const [witnessSchedules, setWitnessSchedules] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  // Fetch witness schedules when component mounts
  useEffect(() => {
    fetchWitnessSchedules();
  }, []);

  // Auto hide toast after 5 seconds
  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const fetchWitnessSchedules = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/list-witness-schedule/`
      );
      if (!response.ok) {
        throw new Error(`Error: ${response.status}`);
      }
      const data = await response.json();
      setWitnessSchedules(data);
    } catch (error) {
      console.error("Failed to fetch witness schedules:", error);
      setErrorMessage(
        "Failed to load witness schedules. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      document_file: e.target.files[0],
    });
  };

  // Format date from YYYY-MM-DD to MM/DD/YYYY
  const formatDateForAPI = (dateString) => {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${month}/${day}/${year}`;
  };

  // Format datetime from YYYY-MM-DDThh:mm to MM/DD/YYYY hh:mm AM/PM
  const formatDateTimeForAPI = (dateTimeString) => {
    if (!dateTimeString) return "";

    const [datePart, timePart] = dateTimeString.split("T");
    const [year, month, day] = datePart.split("-");
    const [hours, minutes] = timePart.split(":");

    let period = "AM";
    let hour12 = parseInt(hours, 10);

    if (hour12 >= 12) {
      period = "PM";
      if (hour12 > 12) {
        hour12 -= 12;
      }
    }
    if (hour12 === 0) {
      hour12 = 12;
    }

    return `${month}/${day}/${year} ${hour12}:${minutes} ${period}`;
  };

  const showToastNotification = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // Format dates as required by the API
      const formattedData = {
        ...formData,
        scheduled_date: formatDateForAPI(formData.scheduled_date),
        testimony_recorded_on: formData.testimony_recorded_on
          ? formatDateTimeForAPI(formData.testimony_recorded_on)
          : "",
      };

      // Create FormData object for file upload
      const formDataObj = new FormData();

      // Append all form fields to FormData
      Object.keys(formattedData).forEach((key) => {
        if (key === "document_file" && formattedData[key]) {
          formDataObj.append(key, formattedData[key]);
        } else if (formattedData[key]) {
          formDataObj.append(key, formattedData[key]);
        }
      });

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/witness-schedule-create/`,
        {
          method: "POST",
          body: formDataObj,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        // Handle validation errors from API
        if (typeof data === "object" && data !== null) {
          const errorMessages = [];

          // Extract error messages from the response
          Object.entries(data).forEach(([field, errors]) => {
            if (Array.isArray(errors)) {
              errorMessages.push(`${field}: ${errors.join(", ")}`);
            }
          });

          if (errorMessages.length > 0) {
            const errorMsg = errorMessages.join("\n");
            showToastNotification(errorMsg, "error");
            setErrorMessage(errorMsg);
          } else {
            throw new Error(
              "An error occurred while creating the witness schedule."
            );
          }
        } else {
          throw new Error(data.message || `Error: ${response.status}`);
        }
      } else {
        console.log("Success:", data);
        showToastNotification("Witness schedule created successfully!");
        setSuccessMessage("Witness schedule created successfully!");

        // Reset form after successful submission
        setFormData({
          witness_id: "",
          case_id: "",
          case_number: "",
          witness_name: "",
          witness_role: "",
          contact_number: "",
          email_id: "",
          scheduled_date: "",
          scheduled_time: "",
          appearance_status: "",
          testimony_recorded_on: "",
          testimony_summary: "",
          submitted_by: "",
          document_file: null,
          video_testimony_link: "",
        });

        // Refresh the witness schedules table
        fetchWitnessSchedules();
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showToastNotification(
        error.message || "Failed to create witness schedule. Please try again.",
        "error"
      );
      setErrorMessage(
        error.message || "Failed to create witness schedule. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Toast notification component
  const Toast = () => {
    if (!showToast) return null;

    const bgColor = toastType === "success" ? "bg-green-500" : "bg-red-500";

    return (
      <div
        className={`fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded shadow-lg z-50 flex items-center`}
      >
        <div className="mr-2">{toastType === "success" ? "✓" : "✗"}</div>
        <div>{toastMessage}</div>
        <button
          onClick={() => setShowToast(false)}
          className="ml-4 text-white font-bold"
        >
          ×
        </button>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 bg-gray-100 mt-0">
      {/* Toast Notification */}
      <ToastContainer position="top-right" autoClose={3000} />
      {/* Breadcrumb */}
      <div className="text-xl text-gray-600 mb-10 mt-0">
        <span className="cursor-pointer hover:underline">
          Evidence & Witness Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Witness Scheduling Form
        </span>{" "}
        
      </div>
      <div className="flex justify-end mb-5">
        <span>
          <button
            onClick={() => navigate("/manage-sechdule-witness")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Schedule Witness
          </button>
        </span>
      </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-10">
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

      {/* Status Messages */}
      {errorMessage && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {errorMessage}
        </div>
      )}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
          {successMessage}
        </div>
      )}

      {/* Form Contents */}
      <div className="bg-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Witness ID */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Witness ID</label>
            <input
              name="witness_id"
              value={formData.witness_id}
              onChange={handleInputChange}
              placeholder="Enter witness ID"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Case ID */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Case ID</label>
            <input
              name="case_id"
              value={formData.case_id}
              onChange={handleInputChange}
              placeholder="Enter case ID"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Case Number */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Case Number</label>
            <input
              name="case_number"
              value={formData.case_number}
              onChange={handleInputChange}
              placeholder="Enter case number"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Witness Name */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Witness Name</label>
            <input
              name="witness_name"
              value={formData.witness_name}
              onChange={handleInputChange}
              placeholder="Enter witness name"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Witness Role */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Witness Role</label>
            <select
              name="witness_role"
              value={formData.witness_role}
              onChange={handleInputChange}
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            >
              <option value="">Select role</option>
              <option value="Eye Witness">Eye Witness</option>
              <option value="Expert Witness">Expert Witness</option>
              <option value="Character Witness">Character Witness</option>
              <option value="Fact Witness">Fact Witness</option>
            </select>
          </div>

          {/* Contact Number */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Contact Number</label>
            <input
              name="contact_number"
              value={formData.contact_number}
              onChange={handleInputChange}
              placeholder="Enter contact number"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Email ID */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Email ID</label>
            <input
              type="email"
              name="email_id"
              value={formData.email_id}
              onChange={handleInputChange}
              placeholder="Enter email address"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Scheduled Date */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Scheduled Date</label>
            <div className="w-full">
              <input
                type="date"
                name="scheduled_date"
                value={formData.scheduled_date}
                onChange={handleInputChange}
                className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
              />
              <small className="text-gray-500">MM/DD/YYYY format</small>
            </div>
          </div>

          {/* Scheduled Time */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Scheduled Time</label>
            <input
              type="time"
              name="scheduled_time"
              value={formData.scheduled_time}
              onChange={handleInputChange}
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Appearance Status */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Appearance Status</label>
            <select
              name="appearance_status"
              value={formData.appearance_status}
              onChange={handleInputChange}
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            >
              <option value="">Select status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Rescheduled">Rescheduled</option>
            </select>
          </div>

          {/* Testimony Recorded On */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Testimony Recorded On</label>
            <div className="w-full">
              <input
                type="datetime-local"
                name="testimony_recorded_on"
                value={formData.testimony_recorded_on}
                onChange={handleInputChange}
                className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
              />
              <small className="text-gray-500">MM/DD/YYYY HH:MM AM/PM format</small>
            </div>
          </div>

          {/* Submitted By */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Submitted By</label>
            <input
              name="submitted_by"
              value={formData.submitted_by}
              onChange={handleInputChange}
              placeholder="Enter submitter name"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>

          {/* Document File */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Document File</label>
            <div className="w-full">
              <input 
                type="file" 
                onChange={handleFileChange} 
                className="w-full bg-white p-2 border border-gray-300 rounded" 
              />
              <small className="text-gray-500">(pdf, jpg, docx or any other format)</small>
            </div>
          </div>

          {/* Video Testimony Link */}
          <div className="flex items-center space-x-4">
            <label className="block text-gray-700 font-medium w-1/3">Video Testimony Link</label>
            <input
              type="url"
              name="video_testimony_link"
              value={formData.video_testimony_link}
              onChange={handleInputChange}
              placeholder="https://example.com"
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
            />
          </div>
        </div>

        {/* Testimony Summary - Full width */}
        <div className="mt-6">
          <div className="flex flex-col space-y-2">
            <label className="block text-gray-700 font-medium">Testimony Summary</label>
            <textarea
              rows="4"
              name="testimony_summary"
              value={formData.testimony_summary}
              onChange={handleInputChange}
              className="border bg-white border-gray-300 rounded px-3 py-2 w-full"
              placeholder="Enter testimony summary here..."
            ></textarea>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 pt-8 mt-20">
          <button
            onClick={handleBack}
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
          >
            Back
          </button>
          <button
            onClick={handleSubmit}
            className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WitnessSchedulingForm;