import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageOnlineCase = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [caseList, setCaseList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Client Name",
    "Case Title",
    "Case Type",
    "Filing Category",
    "Filing Description",
    "Court Type",
    "Court Name",
    "Created At",
    "Filing Date",
    "Filing Number",
    "Tracking ID",
    "Assigned Judge",
    "Hearing Date",
    "Status",
    "Action"
  ];

  // Fetch all court case records
  useEffect(() => {
    const fetchCaseData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/courtcasefiling-list/`
        );
        setCaseList(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching case data:", error);
        toast.error("Failed to load case data");
        setLoading(false);
      }
    };

    fetchCaseData();
  }, []);

  // Filter cases based on search term
  const filteredCases = caseList.filter((courtCase) => {
    const searchTerm = search.toLowerCase();
    return (
      (courtCase.client_name && courtCase.client_name.toLowerCase().includes(searchTerm)) ||
      (courtCase.case_title && courtCase.case_title.toLowerCase().includes(searchTerm)) ||
      (courtCase.filing_number && courtCase.filing_number.toLowerCase().includes(searchTerm)) ||
      (courtCase.tracking_id && courtCase.tracking_id.toLowerCase().includes(searchTerm))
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

  const handleView = async (filingNumber) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/courtcasefiling/${filingNumber}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching case details:", error);
      toast.error("Failed to load case details");
    }
  };

  const handleEdit = (courtCase) => {
    setEditData(courtCase);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (filingNumber) => {
    if (window.confirm("Are you sure you want to delete this case?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/courtcasefiling/${filingNumber}/`
        );
        setCaseList(caseList.filter(courtCase => courtCase.filing_number !== filingNumber));
        setDropdownOpen(null);
        toast.success("Case deleted successfully");
      } catch (error) {
        console.error("Error deleting case:", error);
        toast.error("Failed to delete case");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/courtcasefiling/${editData.filing_number}/`,
        editData
      );
      
      setCaseList(caseList.map(courtCase => 
        courtCase.filing_number === editData.filing_number ? response.data : courtCase
      ));
      setShowEditModal(false);
      toast.success("Case updated successfully");
    } catch (error) {
      console.error("Error updating case:", error);
      toast.error("Failed to update case");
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

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Format datetime for display
  const formatDateTime = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Court Case Management{" "}
        <span className="text-gray-600"> / Manage Online Cases</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Online Cases</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search cases..."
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
              ) : filteredCases.length > 0 ? (
                filteredCases.map((courtCase, index) => (
                  <tr
                    key={courtCase.filing_number}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{courtCase.client_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.case_title || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.case_type || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.filing_category || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.filing_description || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.court_type || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.court_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDateTime(courtCase.created_at) || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(courtCase.filing_date) || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.filing_number || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.tracking_id || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.assigned_judge || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDateTime(courtCase.hearing_date) || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        courtCase.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                        courtCase.status === "Approved" ? "bg-green-100 text-green-800" :
                        courtCase.status === "Rejected" ? "bg-red-100 text-red-800" :
                        "bg-gray-100 text-gray-800"
                      }`}>
                        {courtCase.status || "Unknown"}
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
                    No case records found.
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
                onClick={() => handleView(filteredCases[dropdownOpen].filing_number)}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredCases[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredCases[dropdownOpen].filing_number)}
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
              <h3 className="text-xl font-semibold">Case Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Client Name</p>
                <p className="font-medium">{viewData.client_name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Title</p>
                <p className="font-medium">{viewData.case_title || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Type</p>
                <p className="font-medium">{viewData.case_type || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Category</p>
                <p className="font-medium">{viewData.filing_category || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Description</p>
                <p className="font-medium">{viewData.filing_description || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Type</p>
                <p className="font-medium">{viewData.court_type || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.court_name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Created At</p>
                <p className="font-medium">{formatDateTime(viewData.created_at) || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Submitted to Court</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.submit_to_court_portal === "Yes" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {viewData.submit_to_court_portal || "No"}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Date</p>
                <p className="font-medium">{formatDate(viewData.filing_date) || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Number</p>
                <p className="font-medium">{viewData.filing_number || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Tracking ID</p>
                <p className="font-medium">{viewData.tracking_id || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Assigned Judge</p>
                <p className="font-medium">{viewData.assigned_judge || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Date</p>
                <p className="font-medium">{formatDateTime(viewData.hearing_date) || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                    viewData.status === "Approved" ? "bg-green-100 text-green-800" :
                    viewData.status === "Rejected" ? "bg-red-100 text-red-800" :
                    "bg-gray-100 text-gray-800"
                  }`}>
                    {viewData.status || "Unknown"}
                  </span>
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Additional Notes</p>
                <p className="font-medium whitespace-pre-line">{viewData.additional_notes || "-"}</p>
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
              <h3 className="text-xl font-semibold">Edit Case</h3>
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
                    value={editData.client_name || ""}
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
                    value={editData.case_title || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Type</label>
                  <select
                    name="case_type"
                    value={editData.case_type || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Case Type</option>
                    <option value="Civil">Civil</option>
                    <option value="Criminal">Criminal</option>
                    <option value="Family">Family</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Labor">Labor</option>
                    <option value="Administrative">Administrative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filing Category</label>
                  <select
                    name="filing_category"
                    value={editData.filing_category || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Filing Category</option>
                    <option value="Complaint">Complaint</option>
                    <option value="Petition">Petition</option>
                    <option value="Motion">Motion</option>
                    <option value="Appeal">Appeal</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Filing Description</label>
                  <textarea
                    name="filing_description"
                    value={editData.filing_description || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Type</label>
                  <select
                    name="court_type"
                    value={editData.court_type || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Court Type</option>
                    <option value="Supreme Court">Supreme Court</option>
                    <option value="High Court">High Court</option>
                    <option value="District Court">District Court</option>
                    <option value="Magistrate Court">Magistrate Court</option>
                    <option value="Special Court">Special Court</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Name</label>
                  <input
                    type="text"
                    name="court_name"
                    value={editData.court_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Submitted to Court</label>
                  <select
                    name="submit_to_court_portal"
                    value={editData.submit_to_court_portal || "No"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filing Date</label>
                  <input
                    type="date"
                    name="filing_date"
                    value={editData.filing_date ? editData.filing_date.split('T')[0] : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filing Number</label>
                  <input
                    type="text"
                    name="filing_number"
                    value={editData.filing_number || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Tracking ID</label>
                  <input
                    type="text"
                    name="tracking_id"
                    value={editData.tracking_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Assigned Judge</label>
                  <input
                    type="text"
                    name="assigned_judge"
                    value={editData.assigned_judge || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
                  <input
                    type="datetime-local"
                    name="hearing_date"
                    value={editData.hearing_date ? editData.hearing_date.replace('Z', '') : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="status"
                    value={editData.status || "Pending"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Additional Notes</label>
                  <textarea
                    name="additional_notes"
                    value={editData.additional_notes || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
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

export default ManageOnlineCase;