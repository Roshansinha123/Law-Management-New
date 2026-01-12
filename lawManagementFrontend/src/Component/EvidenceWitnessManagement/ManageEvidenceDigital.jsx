import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageEvidenceDigital = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [evidenceList, setEvidenceList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Custody ID",
    "Evidence ID",
    "From Person",
    "To Person",
    "Transfer Date",
    "Location",
    "Mode of Transfer",
    "Confirmation",
    "Action",
  ];

  // Fetch all evidence custody records
  useEffect(() => {
    const fetchEvidenceData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/list-evidence-custody/`
        );
        setEvidenceList(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching evidence data:", error);
        toast.error("Failed to load evidence data");
        setLoading(false);
      }
    };

    fetchEvidenceData();
  }, []);

  // Filter evidence based on search term
  const filteredEvidence = evidenceList.filter((evidence) => {
    const searchTerm = search.toLowerCase();
    return (
      (evidence.custody_id && evidence.custody_id.toString().toLowerCase().includes(searchTerm)) ||
      (evidence.evidence_id && evidence.evidence_id.toString().toLowerCase().includes(searchTerm)) ||
      (evidence.from_person && evidence.from_person.toLowerCase().includes(searchTerm)) ||
      (evidence.to_person && evidence.to_person.toLowerCase().includes(searchTerm)) ||
      (evidence.location && evidence.location.toLowerCase().includes(searchTerm))
    );
  });

  const toggleDropdown = (index, event) => {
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
    setDropdownOpen(index === dropdownOpen ? null : index);
  };

  const handleView = async (custodyId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/getby-evidence-custody/${custodyId}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching evidence details:", error);
      toast.error("Failed to load evidence details");
    }
  };

  const handleEdit = (evidence) => {
    setEditData(evidence);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (custodyId) => {
    if (window.confirm("Are you sure you want to delete this evidence custody record?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/delete-evidence-custody/${custodyId}/`
        );
        setEvidenceList(evidenceList.filter(evidence => evidence.custody_id !== custodyId));
        setDropdownOpen(null);
        toast.success("Evidence custody record deleted successfully");
      } catch (error) {
        console.error("Error deleting evidence:", error);
        toast.error("Failed to delete evidence record");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/update-evidence-custody/${editData.custody_id}/`,
        editData
      );
      
      setEvidenceList(evidenceList.map(evidence => 
        evidence.custody_id === editData.custody_id ? response.data : evidence
      ));
      setShowEditModal(false);
      toast.success("Evidence custody record updated successfully");
    } catch (error) {
      console.error("Error updating evidence:", error);
      toast.error("Failed to update evidence record");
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
        Evidence And Witness Management{" "}
        <span className="text-gray-600"> / Manage Evidence Custody</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Evidence Custody</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search evidence..."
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
              ) : filteredEvidence.length > 0 ? (
                filteredEvidence.map((evidence, index) => (
                  <tr
                    key={evidence.custody_id}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{evidence.custody_id}</td>
                    <td className="py-2 px-2 sm:px-3">{evidence.evidence_id}</td>
                    <td className="py-2 px-2 sm:px-3">{evidence.from_person}</td>
                    <td className="py-2 px-2 sm:px-3">{evidence.to_person}</td>
                    <td className="py-2 px-2 sm:px-3">
                      {new Date(evidence.transfer_date).toLocaleString()}
                    </td>
                    <td className="py-2 px-2 sm:px-3">{evidence.location}</td>
                    <td className="py-2 px-2 sm:px-3">{evidence.mode_of_transfer}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        evidence.confirmation_received === "Yes" 
                          ? "bg-green-100 text-green-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {evidence.confirmation_received}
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
                    No evidence records found.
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
                onClick={() => handleView(filteredEvidence[dropdownOpen].custody_id)}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredEvidence[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredEvidence[dropdownOpen].custody_id)}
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
              <h3 className="text-xl font-semibold">Evidence Custody Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Custody ID</p>
                <p className="font-medium">{viewData.custody_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Evidence ID</p>
                <p className="font-medium">{viewData.evidence_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">From Person</p>
                <p className="font-medium">{viewData.from_person}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">To Person</p>
                <p className="font-medium">{viewData.to_person}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Transfer Date</p>
                <p className="font-medium">{new Date(viewData.transfer_date).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">{viewData.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Mode of Transfer</p>
                <p className="font-medium">{viewData.mode_of_transfer}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reason for Transfer</p>
                <p className="font-medium">{viewData.reason_for_transfer}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Confirmation Received</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.confirmation_received === "Yes" 
                      ? "bg-green-100 text-green-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {viewData.confirmation_received}
                  </span>
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Remarks</p>
                <p className="font-medium whitespace-pre-line">{viewData.remarks || "N/A"}</p>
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
              <h3 className="text-xl font-semibold">Edit Evidence Custody</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Custody ID</label>
                  <input
                    type="text"
                    name="custody_id"
                    value={editData.custody_id}
                    className="w-full p-2 border rounded-md bg-gray-100"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Evidence ID</label>
                  <input
                    type="text"
                    name="evidence_id"
                    value={editData.evidence_id}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">From Person</label>
                  <input
                    type="text"
                    name="from_person"
                    value={editData.from_person}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">To Person</label>
                  <input
                    type="text"
                    name="to_person"
                    value={editData.to_person}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Transfer Date</label>
                  <input
                    type="datetime-local"
                    name="transfer_date"
                    value={editData.transfer_date ? editData.transfer_date.slice(0, 16) : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={editData.location}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Mode of Transfer</label>
                  <select
                    name="mode_of_transfer"
                    value={editData.mode_of_transfer}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select</option>
                    <option value="Hand-to-hand">Hand-to-hand</option>
                    <option value="Courier">Courier</option>
                    <option value="Secure Transport">Secure Transport</option>
                    <option value="Digital Transfer">Digital Transfer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Reason for Transfer</label>
                  <input
                    type="text"
                    name="reason_for_transfer"
                    value={editData.reason_for_transfer}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Confirmation Received</label>
                  <select
                    name="confirmation_received"
                    value={editData.confirmation_received}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select</option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Remarks</label>
                  <textarea
                    name="remarks"
                    value={editData.remarks || ""}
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

export default ManageEvidenceDigital;