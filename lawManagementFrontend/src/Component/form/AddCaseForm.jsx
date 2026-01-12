import React, { useState } from "react";

const AddCaseForm = ({ onAdd, onClose }) => {
  const [newCase, setNewCase] = useState({
    hearingDate: "",
    particular: "",
    lawyer: "",
    status: "Upcoming",
    nextHearing: "",
    progress: 0,
  });

  const statusOptions = ["Upcoming", "Completed", "Rescheduled", "Pending"];
  const progressOptions = [0, 20, 40, 60, 80, 100];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCase({ ...newCase, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newCase);
    setNewCase({
      hearingDate: "",
      particular: "",
      lawyer: "",
      status: "Upcoming",
      nextHearing: "",
      progress: 0,
    });
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 bg-white shadow rounded-lg w-full"
    >
      <h2 className="text-xl font-semibold">New Case</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Hearing Date & Time</label>
          <input
            type="datetime-local"
            name="hearingDate"
            value={newCase.hearingDate}
            onChange={handleInputChange}
            className="border rounded p-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Particular</label>
          <input
            type="text"
            name="particular"
            value={newCase.particular}
            onChange={handleInputChange}
            placeholder="Enter particular"
            className="border rounded p-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Lawyer Name</label>
          <input
            type="text"
            name="lawyer"
            value={newCase.lawyer}
            onChange={handleInputChange}
            placeholder="Enter lawyer name"
            className="border rounded p-2 w-full"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            name="status"
            value={newCase.status}
            onChange={handleInputChange}
            className="border rounded p-2 w-full"
          >
            {statusOptions.map((status, i) => (
              <option key={i} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Next Hearing Date</label>
          <input
            type="date"
            name="nextHearing"
            value={newCase.nextHearing}
            onChange={handleInputChange}
            className="border rounded p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Progress</label>
          <select
            name="progress"
            value={newCase.progress}
            onChange={handleInputChange}
            className="border rounded p-2 w-full"
          >
            {progressOptions.map((value, i) => (
              <option key={i} value={value}>
                {value}%
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Case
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

export default AddCaseForm;
