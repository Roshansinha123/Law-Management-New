import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageCaseFilling = () => {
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
    "Contact",
    "Case Title",
    "Filing Number",
    "Case Type",
    "Court Name",
    "Status",
    "Last Updated",
    "Action"
  ];

  // Fetch all auto-filling case records
  useEffect(() => {
    const fetchCaseData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/autofilling-list/`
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
      (courtCase.client_full_name && courtCase.client_full_name.toLowerCase().includes(searchTerm)) ||
      (courtCase.client_contact_number && courtCase.client_contact_number.toLowerCase().includes(searchTerm)) ||
      (courtCase.case_title && courtCase.case_title.toLowerCase().includes(searchTerm)) ||
      (courtCase.filing_number && courtCase.filing_number.toLowerCase().includes(searchTerm))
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
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/autofilling/${filingNumber}/`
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
          `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/autofilling/${filingNumber}/`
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
        `${import.meta.env.VITE_APP_BASE_URL}/courtcase-fe/autofilling/${editData.filing_number}/`,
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

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Court Case Management{" "}
        <span className="text-gray-600"> / Manage Auto-Filling Cases</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Auto-Filling Cases</h2>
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
                    <td className="py-2 px-2 sm:px-3">{courtCase.client_full_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.client_contact_number || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.case_title || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.filing_number || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.case_type || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.court_name || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{courtCase.status || "-"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(courtCase.last_updated_at) || "-"}</td>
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
              <div className="md:col-span-2">
                <h4 className="text-lg font-medium mb-2 text-gray-700">Client Information</h4>
              </div>
              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium">{viewData.client_full_name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact Number</p>
                <p className="font-medium">{viewData.client_contact_number || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{viewData.client_email || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium">{viewData.client_gender || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Date of Birth</p>
                <p className="font-medium">{formatDate(viewData.client_dob) || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Occupation</p>
                <p className="font-medium">{viewData.client_occupation || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Religion</p>
                <p className="font-medium">{viewData.client_religion || "-"}</p>
              </div>
              
              <div className="md:col-span-2 mt-4">
                <h4 className="text-lg font-medium mb-2 text-gray-700">Case Information</h4>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Title</p>
                <p className="font-medium">{viewData.case_title || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filing Number</p>
                <p className="font-medium">{viewData.filing_number || "-"}</p>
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
                <p className="text-sm text-gray-500">Act/Section</p>
                <p className="font-medium">{viewData.act_section || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.court_name || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Bench</p>
                <p className="font-medium">{viewData.court_bench || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-medium">{viewData.status || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="font-medium">{formatDate(viewData.last_updated_at) || "-"}</p>
              </div>
              
              <div className="md:col-span-2 mt-4">
                <h4 className="text-lg font-medium mb-2 text-gray-700">Legal Representation</h4>
              </div>
              <div>
                <p className="text-sm text-gray-500">Lawyer Details</p>
                <p className="font-medium">{viewData.lawyer_details || "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Advocate Name</p>
                <p className="font-medium">{viewData.advocate_name || "-"}</p>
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
                <div className="md:col-span-2">
                  <h4 className="text-lg font-medium mb-2 text-gray-700">Client Information</h4>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Full Name</label>
                  <input
                    type="text"
                    name="client_full_name"
                    value={editData.client_full_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Contact Number</label>
                  <input
                    type="text"
                    name="client_contact_number"
                    value={editData.client_contact_number || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    name="client_email"
                    value={editData.client_email || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Gender</label>
                  <select
                    name="client_gender"
                    value={editData.client_gender || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    name="client_dob"
                    value={editData.client_dob ? editData.client_dob.split('T')[0] : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Occupation</label>
                  <input
                    type="text"
                    name="client_occupation"
                    value={editData.client_occupation || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Religion</label>
                  <input
                    type="text"
                    name="client_religion"
                    value={editData.client_religion || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div className="md:col-span-2 mt-4">
                  <h4 className="text-lg font-medium mb-2 text-gray-700">Case Information</h4>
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
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Act/Section</label>
                  <input
                    type="text"
                    name="act_section"
                    value={editData.act_section || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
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
                  <label className="block text-sm text-gray-500 mb-1">Court Bench</label>
                  <input
                    type="text"
                    name="court_bench"
                    value={editData.court_bench || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <input
                    type="text"
                    name="status"
                    value={editData.status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div className="md:col-span-2 mt-4">
                  <h4 className="text-lg font-medium mb-2 text-gray-700">Legal Representation</h4>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Lawyer Details</label>
                  <textarea
                    name="lawyer_details"
                    value={editData.lawyer_details || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="2"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Advocate Name</label>
                  <input
                    type="text"
                    name="advocate_name"
                    value={editData.advocate_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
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

export default ManageCaseFilling;