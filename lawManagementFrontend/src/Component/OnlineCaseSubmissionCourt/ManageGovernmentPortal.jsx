import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageGovernmentPortal = () => {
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
    "Case ID",
    "Case Number",
    "Portal Source",
    "Court Name",
    "Status",
    "Hearing Date",
    "Judge Name",
    "Court Fees",
    "Action"
  ];

  // Fetch all government portal case records
  useEffect(() => {
    const fetchCaseData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/government-portal-list/`
        );
        setCaseList(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching government portal case data:", error);
        toast.error("Failed to load case data");
        setLoading(false);
      }
    };

    fetchCaseData();
  }, []);

  // Filter cases based on search term
  const filteredCases = caseList.filter((govCase) => {
    const searchTerm = search.toLowerCase();
    return (
      (govCase.gov_case_id && govCase.gov_case_id.toLowerCase().includes(searchTerm)) ||
      (govCase.gov_case_number && govCase.gov_case_number.toLowerCase().includes(searchTerm)) ||
      (govCase.gov_court_name && govCase.gov_court_name.toLowerCase().includes(searchTerm)) ||
      (govCase.gov_judge_name && govCase.gov_judge_name.toLowerCase().includes(searchTerm))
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

  const handleView = async (caseId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/government-portal/${caseId}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching case details:", error);
      toast.error("Failed to load case details");
    }
  };

  const handleEdit = (govCase) => {
    setEditData(govCase);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (caseId) => {
    if (window.confirm("Are you sure you want to delete this government case record?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/government-portal/${caseId}/`
        );
        setCaseList(caseList.filter(govCase => govCase.gov_case_id !== caseId));
        setDropdownOpen(null);
        toast.success("Government case record deleted successfully");
      } catch (error) {
        console.error("Error deleting case:", error);
        toast.error("Failed to delete government case record");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/government-portal/${editData.gov_case_id}/`,
        editData
      );
      
      setCaseList(caseList.map(govCase => 
        govCase.gov_case_id === editData.gov_case_id ? response.data : govCase
      ));
      setShowEditModal(false);
      toast.success("Government case updated successfully");
    } catch (error) {
      console.error("Error updating government case:", error);
      toast.error("Failed to update government case");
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

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Court Case Management{" "}
        <span className="text-gray-600"> / Manage Government Portal Cases</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Government Portal Cases</h2>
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
                filteredCases.map((govCase, index) => (
                  <tr
                    key={govCase.gov_case_id}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{govCase.gov_case_id || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.gov_case_number || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.court_portal_source || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.gov_court_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.auto_fetched_status || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(govCase.gov_hearing_date) || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.gov_judge_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{govCase.court_fees_paid ? "Paid" : "Pending"}</td>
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
                    No government case records found.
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
                onClick={() => handleView(filteredCases[dropdownOpen].gov_case_id)}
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
                onClick={() => handleDelete(filteredCases[dropdownOpen].gov_case_id)}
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
              <h3 className="text-xl font-semibold">Government Case Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <h4 className="text-lg font-medium mb-2 text-gray-700">Basic Information</h4>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case ID</p>
                <p className="font-medium">{viewData.gov_case_id || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Number</p>
                <p className="font-medium">{viewData.gov_case_number || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Portal Source</p>
                <p className="font-medium">{viewData.court_portal_source || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.gov_court_name || "-"}</p>
              </div>
              
              <div className="md:col-span-2 mt-4">
                <h4 className="text-lg font-medium mb-2 text-gray-700">Case Details</h4>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-medium">{viewData.auto_fetched_status || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Date</p>
                <p className="font-medium">{formatDate(viewData.gov_hearing_date) || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Judge Name</p>
                <p className="font-medium">{viewData.gov_judge_name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Fees</p>
                <p className="font-medium">{viewData.court_fees_paid ? "Paid" : "Pending"}</p>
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
              <h3 className="text-xl font-semibold">Edit Government Case</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <h4 className="text-lg font-medium mb-2 text-gray-700">Basic Information</h4>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case ID</label>
                  <input
                    type="text"
                    name="gov_case_id"
                    value={editData.gov_case_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Number</label>
                  <input
                    type="text"
                    name="gov_case_number"
                    value={editData.gov_case_number || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Portal Source</label>
                  <select
                    name="court_portal_source"
                    value={editData.court_portal_source || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Portal Source</option>
                    <option value="ECourts">eCourts</option>
                    <option value="DistrictCourt">District Court Portal</option>
                    <option value="HighCourt">High Court Portal</option>
                    <option value="SupremeCourt">Supreme Court Portal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Name</label>
                  <input
                    type="text"
                    name="gov_court_name"
                    value={editData.gov_court_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                
                <div className="md:col-span-2 mt-4">
                  <h4 className="text-lg font-medium mb-2 text-gray-700">Case Details</h4>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="auto_fetched_status"
                    value={editData.auto_fetched_status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Adjourned">Adjourned</option>
                    <option value="Dismissed">Dismissed</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
                  <input
                    type="date"
                    name="gov_hearing_date"
                    value={editData.gov_hearing_date ? editData.gov_hearing_date.split('T')[0] : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Judge Name</label>
                  <input
                    type="text"
                    name="gov_judge_name"
                    value={editData.gov_judge_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Fees Paid</label>
                  <select
                    name="court_fees_paid"
                    value={editData.court_fees_paid ? "true" : "false"}
                    onChange={(e) => handleInputChange({
                      target: {
                        name: "court_fees_paid",
                        value: e.target.value === "true"
                      }
                    })}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="true">Paid</option>
                    <option value="false">Pending</option>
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

export default ManageGovernmentPortal;