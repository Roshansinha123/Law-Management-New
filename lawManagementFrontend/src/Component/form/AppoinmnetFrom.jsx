import React, { useState } from "react";

const AppointmentForm = ({ onAdd, onClose, initialData }) => {
  const [formData, setFormData] = useState(
    initialData || {
      caseId: "",
      clientName: "",
      lawyerName: "",
      courtName: "High Court",
      hearingDateTime: "",
      caseType: "Criminal",
      hearingStatus: "Scheduled",
      previousHearingDate: "",
      nextHearingDate: "",
      notificationMedium: "Email",
      remark: "",
      hearingOutcome: "Pending",
    }
  );

  const courtOptions = ["High Court", "Supreme Court", "District Court"];
  const caseTypes = ["Criminal", "Civil", "Family", "Corporate"];
  const hearingStatuses = ["Scheduled", "Postponed", "Completed", "Adjourned"];
  const notificationMediums = ["SMS", "Email", "WhatsApp", "Push Notification"];
  const hearingOutcomes = ["Pending", "Adjourned", "Verdict Given"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd) {
      onAdd(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white shadow rounded-lg">
      <h2 className="text-xl font-semibold">New Appointment</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          name="caseId"
          placeholder="Case ID"
          value={formData.caseId}
          onChange={handleChange}
          className="border rounded p-2 w-full"
          required
        />

        <input
          type="text"
          name="clientName"
          placeholder="Client Name"
          value={formData.clientName}
          onChange={handleChange}
          className="border rounded p-2 w-full"
          required
        />
        <input
          type="text"
          name="lawyerName"
          placeholder="Lawyer Name"
          value={formData.lawyerName}
          onChange={handleChange}
          className="border rounded p-2 w-full"
          required
        />
        <select
          name="courtName"
          value={formData.courtName}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        >
          {courtOptions.map((court) => (
            <option key={court} value={court}>
              {court}
            </option>
          ))}
        </select>
        <input
          type="datetime-local"
          name="hearingDateTime"
          value={formData.hearingDateTime}
          onChange={handleChange}
          className="border rounded p-2 w-full"
          required
        />
        <select
          name="caseType"
          value={formData.caseType}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        >
          {caseTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <select
          name="hearingStatus"
          value={formData.hearingStatus}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        >
          {hearingStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <input
          type="date"
          name="previousHearingDate"
          value={formData.previousHearingDate}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        />
        <input
          type="date"
          name="nextHearingDate"
          value={formData.nextHearingDate}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        />
        <select
          name="notificationMedium"
          value={formData.notificationMedium}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        >
          {notificationMediums.map((medium) => (
            <option key={medium} value={medium}>
              {medium}
            </option>
          ))}
        </select>
        <select
          name="hearingOutcome"
          value={formData.hearingOutcome}
          onChange={handleChange}
          className="border rounded p-2 w-full"
        >
          {hearingOutcomes.map((outcome) => (
            <option key={outcome} value={outcome}>
              {outcome}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Remark</label>
        <textarea
          name="remark"
          value={formData.remark}
          onChange={handleChange}
          rows={4}
          className="border rounded p-2 w-full"
          placeholder="Enter any remarks here..."
        />
      </div>
      <div className="flex space-x-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AppointmentForm;
