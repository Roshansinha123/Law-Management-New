import React, { useState } from "react";

const ClientMeeting = () => {
  const [formData, setFormData] = useState({
    meetingID: "Auto-Generated",
    clientName: "John Doe",
    clientContact: "+91-9876543210",
    lawyerName: "Adv. Priya Sharma",
    availableSlots: "",
    selectedSlot: "11:00 AM - 11:30 AM",
    meetingType: "Consultation",
    meetingDateTime: "2025-04-09 11:00 AM",
    meetingStatus: "Pending",
    rescheduledDateTime: "",
    meetingNotes: "",
    meetingLink: "https://meet.example.com/123abc",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 p-6 flex justify-center">
      <div className="w-full overflow-x-auto">
        <div className="min-w-[1000px] bg-white p-6 rounded-lg shadow-md">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">
            Client Meeting Scheduler
          </h1>

          {/* Basic Info - View Only */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            {[
              { label: "Meeting ID", name: "meetingID" },
              { label: "Client Name", name: "clientName" },
              { label: "Client Contact", name: "clientContact" },
              { label: "Lawyer Name", name: "lawyerName" },
            ].map((field) => (
              <div key={field.name}>
                <label className="block mb-1 font-medium">{field.label}</label>
                <input
                  className="bg-gray-50 border border-gray-300 rounded px-4 py-2 w-full"
                  value={formData[field.name]}
                  readOnly
                />
              </div>
            ))}
          </div>

          {/* Available Slots */}
          <div className="mb-4">
            <label className="block mb-1 font-medium">Available Slots</label>
            <input
              type="text"
              name="availableSlots"
              value={formData.availableSlots}
              onChange={handleChange}
              placeholder="Enter available slots"
              className="bg-white border border-gray-300 rounded px-4 py-2 w-full"
            />
          </div>

          {/* Meeting Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block mb-1 font-medium">Selected Slot</label>
              <input
                className="bg-gray-50 border border-gray-300 rounded px-4 py-2 w-full"
                value={formData.selectedSlot}
                readOnly
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Meeting Type</label>
              <input
                className="bg-gray-50 border border-gray-300 rounded px-4 py-2 w-full"
                value={formData.meetingType}
                readOnly
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Meeting Date & Time</label>
              <input
                className="bg-gray-50 border border-gray-300 rounded px-4 py-2 w-full"
                value={formData.meetingDateTime}
                readOnly
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Meeting Status</label>
              <select
                name="meetingStatus"
                value={formData.meetingStatus}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-4 py-2 w-full"
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Reschedule & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block mb-1 font-medium">Rescheduled Date & Time</label>
              <input
                type="datetime-local"
                name="rescheduledDateTime"
                value={formData.rescheduledDateTime}
                onChange={handleChange}
                className="bg-white border border-gray-300 rounded px-4 py-2 w-full"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium">Meeting Notes</label>
              <textarea
                name="meetingNotes"
                value={formData.meetingNotes}
                onChange={handleChange}
                placeholder="Add meeting notes"
                className="bg-white border border-gray-300 rounded px-4 py-2 w-full h-24"
              />
            </div>
          </div>

          {/* Meeting Link */}
          <div className="mb-6">
            <label className="block mb-1 font-medium">Meeting Link</label>
            <input
              className="bg-gray-50 border border-gray-300 rounded px-4 py-2 w-full"
              value={formData.meetingLink}
              readOnly
            />
          </div>

          {/* Download Button */}
          <div className="flex justify-center">
            <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition">
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientMeeting;
