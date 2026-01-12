import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

function CaseDeadlineAlert() {
  const [formData, setFormData] = useState({
    case_id: "",
    case_title: "",
    client_name: "",
    phone_number: "",
    lawyer_name: "",
    deadline_type: "",
    deadline_datetime: "",
    alert_frequency: "",
    escalation_required: false,
    next_hearing_date: "",
    deadline_status: "",
    documents_submitted: "No",
    penalty_fine: "No",
    penalty_amount: "0.00",
    final_resolution_status: "",
  });

  const [caseList, setCaseList] = useState([]);
  const [filteredCases, setFilteredCases] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchCaseData();
  }, []);

  const fetchCaseData = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
      );
      const cases = response.data;
      setCaseList(cases);

      // If there's at least one case, populate the form with the first case
      if (cases.length > 0) {
        const firstCase = cases[0];
        setFormData({
          case_id: firstCase.case_id || "",
          case_title: firstCase.case_type || "",
          client_name: firstCase.client_name || "",
          phone_number: firstCase.phone_number || "",
          lawyer_name: firstCase.lawyer_name || "",
          deadline_type: "",
          deadline_datetime: firstCase.next_hearing_date
            ? `${firstCase.next_hearing_date} ${firstCase.hearing_timing || "00:00:00"
            }`
            : "",
          alert_frequency: "",
          escalation_required: false,
          next_hearing_date: firstCase.next_hearing_date || "",
          deadline_status: firstCase.case_status || "",
          documents_submitted: firstCase.documents?.length > 0 ? "Yes" : "No",
          penalty_fine: "No",
          penalty_amount: "0.00",
          final_resolution_status: "Pending Resolution",
        });
      }
    } catch (error) {
      console.error("Error fetching case data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Filter clients by search term
  const filteredClients = caseList.filter(
    (c) =>
      c.client_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.client_id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // When a client is clicked, show all related cases
  const handleClientClick = (clientId) => {
    const clientCases = caseList.filter((c) => c.client_id === clientId);
    setFilteredCases(clientCases);
    setShowClientDropdown(false);
  };

  // When a case is clicked, fill the form with its data
  const handleCaseClick = (caseData) => {
    setFormData({
      case_id: caseData.case_id || "",
      case_title: caseData.case_type || "",
      client_name: caseData.client_name || "",
      phone_number: caseData.phone_number || "",
      lawyer_name: caseData.lawyer_name || "",
      deadline_type: "",
      deadline_datetime: caseData.next_hearing_date
        ? `${caseData.next_hearing_date} ${caseData.hearing_timing || "00:00:00"
        }`
        : "",
      alert_frequency: "",
      escalation_required: false,
      next_hearing_date: caseData.next_hearing_date || "",
      deadline_status: caseData.case_status || "",
      documents_submitted: caseData.documents?.length > 0 ? "Yes" : "No",
      penalty_fine: "No",
      penalty_amount: "0.00",
      final_resolution_status: "Pending Resolution",
    });
    setFilteredCases([]);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const formatDateTimeForInput = (dateTimeString) => {
    if (!dateTimeString) return "";
    // Convert to YYYY-MM-DD HH:mm:ss format
    const date = new Date(dateTimeString);
    return date.toISOString().slice(0, 19).replace("T", " ");
  };
  const formatDateTimeForBackend = (dateTimeString) => {
    if (!dateTimeString) return "";
    // Ensure the format is YYYY-MM-DD HH:mm:ss
    const date = new Date(dateTimeString);
    return date.toISOString().slice(0, 19).replace("T", " ");
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        deadline_datetime: formatDateTimeForBackend(formData.deadline_datetime),
        next_hearing_date: formData.next_hearing_date,
        escalation_required: formData.escalation_required ? "Yes" : "No",
        final_resolution_status:
          formData.final_resolution_status || "Pending Resolution",
      };

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/case-deadline/create/`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      toast.success("Case Deadline Alert successfully:", response.data);
    } catch (error) {
      toast.error("Error:", error.response?.data || error.message);
    }
  };

  const handleSave = () => {
    handleSubmit(new Event("submit"));
  };

  const handlePrevious = () => {
    console.log("Previous clicked");
  };

  const handleNext = () => {
    console.log("Next clicked");
    navigate(+1);
  };

  const handleCheckboxGroup = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
     <div className="flex justify-end mt-0">
        <span>
          <button
            onClick={() => navigate("/manage-case-deadline")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Case Deadline
          </button>
        </span>
      </div>
    <form onSubmit={handleSubmit} className="space-y-6">
      <ToastContainer position="top-right" />
      <div className="mb-4">
        <label
          htmlFor="client_search"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Search Client
        </label>
        <input
          type="text"
          id="client_search"
          placeholder="Search client by name or ID"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setShowClientDropdown(true);
          }}
          className="border px-2 py-1 bg-white rounded w-1/2"
          onFocus={() => setShowClientDropdown(true)}
          onBlur={() => {
            // Delay hiding dropdown to allow for click selection
            setTimeout(() => setShowClientDropdown(false), 200);
          }}
        />
        {showClientDropdown && (
          <div className="absolute z-10 mt-1 w-1/2 bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
            {isLoading ? (
              <div className="px-4 py-2 text-sm text-gray-500">Loading...</div>
            ) : filteredClients.length > 0 ? (
              filteredClients.map((client) => (
                <div
                  key={client.client_id}
                  className="cursor-pointer hover:bg-gray-100 px-4 py-2"
                  onClick={() => {
                    handleClientClick(client.client_id);
                    setSearchTerm(client.client_name); // Set the search term to selected client name
                  }}
                >
                  <span className="font-medium">{client.client_name}</span>{" "}
                  <span className="text-gray-500">({client.client_id})</span>
                </div>
              ))
            ) : (
              <div className="px-4 py-2 text-sm text-gray-500">
                No clients found
              </div>
            )}
          </div>
        )}
      </div>
      {filteredCases.length > 0 && (
        <div className="mb-4 border rounded p-2 bg-gray-50">
          <div className="font-semibold mb-2">Cases for selected client:</div>
          {filteredCases.map((caseItem) => (
            <div
              key={caseItem.case_id}
              className="cursor-pointer hover:bg-blue-100 px-2 py-1 rounded"
              onClick={() => handleCaseClick(caseItem)}
            >
              <span className="font-medium">
                {caseItem.case_title || caseItem.case_id}
              </span>{" "}
              <span className="text-gray-500">({caseItem.case_id})</span>
            </div>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="case_id"
              className="block text-sm font-medium text-gray-700"
            >
              Case ID
            </label>
            <input
              type="text"
              id="case_id"
              name="case_id"
              value={formData.case_id}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Auto-Generated"
            />
          </div>

          <div>
            <label
              htmlFor="client_name"
              className="block text-sm font-medium text-gray-700"
            >
              Client Name
            </label>
            <input
              type="text"
              id="client_name"
              name="client_name"
              value={formData.client_name}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="lawyer_name"
              className="block text-sm font-medium text-gray-700"
            >
              Lawyer Name
            </label>
            <input
              type="text"
              id="lawyer_name"
              name="lawyer_name"
              value={formData.lawyer_name}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="deadline_type"
              className="block text-sm font-medium text-gray-700"
            >
              Deadline Type
            </label>
            <div className="mt-1">
              <select
                id="deadline_type"
                name="deadline_type"
                value={formData.deadline_type}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="Document Submission">Document Submission</option>
                <option value="Contract Renewal">Contract Renewal</option>
                <option value="Court Hearing">Court Hearing</option>
                <option value="Appeal Filing">Appeal Filing</option>
                <option value="Fine Payment">Fine Payment</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="deadline_datetime"
              className="block text-sm font-medium text-gray-700"
            >
              Deadline Date & Time
            </label>
            <div className="mt-1 relative p-2  bg-white rounded-md shadow-sm">
              <input
                type="datetime-local"
                id="deadline_datetime"
                name="deadline_datetime"
                value={formatDateTimeForInput(formData.deadline_datetime)}
                onChange={handleChange}
                step="1"
              />
              <div className="absolute inset-y-0 right-0 flex items-center px-2">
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
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="alert_frequency"
              className="block text-sm font-medium text-gray-700"
            >
              Alert Frequency
            </label>
            <div className="mt-1">
              <select
                id="alert_frequency"
                name="alert_frequency"
                value={formData.alert_frequency}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="1 Day Before">1 Day Before</option>
                <option value="3 Days Before">3 Days Before</option>
                <option value="7 Days Before">7 Days Before</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-6">
            <div className="flex items-center">
              <label className="block text-sm font-medium text-gray-700 mr-2">
                Escalation Required
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="escalationRequiredYes"
                    name="escalation_required"
                    checked={formData.escalation_required === true}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        escalation_required: true,
                      }))
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="escalationRequiredYes"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Yes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="escalationRequiredNo"
                    name="escalation_required"
                    checked={formData.escalation_required === false}
                    onChange={() =>
                      setFormData((prev) => ({
                        ...prev,
                        escalation_required: false,
                      }))
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="escalationRequiredNo"
                    className="ml-2 text-sm text-gray-700"
                  >
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="case_title"
              className="block text-sm font-medium text-gray-700"
            >
              Case Title
            </label>
            <input
              type="text"
              id="case_title"
              name="case_title"
              value={formData.case_title}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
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
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="next_hearing_date"
              className="block text-sm font-medium text-gray-700"
            >
              Next Hearing Date
            </label>
            <div className="mt-1 relative  bg-white p-2 rounded-md shadow-sm">
              <input
                type="date"
                id="next_hearing_date"
                name="next_hearing_date"
                value={formData.next_hearing_date}
                onChange={handleChange}
              />
              <div className="absolute inset-y-0 right-0 flex items-center px-2">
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
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="deadline_status"
              className="block text-sm font-medium text-gray-700"
            >
              Deadline Status
            </label>
            <div className="mt-1">
              <select
                id="deadline_status"
                name="deadline_status"
                value={formData.deadline_status}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="Upcoming">Upcoming</option>
                <option value="In Progress">In Progress</option>
                <option value="Due Soon">Due Soon</option>
                <option value="Missed">Missed</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="flex space-x-6">
            <div className="flex items-center">
              <label className="block text-sm font-medium text-gray-700 mr-2">
                Documents Submitted?
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="documentsSubmittedYes"
                    name="documents_submitted"
                    checked={formData.documents_submitted === "Yes"}
                    onChange={() =>
                      handleCheckboxGroup("documents_submitted", "Yes")
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="documentsSubmittedYes"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Yes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="documentsSubmittedNo"
                    name="documents_submitted"
                    checked={formData.documents_submitted === "No"}
                    onChange={() =>
                      handleCheckboxGroup("documents_submitted", "No")
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="documentsSubmittedNo"
                    className="ml-2 text-sm text-gray-700"
                  >
                    No
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="documentsSubmittedNA"
                    name="documents_submitted"
                    checked={formData.documents_submitted === "N/A"}
                    onChange={() =>
                      handleCheckboxGroup("documents_submitted", "N/A")
                    }
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="documentsSubmittedNA"
                    className="ml-2 text-sm text-gray-700"
                  >
                    N/A
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-6">
            <div className="flex items-center">
              <label className="block text-sm font-medium text-gray-700 mr-2">
                Penalty/Fine
              </label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="penaltyFineYes"
                    name="penalty_fine"
                    checked={formData.penalty_fine === "Yes"}
                    onChange={() => handleCheckboxGroup("penalty_fine", "Yes")}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="penaltyFineYes"
                    className="ml-2 text-sm text-gray-700"
                  >
                    Yes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id="penaltyFineNo"
                    name="penalty_fine"
                    checked={formData.penalty_fine === "No"}
                    onChange={() => handleCheckboxGroup("penalty_fine", "No")}
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300"
                  />
                  <label
                    htmlFor="penaltyFineNo"
                    className="ml-2 text-sm text-gray-700"
                  >
                    No
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="penalty_amount"
              className="block text-sm font-medium text-gray-700"
            >
              Penalty Amount
            </label>
            <input
              type="text"
              id="penalty_amount"
              name="penalty_amount"
              value={formData.penalty_amount}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              disabled={formData.penalty_fine !== "Yes"}
            />
          </div>

          <div>
            <label
              htmlFor="final_resolution_status"
              className="block text-sm font-medium text-gray-700"
            >
              Final Resolution Status
            </label>
            <div className="mt-1">
              <select
                id="final_resolution_status"
                name="final_resolution_status"
                value={formData.final_resolution_status}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="Completed on Time">Completed on Time</option>
                <option value="Missed with Fine">Missed with Fine</option>
                <option value="Pending Resolution">Pending Resolution</option>
                <option value="Disputed">Disputed</option>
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
          type="button"
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
         
        >
          Save
        </button>

        <button
          type="button"
          onClick={handleNext}
             className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          
        >
          Next
        </button>
      </div>
    </form>
    </>
  );
}

export default CaseDeadlineAlert;
