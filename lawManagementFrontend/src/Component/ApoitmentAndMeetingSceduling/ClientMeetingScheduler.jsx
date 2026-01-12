import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

function ClientMeetingScheduler() {
  const [formData, setFormData] = useState({
    meeting_id: "",
    client_name: "",
    phone_number: "",
    lawyer_name: "",
    available_slots: "",
    selected_slot: "",
    meeting_datetime: "",
    meeting_type: "",
    meeting_status: "",
    cancellation_reason: false,
    rescheduled_datetime: "",
    meeting_notes: "",
    meeting_link: "",
  });

  const [errors, setErrors] = useState({});
  const [clientList, setClientList] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const suggestionsRef = useRef(null);

  const navigate = useNavigate();

  // Fetch client data when component mounts
  useEffect(() => {
    fetchClientData();
  }, []);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const fetchClientData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
      );
      setClientList(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching client data:", error);
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    const stateFieldName =
      name === "meetingId"
        ? "meeting_id"
        : name === "clientName"
          ? "client_name"
          : name === "clientContact"
            ? "phone_number"
            : name === "lawyerName"
              ? "lawyer_name"
              : name === "availableSlots"
                ? "available_slots"
                : name === "selectedSlot"
                  ? "selected_slot"
                  : name === "meetingDateTime"
                    ? "meeting_datetime"
                    : name === "meetingType"
                      ? "meeting_type"
                      : name === "meetingStatus"
                        ? "meeting_status"
                        : name === "meetingNotes"
                          ? "meeting_notes"
                          : name === "meetingLink"
                            ? "meeting_link"
                            : name === "cancellation"
                              ? "cancellation_reason"
                              : name === "reschedulingDate"
                                ? "rescheduled_datetime"
                                : name;

    setFormData((prevState) => ({
      ...prevState,
      [stateFieldName]: type === "checkbox" ? checked : value,
    }));

    // Handle client name input specifically
    if (name === "clientName") {
      handleClientNameInput(value);
    }

    // Clear error when user types
    if (errors[stateFieldName]) {
      setErrors((prev) => ({ ...prev, [stateFieldName]: undefined }));
    }
  };

  const handleClientNameInput = (input) => {
    if (input.length > 0) {
      // Filter clients based on input
      const filtered = clientList.filter(
        (client) =>
          client.client_name &&
          client.client_name.toLowerCase().includes(input.toLowerCase())
      );
      setFilteredClients(filtered);
    } else {
      // When input is empty, show all clients
      setFilteredClients(clientList);
    }
    setShowSuggestions(true);
  };

  // Handle click on client name field to show all options
  const handleClientNameFieldClick = () => {
    setFilteredClients(clientList);
    setShowSuggestions(true);
  };

  const selectClient = (client) => {
    // Fill form data with selected client info
    setFormData((prev) => ({
      ...prev,
      client_name: client.client_name || "",
      phone_number: client.phone_number || "",
      lawyer_name: client.lawyer_name || "",
      // Add more fields as needed based on your API response
    }));
    setShowSuggestions(false);
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate client contact (max 15 chars)
    if (formData.phone_number.length > 15) {
      newErrors.phone_number = "Contact number must be 15 characters or less";
    }

    // Basic validation for datetime fields - checks if they exist when required
    if (!formData.meeting_datetime) {
      newErrors.meeting_datetime = "Meeting date and time is required";
    }

    // Validate rescheduled datetime is provided when cancellation is true
    if (formData.cancellation_reason && !formData.rescheduled_datetime) {
      newErrors.rescheduled_datetime =
        "Rescheduled date and time is required when cancelling";
    }

    // Validate URL if provided
    if (
      formData.meeting_link &&
      !/^https?:\/\/.+\..+/.test(formData.meeting_link)
    ) {
      newErrors.meeting_link =
        "Enter a valid URL starting with http:// or https://";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    if (!validateForm()) {
      return false;
    }

    // Format datetime fields to match API expectations: "DD-MM-YYYY hh:mm [AM|PM]"
    const formatDateTime = (dateTimeStr) => {
      if (!dateTimeStr) return null;

      // Parse the datetime-local value (YYYY-MM-DDThh:mm)
      const date = new Date(dateTimeStr);

      // Format to DD-MM-YYYY
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();

      // Format time to 12-hour format with AM/PM
      let hours = date.getHours();
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12; // Convert 0 to 12
      const formattedTime = `${String(hours).padStart(
        2,
        "0"
      )}:${minutes} ${ampm}`;

      // Combine date and time
      return `${day}-${month}-${year} ${formattedTime}`;
    };

    const payload = {
      meeting_id: formData.meeting_id,
      client_name: formData.client_name,
      phone_number: formData.phone_number,
      lawyer_name: formData.lawyer_name,
      available_slots: formData.available_slots,
      selected_slot: formData.selected_slot,
      meeting_datetime: formatDateTime(formData.meeting_datetime),
      meeting_type: formData.meeting_type,
      meeting_status: formData.meeting_status,
      cancellation_reason: formData.cancellation_reason
        ? "Cancelled"
        : "Not Cancelled",
      rescheduled_datetime: formatDateTime(formData.rescheduled_datetime),
      meeting_notes: formData.meeting_notes,
      meeting_link: formData.meeting_link,
    };

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/client-meetings/create/`,
        payload
      );
      toast.success("Meeting scheduled successfully:", response.data);
      return true;
    } catch (error) {
      console.error("Error scheduling the meeting:", error);
      if (error.response?.data) {
        setErrors(error.response.data);
      }
      return false;
    }
  };

  const handleSaveDownload = async () => {
    const success = await handleSubmit();
    if (success) {
      console.log("Save & Download clicked");
      // Handle download functionality here
    }
  };

  const handlePrevious = () => {
    navigate(-1);
  };

  const handleNext = async () => {
    const success = await handleSubmit();
    if (success) {
      navigate(1);
    }
  };

  return (
    <>
     <div className="flex justify-end mt-0">
        <span>
          <button
            onClick={() => navigate("/manage-client-meeting")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Client Meeting
          </button>
        </span>
      </div>
    <form onSubmit={handleSubmit} className="space-y-6">
      <ToastContainer position="top-right" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="meetingId"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting ID
            </label>
            <input
              type="text"
              id="meetingId"
              name="meetingId"
              value={formData.meeting_id}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div className="relative">
            <label
              htmlFor="clientName"
              className="block text-sm font-medium text-gray-700"
            >
              Client Name{" "}
              {isLoading && (
                <span className="text-gray-400 text-xs">(Loading...)</span>
              )}
            </label>
            <input
              type="text"
              id="clientName"
              name="clientName"
              value={formData.client_name}
              onChange={handleChange}
              onClick={handleClientNameFieldClick}
              placeholder="Click to see all clients"
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />

            {/* Client Suggestions Dropdown */}
            {showSuggestions && filteredClients.length > 0 && (
              <div
                ref={suggestionsRef}
                className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-sm overflow-auto border border-gray-300"
              >
                {filteredClients.map((client, index) => (
                  <div
                    key={index}
                    className="cursor-pointer px-4 py-2 hover:bg-gray-100"
                    onClick={() => selectClient(client)}
                  >
                    {client.client_name}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="phone_number"
              className="block text-sm font-medium text-gray-700"
            >
              Client Contact
            </label>
            <input
              type="text"
              id="phone_number"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              maxLength={15}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.phone_number && (
              <p className="mt-1 text-sm text-red-600">
                {errors.phone_number}
              </p>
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
              value={formData.lawyer_name}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="meetingDateTime"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting Date & Time
            </label>
            <input
              type="datetime-local"
              id="meetingDateTime"
              name="meetingDateTime"
              value={formData.meeting_datetime}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.meeting_datetime && (
              <p className="mt-1 text-sm text-red-600">
                {errors.meeting_datetime}
              </p>
            )}
          </div>

          <div className="flex space-x-6">
            <div className="flex items-center">
              <label className="block text-sm font-medium text-gray-700 mr-2">
                Cancellation
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="cancellationYes"
                    name="cancellation"
                    checked={formData.cancellation_reason === true}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        cancellation_reason: true,
                      }))
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="cancellationYes"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Yes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="cancellationNo"
                    name="cancellation"
                    checked={formData.cancellation_reason === false}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        cancellation_reason: false,
                      }))
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="cancellationNo"
                    className="ml-2 text-sm text-gray-700"
                  >
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>

          {formData.cancellation_reason && (
            <div>
              <label
                htmlFor="reschedulingDate"
                className="block text-sm font-medium text-gray-700"
              >
                Rescheduled Date & Time
              </label>
              <input
                type="datetime-local"
                id="reschedulingDate"
                name="reschedulingDate"
                value={formData.rescheduled_datetime}
                onChange={handleChange}
                className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
              {errors.rescheduled_datetime && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.rescheduled_datetime}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="availableSlots"
              className="block text-sm font-medium text-gray-700"
            >
              Available Slots
            </label>
            <input
              type="text"
              id="availableSlots"
              name="availableSlots"
              value={formData.available_slots}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="selectedSlot"
              className="block text-sm font-medium text-gray-700"
            >
              Selected Slot
            </label>
            <input
              type="text"
              id="selectedSlot"
              name="selectedSlot"
              value={formData.selected_slot}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="meetingType"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting Type
            </label>
            <select
              id="meetingType"
              name="meetingType"
              value={formData.meeting_type}
              onChange={handleChange}
              className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select</option>
              <option value="onsite">Onsite</option>
              <option value="virtual">Virtual</option>
              <option value="phone">Phone Call</option>
              <option value="conference">Conference</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="meetingStatus"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting Status
            </label>
            <select
              id="meetingStatus"
              name="meetingStatus"
              value={formData.meeting_status}
              onChange={handleChange}
              className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">Select</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="meetingNotes"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting Notes
            </label>
            <textarea
              id="meetingNotes"
              name="meetingNotes"
              rows="6"
              value={formData.meeting_notes}
              onChange={handleChange}
              className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Meeting notes..."
            ></textarea>
          </div>

          <div>
            <label
              htmlFor="meetingLink"
              className="block text-sm font-medium text-gray-700"
            >
              Meeting Link (https://...)
            </label>
            <input
              type="url"
              id="meetingLink"
              name="meetingLink"
              value={formData.meeting_link}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
            {errors.meeting_link && (
              <p className="mt-1 text-sm text-red-600">{errors.meeting_link}</p>
            )}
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
          type="button"
          onClick={handleSaveDownload}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
        >
          Save & Download
        </button>

        <button
          type="submit"
          className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          
        >
          Next
        </button>
      </div>
    </form>
    </>
  );
}

export default ClientMeetingScheduler;
