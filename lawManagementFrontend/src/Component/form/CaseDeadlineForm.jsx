import React, { useState } from "react";

const CaseDeadlineForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    caseTitle: "",
    clientName: "",
    clientContact: "",
    lawyerName: "",
    deadlineType: "",
    deadlineDate: "",
    alertFrequency: "",
    escalationRequired: "",
    nextHearingDate: "",
    deadlineStatus: "",
    documentSubmitted: "",
    penalty: "",
    penalityAmount: "",
    finalyResolutionStatus: "",
  });

  const deadlineType = [
    "Document Submission ",
    "Contract Renewal ",
    "Court Hearing ",
    "Appeal Filing",
    "Fine Payment",
    "Others",
  ];
  const frequencyOptions = [
    "1 Day Before ",
    "3 Days Before ",
    "7 Days Before ",
    "Custom",
  ];
  const deadlineStatus = ["Upcoming", "Due Soon", "Missed", "Completed"];
  const resolutionStatus = [
    "Completed on Time ",
    "Missed with Fine ",
    "Pending Resolution",
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({
      caseTitle: "",
      clientName: "",
      clientContact: "",
      lawyerName: "",
      deadlineType: "",
      deadlineDate: "",
      alertFrequency: "",
      escalationRequired: "",
      nextHearingDate: "",
      deadlineStatus: "",
      documentSubmitted: "",
      penalty: "",
      penalityAmount: "",
      finalyResolutionStatus: "",
    });
    onClose?.();
  };

  return (
    <div className="p-6  min-h-screen flex flex-col items-center">
      <div className="bg-white p-6 rounded-lg w-full ">
        <h2 className="text-xl font-semibold mb-4">Case Deadline Alert</h2>
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <label className="block text-sm font-medium">
            <p>Case Title –</p>
            <input
              type="text"
              name="caseTitle"
              value={formData.caseTitle}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Client Name –</p>
            <input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Client Contact –</p>
            <input
              type="number"
              name="clientContact"
              value={formData.clientContact}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Lawyer Name –</p>
            <input
              type="text"
              name="lawyerName"
              value={formData.lawyerName}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Deadline Type –</p>
            <select
              name="deadlineType"
              value={formData.deadlineType}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select</option>
              {deadlineType.map((type, index) => (
                <option key={index} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            <p>Deadline Date & Time –</p>
            <input
              type="datetime-local"
              name="deadlineDate"
              value={formData.deadlineDate}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Alert Frequency –</p>
            <select
              name="alertFrequency"
              value={formData.alertFrequency}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select</option>
              {frequencyOptions.map((freq, index) => (
                <option key={index} value={freq}>
                  {freq}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            <p>Escalation Required?</p>
            <div className="flex gap-4 mt-1">
              {["Yes", "No"].map((val) => (
                <label key={val} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="escalationRequired"
                    value={val}
                    checked={formData.escalationRequired === val}
                    onChange={handleInputChange}
                  />
                  {val}
                </label>
              ))}
            </div>
          </label>

          <label className="block text-sm font-medium">
            <p>Next Hearing Date –</p>
            <input
              type="date"
              name="nextHearingDate"
              value={formData.nextHearingDate}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Deadline Status –</p>
            <select
              name="deadlineStatus"
              value={formData.deadlineStatus}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select</option>
              {deadlineStatus.map((status, index) => (
                <option key={index} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-medium">
            <p>Documents Submitted?</p>
            <div className="flex gap-4 mt-1">
              {["Yes", "No", "N/A"].map((val) => (
                <label key={val} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="documentSubmitted"
                    value={val}
                    checked={formData.documentSubmitted === val}
                    onChange={handleInputChange}
                  />
                  {val}
                </label>
              ))}
            </div>
          </label>

          <label className="block text-sm font-medium">
            <p>Penalty/Fine?</p>
            <div className="flex gap-4 mt-1">
              {["Yes", "No"].map((val) => (
                <label key={val} className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="penalty"
                    value={val}
                    checked={formData.penalty === val}
                    onChange={handleInputChange}
                  />
                  {val}
                </label>
              ))}
            </div>
          </label>

          <label className="block text-sm font-medium">
            <p>Penalty Amount –</p>
            <input
              type="number"
              name="penalityAmount"
              value={formData.penalityAmount}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
              required
            />
          </label>

          <label className="block text-sm font-medium">
            <p>Final Resolution Status –</p>
            <select
              name="finalyResolutionStatus"
              value={formData.finalyResolutionStatus}
              onChange={handleInputChange}
              className="w-full p-2 border rounded"
            >
              <option value="">Select</option>
              {resolutionStatus.map((status, index) => (
                <option key={index} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>

          <div className="col-span-1 md:col-span-2 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-white hover:bg-[#2B4B65] border hover:text-white text-[2B4B65]  "
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border   px-4 py-2 rounded"
            >
              Add Case
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CaseDeadlineForm;
