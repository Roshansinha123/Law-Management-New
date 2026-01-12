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
  AlertCircle,
  Check,
  X,
} from "lucide-react";
import axios from "axios";

const ManageCaseDeadline = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [deadlines, setDeadlines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Case ID",
    "Case Title",
    "Client Name",
    "Phone Number",
    "Lawyer Name",
    "Deadline Type",
    "Deadline Date & Time",
    "Status",
    "Action",
  ];

  // Fetch all deadlines
  useEffect(() => {
    const fetchDeadlines = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-deadlines/`
        );
        setDeadlines(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching deadlines:", error);
        setLoading(false);
      }
    };

    fetchDeadlines();
  }, []);

  // Filter deadlines based on search term
  const filteredDeadlines = deadlines.filter((deadline) => {
    const searchTerm = search.toLowerCase();
    return (
      deadline.client_name.toLowerCase().includes(searchTerm) ||
      deadline.lawyer_name.toLowerCase().includes(searchTerm) ||
      deadline.case_id.toLowerCase().includes(searchTerm) ||
      deadline.phone_number.toLowerCase().includes(searchTerm) ||
      deadline.case_title.toLowerCase().includes(searchTerm)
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

  const handleView = async (deadlineId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/get-case-deadline/${deadlineId}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching deadline details:", error);
    }
  };

  const handleEdit = (deadline) => {
    setEditData({
      ...deadline,
      escalation_required: deadline.escalation_required === true,
    });
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/client/delete-case-deadline/${id}/`
      );
      setDeadlines(deadlines.filter(deadline => deadline.id !== id));
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting deadline:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-case-deadline/${editData.id}/`,
        editData
      );
      setDeadlines(deadlines.map(deadline => 
        deadline.id === editData.id ? response.data.data : deadline
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating deadline:", error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData({
      ...editData,
      [name]: type === 'checkbox' ? checked : value,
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

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    const date = new Date(dateTimeString);
    return date.toLocaleString();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Case Management <span className="text-gray-600"> / Manage Deadlines</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Case Deadlines</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search deadlines..."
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
            ) : filteredDeadlines.length > 0 ? (
              filteredDeadlines.map((deadline, index) => (
                <tr
                  key={deadline.id}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">{deadline.case_id}</td>
                  <td className="py-2 px-2 sm:px-4">{deadline.case_title}</td>
                  <td className="py-2 px-2 sm:px-4">{deadline.client_name}</td>
                  <td className="py-2 px-2 sm:px-4">{deadline.phone_number}</td>
                  <td className="py-2 px-2 sm:px-4">{deadline.lawyer_name}</td>
                  <td className="py-2 px-2 sm:px-4">{deadline.deadline_type}</td>
                  <td className="py-2 px-2 sm:px-4">{formatDateTime(deadline.deadline_datetime)}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      deadline.deadline_status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : deadline.deadline_status === "Upcoming" 
                          ? "bg-blue-100 text-blue-800" 
                          : deadline.deadline_status === "Overdue"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {deadline.deadline_status}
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
                  No deadlines found.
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
                onClick={() => handleView(filteredDeadlines[dropdownOpen].id)}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredDeadlines[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredDeadlines[dropdownOpen].id)}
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
              <h3 className="text-xl font-semibold">Case Deadline Details</h3>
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
                  <p className="text-sm text-gray-500">Case ID</p>
                  <p className="font-medium">{viewData.case_id}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Clipboard size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case Title</p>
                  <p className="font-medium">{viewData.case_title}</p>
                </div>
              </div>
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
                  <p className="text-sm text-gray-500">Deadline Type</p>
                  <p className="font-medium">{viewData.deadline_type}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Calendar size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Deadline Date & Time</p>
                  <p className="font-medium">{formatDateTime(viewData.deadline_datetime)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Clock size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Alert Frequency</p>
                  <p className="font-medium">{viewData.alert_frequency}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Escalation Required</p>
                  <p className="font-medium">
                    {viewData.escalation_required ? (
                      <Check size={16} className="text-green-500" />
                    ) : (
                      <X size={16} className="text-red-500" />
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Calendar size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Next Hearing Date</p>
                  <p className="font-medium">
                    {viewData.next_hearing_date || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <p className="font-medium">{viewData.deadline_status}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Clipboard size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Documents Submitted</p>
                  <p className="font-medium">{viewData.documents_submitted}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Penalty Fine</p>
                  <p className="font-medium">{viewData.penalty_fine}</p>
                </div>
              </div>
              {viewData.penalty_fine === "Yes" && (
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    <AlertCircle size={18} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Penalty Amount</p>
                    <p className="font-medium">{viewData.penalty_amount}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertCircle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Final Resolution Status</p>
                  <p className="font-medium">{viewData.final_resolution_status}</p>
                </div>
              </div>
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
              <h3 className="text-xl font-semibold">Edit Case Deadline</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Case ID</label>
                  <input
                    type="text"
                    name="case_id"
                    value={editData.case_id}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Title</label>
                  <input
                    type="text"
                    name="case_title"
                    value={editData.case_title}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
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
                  <label className="block text-sm text-gray-500 mb-1">Deadline Type</label>
                  <select
                    name="deadline_type"
                    value={editData.deadline_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Court Hearing">Court Hearing</option>
                    <option value="Document Submission">Document Submission</option>
                    <option value="Payment Deadline">Payment Deadline</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Deadline Date & Time</label>
                  <input
                    type="datetime-local"
                    name="deadline_datetime"
                    value={editData.deadline_datetime}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Alert Frequency</label>
                  <select
                    name="alert_frequency"
                    value={editData.alert_frequency}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="1 Day Before">1 Day Before</option>
                    <option value="3 Days Before">3 Days Before</option>
                    <option value="1 Week Before">1 Week Before</option>
                    <option value="2 Weeks Before">2 Weeks Before</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="escalation_required"
                    checked={editData.escalation_required}
                    onChange={handleInputChange}
                    className="mr-2"
                    id="escalation_required"
                  />
                  <label htmlFor="escalation_required" className="text-sm text-gray-500">
                    Escalation Required
                  </label>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
                  <input
                    type="date"
                    name="next_hearing_date"
                    value={editData.next_hearing_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="deadline_status"
                    value={editData.deadline_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                    <option value="Overdue">Overdue</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Documents Submitted</label>
                  <select
                    name="documents_submitted"
                    value={editData.documents_submitted}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                    <option value="Partial">Partial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Penalty Fine</label>
                  <select
                    name="penalty_fine"
                    value={editData.penalty_fine}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                {editData.penalty_fine === "Yes" && (
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">Penalty Amount</label>
                    <input
                      type="text"
                      name="penalty_amount"
                      value={editData.penalty_amount}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                )}
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Final Resolution Status</label>
                  <select
                    name="final_resolution_status"
                    value={editData.final_resolution_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Pending Resolution">Pending Resolution</option>
                    <option value="Resolved">Resolved</option>
                    <option value="Appealed">Appealed</option>
                    <option value="Dismissed">Dismissed</option>
                  </select>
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

export default ManageCaseDeadline;