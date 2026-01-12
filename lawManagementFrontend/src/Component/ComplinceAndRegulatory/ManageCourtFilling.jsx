import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const ManageCourtFilling = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [filings, setFilings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Tracker ID",
    "Case ID",
    "Client Name",
    "Advocate Name",
    "Court Name",
    "Case Type",
    "Filing Type",
    "Filing Deadline",
    "Days Remaining",
    "Status Indicator",
    "Reminder Schedule",
    "Document Status",
    "Last Updated",
    "Remarks",
    "Final Filing Status",
    "Action",
  ];

  // Fetch all filings
  useEffect(() => {
    const fetchFilings = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/list-filing-deadline/`
        );
        setFilings(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching filings:", error);
        setLoading(false);
      }
    };

    fetchFilings();
  }, []);

  // Filter filings based on search term
  const filteredFilings = filings.filter((filing) => {
    const searchTerm = search.toLowerCase();
    return (
      (filing.client_name && filing.client_name.toLowerCase().includes(searchTerm)) ||
      (filing.advocate_name && filing.advocate_name.toLowerCase().includes(searchTerm)) ||
      (filing.case_id && filing.case_id.toLowerCase().includes(searchTerm)) ||
      (filing.tracker_id && filing.tracker_id.toLowerCase().includes(searchTerm))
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

  const handleView = (filing) => {
    setViewData(filing);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (filing) => {
    setEditData(filing);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (trackerId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/delete-filing-deadline/${trackerId}/`
      );
      setFilings(filings.filter(filing => filing.tracker_id !== trackerId));
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting filing:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/update-filing-deadline/${editData.tracker_id}/`,
        editData
      );
      setFilings(filings.map(filing => 
        filing.tracker_id === editData.tracker_id ? editData : filing
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating filing:", error);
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

  // Calculate days remaining
  const calculateDaysRemaining = (deadline) => {
    if (!deadline) return "";
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? `${diffDays} days` : "Expired";
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Compliance And Regulatory{" "}
        <span className="text-gray-600"> / Manage Court Filings</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Court Filings</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search filings..."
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
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
            <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
              <tr>
                {tableHeaders.map((header) => (
                  <th
                    key={header}
                    className="py-3 px-2 sm:px-3 text-left whitespace-nowrap text-xs sm:text-sm"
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
              ) : filteredFilings.length > 0 ? (
                filteredFilings.map((filing, index) => (
                  <tr
                    key={filing.tracker_id}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{filing.tracker_id}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.case_id}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.client_name}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.advocate_name}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.court_name}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.case_type}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.filing_type}</td>
                    <td className="py-2 px-2 sm:px-3">{filing.filing_deadline_date}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        calculateDaysRemaining(filing.filing_deadline_date).includes("Expired") 
                          ? "bg-red-100 text-red-800" 
                          : "bg-green-100 text-green-800"
                      }`}>
                        {calculateDaysRemaining(filing.filing_deadline_date)}
                      </span>
                    </td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        filing.status_indicator === "On Track" 
                          ? "bg-green-100 text-green-800" 
                          : filing.status_indicator === "At Risk" 
                            ? "bg-yellow-100 text-yellow-800" 
                            : "bg-red-100 text-red-800"
                      }`}>
                        {filing.status_indicator}
                      </span>
                    </td>
                    <td className="py-2 px-2 sm:px-3">{filing.reminder_schedule}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        filing.document_preparation_status === "Completed" 
                          ? "bg-green-100 text-green-800" 
                          : filing.document_preparation_status === "In Progress" 
                            ? "bg-yellow-100 text-yellow-800" 
                            : "bg-red-100 text-red-800"
                      }`}>
                        {filing.document_preparation_status}
                      </span>
                    </td>
                    <td className="py-2 px-2 sm:px-3">{filing.last_document_updated}</td>
                    <td className="py-2 px-2 sm:px-3 max-w-xs truncate">{filing.remarks}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        filing.final_filing_status === "Filed" 
                          ? "bg-green-100 text-green-800" 
                          : filing.final_filing_status === "Pending" 
                            ? "bg-yellow-100 text-yellow-800" 
                            : "bg-gray-100 text-gray-800"
                      }`}>
                        {filing.final_filing_status}
                      </span>
                    </td>
                    <td className="py-2 px-2 sm:px-3 whitespace-nowrap">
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
                    No filings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {dropdownOpen !== null && (
          <div
            ref={dropdownRef}
            className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
            style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
          >
            <ul className="text-left">
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
                onClick={() => handleView(filteredFilings[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredFilings[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredFilings[dropdownOpen].tracker_id)}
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Filing Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Tracker ID</p>
                <p className="font-medium">{viewData.tracker_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case ID</p>
                <p className="font-medium">{viewData.case_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Client Name</p>
                <p className="font-medium">{viewData.client_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Advocate Name</p>
                <p className="font-medium">{viewData.advocate_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.court_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Type</p>
                <p className="font-medium">{viewData.case_type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Type</p>
                <p className="font-medium">{viewData.filing_type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Deadline Date</p>
                <p className="font-medium">{viewData.filing_deadline_date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Days Remaining</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    calculateDaysRemaining(viewData.filing_deadline_date).includes("Expired") 
                      ? "bg-red-100 text-red-800" 
                      : "bg-green-100 text-green-800"
                  }`}>
                    {calculateDaysRemaining(viewData.filing_deadline_date)}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status Indicator</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.status_indicator === "On Track" 
                      ? "bg-green-100 text-green-800" 
                      : viewData.status_indicator === "At Risk" 
                        ? "bg-yellow-100 text-yellow-800" 
                        : "bg-red-100 text-red-800"
                  }`}>
                    {viewData.status_indicator}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reminder Schedule</p>
                <p className="font-medium">{viewData.reminder_schedule}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Document Preparation Status</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.document_preparation_status === "Completed" 
                      ? "bg-green-100 text-green-800" 
                      : viewData.document_preparation_status === "In Progress" 
                        ? "bg-yellow-100 text-yellow-800" 
                        : "bg-red-100 text-red-800"
                  }`}>
                    {viewData.document_preparation_status}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Document Updated</p>
                <p className="font-medium">{viewData.last_document_updated}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Remarks</p>
                <p className="font-medium whitespace-pre-line">{viewData.remarks}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Final Filing Status</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.final_filing_status === "Filed" 
                      ? "bg-green-100 text-green-800" 
                      : viewData.final_filing_status === "Pending" 
                        ? "bg-yellow-100 text-yellow-800" 
                        : "bg-gray-100 text-gray-800"
                  }`}>
                    {viewData.final_filing_status}
                  </span>
                </p>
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Filing</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Tracker ID</label>
                  <input
                    type="text"
                    name="tracker_id"
                    value={editData.tracker_id}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    readOnly
                  />
                </div>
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
                  <label className="block text-sm text-gray-500 mb-1">Advocate Name</label>
                  <input
                    type="text"
                    name="advocate_name"
                    value={editData.advocate_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Name</label>
                  <select
                    name="court_name"
                    value={editData.court_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Supreme Court">Supreme Court</option>
                    <option value="High Court">High Court</option>
                    <option value="District Court">District Court</option>
                    <option value="Session Court">Session Court</option>
                    <option value="Magistrate Court">Magistrate Court</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Type</label>
                  <select
                    name="case_type"
                    value={editData.case_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Civil">Civil</option>
                    <option value="Criminal">Criminal</option>
                    <option value="Family">Family</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Labour">Labour</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filing Type</label>
                  <select
                    name="filing_type"
                    value={editData.filing_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Original Petition">Original Petition</option>
                    <option value="Appeal">Appeal</option>
                    <option value="Revision">Revision</option>
                    <option value="Execution">Execution</option>
                    <option value="Interlocutory Application">Interlocutory Application</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filing Deadline Date</label>
                  <input
                    type="date"
                    name="filing_deadline_date"
                    value={editData.filing_deadline_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status Indicator</label>
                  <select
                    name="status_indicator"
                    value={editData.status_indicator}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="On Track">On Track</option>
                    <option value="At Risk">At Risk</option>
                    <option value="Delayed">Delayed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Reminder Schedule</label>
                  <select
                    name="reminder_schedule"
                    value={editData.reminder_schedule}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Bi-Weekly">Bi-Weekly</option>
                    <option value="Monthly">Monthly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Document Preparation Status</label>
                  <select
                    name="document_preparation_status"
                    value={editData.document_preparation_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Last Document Updated</label>
                  <input
                    type="date"
                    name="last_document_updated"
                    value={editData.last_document_updated}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Remarks</label>
                  <textarea
                    name="remarks"
                    value={editData.remarks}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Final Filing Status</label>
                  <select
                    name="final_filing_status"
                    value={editData.final_filing_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Pending">Pending</option>
                    <option value="Filed">Filed</option>
                    <option value="Not Filed">Not Filed</option>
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

export default ManageCourtFilling;