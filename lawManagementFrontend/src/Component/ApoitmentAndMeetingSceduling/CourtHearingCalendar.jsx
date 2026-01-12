import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

function CourtHearingCalendar() {
  const [formData, setFormData] = useState({
    client_name: "",
    lawyer_name: "",
    case_id: "",
    court_name: "",
    hearing_date: "",
    hearing_time: "",
    case_type: "",
    hearing_status: "",
    previous_hearing_date: "",
    next_hearing_date: "",
    notification_medium: "",
    remark: "",
    hearing_outcome: "",
    download_link: "",
  });

  const [clientOptions, setClientOptions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showClientDropdown, setShowClientDropdown] = useState(false);

  const navigate = useNavigate();

  // Fetch all clients on component mount
  useEffect(() => {
    fetchClients();
  }, []);

  // Function to fetch all clients from API
  const fetchClients = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
      );
      if (response.status === 200) {
        setClientOptions(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch clients:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Function to auto-fill client details
  const autoFillClientDetails = (clientData) => {
    // Format the hearing datetime if it exists
    let hearingDateTime = "";
    if (clientData.hearing_date) {
      hearingDateTime = clientData.hearing_date;
    }

    // Auto-fill form with client data
    setFormData((prevData) => ({
      ...prevData,
      client_name: clientData.client_name || "",
      case_id: clientData.case_id || "",
      lawyer_name: clientData.lawyer_name || "",
      court_name: clientData.court_type || "",
      case_type: clientData.case_type || "",
      hearing_datetime: hearingDateTime,
      previous_hearing_date: clientData.filing_date || "",
      next_hearing_date: clientData.next_hearing_date || "",
      hearing_status: clientData.hearing_status || "",
      // Other fields will be filled by user
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "caseId") {
      setShowClientDropdown(true);

      // Auto-fill if we have an exact match for case_id
      const exactMatch = clientOptions.find(
        (client) =>
          client.case_id?.toLowerCase() === value.toLowerCase() ||
          client.client_id?.toLowerCase() === value.toLowerCase()
      );

      if (exactMatch) {
        autoFillClientDetails(exactMatch);
      }
    }

    // Map form field names to state property names
    const stateMapping = {
      clientName: "client_name",
      lawyerName: "lawyer_name",
      caseId: "case_id",
      courtName: "court_type",
      hearingDate: "hearing_datetime",
      hearingTime: "hearing_datetime", // Both update the same property
      caseType: "case_type",
      hearingStatus: "hearing_status",
      previousHearing: "previous_hearing_date",
      nextHearing: "next_hearing_date",
      notificationMedium: "notification_medium",
      remark: "remark",
      hearingOutcome: "hearing_outcome",
    };

    const stateKey = stateMapping[name] || name;

    setFormData((prevState) => ({
      ...prevState,
      [stateKey]: value,
    }));
  };

  // Handle client selection from dropdown
  const handleClientSelect = (clientData) => {
    autoFillClientDetails(clientData);
    setShowClientDropdown(false);
  };

  const handleSaveDownload = () => {
    handleSubmit(new Event("submit"));
  };

  const handlePrevious = () => {
    console.log("Previous clicked");
    // Handle previous step
  };

  const handleNext = () => {
    navigate(+1);
    console.log("Next clicked");
    // Handle next step
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      client_name: formData.client_name,
      case_id: formData.case_id,
      lawyer_name: formData.lawyer_name,
      court_name: formData.court_name,
      hearing_datetime: formData.hearing_datetime, // Just the date (YYYY-MM-DD)
      case_type: formData.case_type,
      hearing_status: formData.hearing_status,
      previous_hearing_date: formData.previous_hearing_date,
      next_hearing_date: formData.next_hearing_date,
      notification_medium: formData.notification_medium,
      remark: formData.remark,
      hearing_outcome: formData.hearing_outcome,
      download_link: formData.download_link || "",
    };

    console.log("Submitting payload:", payload);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/court-hearings/create/`,
        payload
      );

      if (response.status === 200 || response.status === 201) {
        toast.success("Hearing saved successfully!");
        navigate("/appointment-schedule");
      } else {
        toast.error("Unexpected response status: " + response.status);
      }
    } catch (error) {
      console.error(
        "Submission failed:",
        error.response?.data || error.message
      );
      toast.error(
        "Failed to save hearing: " +
          (error.response?.data?.message || error.message)
      );
    }
  };

  // Filter clients based on search term
  const filteredClients = clientOptions.filter(
    (client) =>
      client.case_id?.toLowerCase().includes(formData.case_id.toLowerCase()) ||
      client.client_id
        ?.toLowerCase()
        .includes(formData.case_id.toLowerCase()) ||
      client.client_name?.toLowerCase().includes(formData.case_id.toLowerCase())
  );

  return (
    <>
    <div className="">
      <div className="flex justify-end mt-0">
        <span>
          <button
            onClick={() => navigate("/manage-appointment")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Appointment
          </button>
        </span>
      </div>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <ToastContainer position="top-right" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="relative">
              <label
                htmlFor="caseId"
                className="block text-sm font-medium text-gray-700"
              >
                Case ID
              </label>
              <input
                type="text"
                id="caseId"
                name="caseId"
                value={formData.case_id}
                onChange={handleChange}
                onFocus={() => setShowClientDropdown(true)}
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Enter client ID or name to search"
              />

              {/* Client dropdown */}
              {showClientDropdown && (
                <div className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                  {isLoading ? (
                    <div className="px-4 py-2 text-sm text-gray-500">
                      Loading...
                    </div>
                  ) : filteredClients.length > 0 ? (
                    filteredClients.map((client) => (
                      <div
                        key={client.id}
                        className="cursor-pointer  hover:bg-gray-100 px-4 py-2"
                        onClick={() => handleClientSelect(client)}
                      >
                        <div className="flex justify-between">
                          <span className="font-medium">
                            {client.case_id || client.client_id}
                          </span>
                          <span className="text-gray-500">
                            {client.client_name}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="px-4 py-2 text-sm  text-gray-500">
                      No clients found
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <label
                htmlFor="lawyerName"
                className="block text-sm font-medium text-gray-700"
              >
                Lawyer Name
              </label>
              <input
                type="text"
                id="lawyerName"
                name="lawyerName"
                placeholder="Enter Lawyer Name "
                value={formData.lawyer_name}
                onChange={handleChange}
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="hearingDate"
                className="block text-sm font-medium text-gray-700"
              >
                Hearing Date
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="date"
                  id="hearingDate"
                  name="hearingDate"
                  value={formData.hearing_datetime}
                  onChange={(e) => {
                    setFormData((prev) => ({
                      ...prev,
                      hearing_datetime: e.target.value,
                    }));
                  }}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {/* <div className="absolute inset-y-0 right-0 flex items-center px-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div> */}
              </div>
            </div>

            <div>
              <label
                htmlFor="caseType"
                className="block text-sm font-medium text-gray-700"
              >
                Case Type
              </label>
              <div className="mt-1">
                <select
                  id="caseType"
                  name="caseType"
                  value={formData.case_type}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select</option>
                  <option value="civil">Civil Case</option>
                  <option value="property">Property</option>
                  <option value="domestic">Domestic</option>
                  <option value="criminal">Criminal Case</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="previousHearing"
                className="block text-sm font-medium text-gray-700"
              >
                Previous Hearing Date
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="date"
                  id="previousHearing"
                  name="previousHearing"
                  value={formData.previous_hearing_date}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="remark"
                className="block text-sm font-medium text-gray-700"
              >
                Remark
              </label>
              <div className="mt-1">
                <textarea
                  id="remark"
                  name="remark"
                  rows="6"
                  value={formData.remark}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Enter remarks about the hearing..."
                ></textarea>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label
                htmlFor="clientName"
                className="block text-sm font-medium text-gray-700"
              >
                Client Name
              </label>
              <input
                type="text"
                id="clientName"
                name="clientName"
                value={formData.client_name}
                placeholder="Enter Client Name"
                onChange={handleChange}
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="courtName"
                className="block text-sm font-medium text-gray-700"
              >
                Court Name
              </label>
              <div className="mt-1">
                <select
                  id="courtName"
                  name="courtName"
                  value={formData.court_type}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select</option>
                  <option value="supreme">Supreme Court</option>
                  <option value="high">High Court</option>
                  <option value="district">District Court</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="hearingTime"
                className="block text-sm font-medium text-gray-700"
              >
                Select Hearing Time
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="time"
                  id="hearingTime"
                  name="hearingTime"
                  onChange={(e) => {
                    // Combine date and time
                    const date = formData.hearing_timing.split("T")[0];
                    setFormData((prev) => ({
                      ...prev,
                      hearing_datetime: date
                        ? `${date}T${e.target.value}`
                        : e.target.value,
                    }));
                  }}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                {/* <div className="absolute inset-y-0 right-0 flex items-center px-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div> */}
              </div>
            </div>

            <div>
              <label
                htmlFor="hearingStatus"
                className="block text-sm font-medium text-gray-700"
              >
                Hearing Status
              </label>
              <div className="mt-1">
                <select
                  id="hearingStatus"
                  name="hearingStatus"
                  value={formData.hearing_status}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="postponed">Postponed</option>
                  <option value="completed">Completed</option>
                  <option value="adjourned">Adjourned</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="notificationMedium"
                className="block text-sm font-medium text-gray-700"
              >
                Notification Medium
              </label>
              <div className="mt-1">
                <select
                  id="notificationMedium"
                  name="notificationMedium"
                  value={formData.notification_medium}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select</option>
                  <option value="sms">SMS</option>
                  <option value="email">E-mail</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="push">Push Notification</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="nextHearing"
                className="block text-sm font-medium text-gray-700"
              >
                Next Hearing Date
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="date"
                  id="nextHearing"
                  name="nextHearing"
                  value={formData.next_hearing_date}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="hearingOutcome"
                className="block text-sm font-medium text-gray-700"
              >
                Hearing Outcome
              </label>
              <div className="mt-1">
                <select
                  id="hearingOutcome"
                  name="hearingOutcome"
                  value={formData.hearing_outcome}
                  onChange={handleChange}
                  className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select</option>
                  <option value="pending">Pending</option>
                  <option value="adjourned">Adjourned</option>
                  <option value="verdict">Verdict Given</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-10 pt-4">
          <button
            type="button"
            onClick={handlePrevious}
             className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          >
            Previous
          </button>

          <button
            type="submit"
             className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
          >
            Save & Download
          </button>

          <button
            type="button"
            onClick={handleNext}
             className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          >
            Next
          </button>
        </div>

        {isLoading && (
          <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-gray-100 p-4 rounded-md shadow-lg">
              <p className="text-gray-700">Loading...</p>
            </div>
          </div>
        )}
      </form>
      </div>
    </>
  );
}

export default CourtHearingCalendar;


