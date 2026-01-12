import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
  Calendar,
  Phone,
  User,
  Clock,
  Link,
  Clipboard,
  AlertCircle,
} from "lucide-react";
import axios from "axios";

const ManageClientMeetings = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Meeting ID",
    "Client Name",
    "Phone Number",
    "Lawyer Name",
    "Meeting Type",
    "Meeting Date & Time",
    "Status",
    "Action",
  ];

  // Fetch all meetings
  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-client-meetings/`
        );
        setMeetings(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching meetings:", error);
        setLoading(false);
      }
    };

    fetchMeetings();
  }, []);

  // Filter meetings based on search term
  const filteredMeetings = meetings.filter((meeting) => {
    const searchTerm = search.toLowerCase();
    return (
      meeting.client_name.toLowerCase().includes(searchTerm) ||
      meeting.lawyer_name.toLowerCase().includes(searchTerm) ||
      meeting.meeting_id.toLowerCase().includes(searchTerm) ||
      meeting.phone_number.toLowerCase().includes(searchTerm)
    );
  });

  const toggleDropdown = (id, event) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom;
    const dropdownHeight = 200;

    let topPosition;
    if (spaceBelow < dropdownHeight) {
      topPosition = rect.top - dropdownHeight;
    } else {
      topPosition = rect.bottom + 5;
    }

    let leftPosition = rect.right - 190;
    if (leftPosition < 10) {
      leftPosition = 10;
    }

    setDropdownPosition({ top: topPosition, left: leftPosition });
    setDropdownOpen(id === dropdownOpen ? null : id);
  };

  const handleView = (meeting) => {
    setViewData(meeting);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (meeting) => {
    setEditData(meeting);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (meetingId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/client/delete-client-meetings/${meetingId}/`
      );
      setMeetings(meetings.filter(meeting => meeting.id !== meetingId));
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting meeting:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-client-meetings/${editData.id}/`,
        editData
      );
      setMeetings(meetings.map(meeting => 
        meeting.id === editData.id ? response.data.data : meeting
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating meeting:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({
      ...editData,
      [name]: value,
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Client Management <span className="text-gray-600"> / Manage Meetings</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Client Meetings</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search meetings..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-lg shadow max-w-full">
        <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
          <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
            <tr>
              {tableHeaders.map((header) => (
                <th
                  key={header}
                  className="py-3 px-4 text-left whitespace-nowrap text-xs sm:text-sm"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={tableHeaders.length} className="text-center py-8">
                  <div className="flex justify-center">
                    <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
                  </div>
                </td>
              </tr>
            ) : filteredMeetings.length > 0 ? (
              filteredMeetings.map((meeting, index) => (
                <tr
                  key={meeting.id}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">{meeting.meeting_id}</td>
                  <td className="py-2 px-2 sm:px-4">{meeting.client_name}</td>
                  <td className="py-2 px-2 sm:px-4">{meeting.phone_number}</td>
                  <td className="py-2 px-2 sm:px-4">{meeting.lawyer_name}</td>
                  <td className="py-2 px-2 sm:px-4">{meeting.meeting_type}</td>
                  <td className="py-2 px-2 sm:px-4">{meeting.meeting_datetime}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      meeting.meeting_status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : meeting.meeting_status === "Pending" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-red-100 text-red-800"
                    }`}>
                      {meeting.meeting_status}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
                      <button
                        onClick={(e) => toggleDropdown(index, e)}
                        className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
                      >
                        Actions
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableHeaders.length}
                  className="text-center py-4 text-gray-500"
                >
                  No meetings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {dropdownOpen !== null && (
          <div
            ref={dropdownRef}
            className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
            style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
          >
            <ul className="text-left">
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
                onClick={() => handleView(filteredMeetings[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredMeetings[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredMeetings[dropdownOpen].id)}
              >
                <Trash2 size={16} className="text-red-500" />
                <span>Delete</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* View Modal */}
      {showViewModal && viewData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Meeting Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <User size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Client Name</p>
                  <p className="font-medium">{viewData.client_name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Phone size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="font-medium">{viewData.phone_number}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <User size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lawyer Name</p>
                  <p className="font-medium">{viewData.lawyer_name}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Clipboard size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Meeting Type</p>
                  <p className="font-medium">{viewData.meeting_type}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Calendar size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Meeting Date & Time</p>
                  <p className="font-medium">{viewData.meeting_datetime}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Clock size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Selected Slot</p>
                  <p className="font-medium">{viewData.selected_slot}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium">{viewData.meeting_status}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Calendar size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rescheduled Date</p>
                  <p className="font-medium">
                    {viewData.rescheduled_datetime || "Not rescheduled"}
                  </p>
                </div>
              </div>
              {viewData.cancellation_reason && (
                <div className="md:col-span-2 flex items-start gap-3">
                  <div className="mt-1">
                    <AlertCircle size={18} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Cancellation Reason</p>
                    <p className="font-medium">{viewData.cancellation_reason}</p>
                  </div>
                </div>
              )}
              {viewData.meeting_notes && (
                <div className="md:col-span-2 flex items-start gap-3">
                  <div className="mt-1">
                    <Clipboard size={18} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Meeting Notes</p>
                    <p className="font-medium">{viewData.meeting_notes}</p>
                  </div>
                </div>
              )}
              {viewData.meeting_link && (
                <div className="md:col-span-2 flex items-start gap-3">
                  <div className="mt-1">
                    <Link size={18} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Meeting Link</p>
                    <a 
                      href={viewData.meeting_link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      Join Meeting
                    </a>
                  </div>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Meeting</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Client Name</label>
                  <input
                    type="text"
                    name="client_name"
                    value={editData.client_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Phone Number</label>
                  <input
                    type="text"
                    name="phone_number"
                    value={editData.phone_number}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
                  <input
                    type="text"
                    name="lawyer_name"
                    value={editData.lawyer_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Meeting Type</label>
                  <select
                    name="meeting_type"
                    value={editData.meeting_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Consultation">Consultation</option>
                    <option value="Case Discussion">Case Discussion</option>
                    <option value="Document Review">Document Review</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Meeting Date & Time</label>
                  <input
                    type="datetime-local"
                    name="meeting_datetime"
                    value={editData.meeting_datetime}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Selected Slot</label>
                  <input
                    type="text"
                    name="selected_slot"
                    value={editData.selected_slot}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="meeting_status"
                    value={editData.meeting_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Rescheduled">Rescheduled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Available Slots</label>
                  <input
                    type="text"
                    name="available_slots"
                    value={editData.available_slots}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                {editData.meeting_status === "Cancelled" && (
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-500 mb-1">Cancellation Reason</label>
                    <input
                      type="text"
                      name="cancellation_reason"
                      value={editData.cancellation_reason}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                )}
                {editData.meeting_status === "Rescheduled" && (
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-500 mb-1">Rescheduled Date & Time</label>
                    <input
                      type="datetime-local"
                      name="rescheduled_datetime"
                      value={editData.rescheduled_datetime}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                )}
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Meeting Notes</label>
                  <textarea
                    name="meeting_notes"
                    value={editData.meeting_notes}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Meeting Link</label>
                  <input
                    type="url"
                    name="meeting_link"
                    value={editData.meeting_link}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Enter meeting URL"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageClientMeetings;