import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageScheduleWitness = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [witnessList, setWitnessList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Witness ID",
    "Case ID",
    "Case Number",
    "Witness Name",
    "Contact Number",
    "Email ID",
    "Scheduled Date",
    "Scheduled Time",
    "Status",
    "Actions"
  ];

  // Fetch all witness records
  useEffect(() => {
    const fetchWitnessData = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/witness-management/list-witness-schedules/`
        );
        setWitnessList(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching witness data:", error);
        toast.error("Failed to load witness data");
        setLoading(false);
      }
    };

    fetchWitnessData();
  }, []);

  // Filter witnesses based on search term
  const filteredWitnesses = witnessList.filter((witness) => {
    const searchTerm = search.toLowerCase();
    return (
      (witness.witness_id && witness.witness_id.toString().toLowerCase().includes(searchTerm)) ||
      (witness.case_id && witness.case_id.toString().toLowerCase().includes(searchTerm)) ||
      (witness.case_number && witness.case_number.toLowerCase().includes(searchTerm)) ||
      (witness.witness_name && witness.witness_name.toLowerCase().includes(searchTerm)) ||
      (witness.contact_number && witness.contact_number.toLowerCase().includes(searchTerm)) ||
      (witness.email && witness.email.toLowerCase().includes(searchTerm))
    )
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

  const handleView = async (witnessId) => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/witness-management/get-witness-schedule/${witnessId}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching witness details:", error);
      toast.error("Failed to load witness details");
    }
  };

  const handleEdit = (witness) => {
    setEditData(witness);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (witnessId) => {
    if (window.confirm("Are you sure you want to delete this witness schedule?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/witness-management/delete-witness-schedule/${witnessId}/`
        );
        setWitnessList(witnessList.filter(witness => witness.witness_id !== witnessId));
        setDropdownOpen(null);
        toast.success("Witness schedule deleted successfully");
      } catch (error) {
        console.error("Error deleting witness:", error);
        toast.error("Failed to delete witness schedule");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/witness-management/update-witness-schedule/${editData.witness_id}/`,
        editData
      );
      
      setWitnessList(witnessList.map(witness => 
        witness.witness_id === editData.witness_id ? response.data : witness
      ));
      setShowEditModal(false);
      toast.success("Witness schedule updated successfully");
    } catch (error) {
      console.error("Error updating witness:", error);
      toast.error("Failed to update witness schedule");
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
        <span className="text-gray-600"> / Manage Witness Schedules</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Witness Schedules</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search witnesses..."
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
              ) : filteredWitnesses.length > 0 ? (
                filteredWitnesses.map((witness, index) => (
                  <tr
                    key={witness.witness_id}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{witness.witness_id}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.case_id}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.case_number}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.witness_name}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.contact_number}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.email}</td>
                    <td className="py-2 px-2 sm:px-3">{new Date(witness.scheduled_date).toLocaleDateString()}</td>
                    <td className="py-2 px-2 sm:px-3">{witness.scheduled_time}</td>
                    <td className="py-2 px-2 sm:px-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        witness.status === "Confirmed" 
                          ? "bg-green-100 text-green-800" 
                          : witness.status === "Pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                      }`}>
                        {witness.status}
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
                    No witness records found.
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
                onClick={() => handleView(filteredWitnesses[dropdownOpen].witness_id)}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredWitnesses[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredWitnesses[dropdownOpen].witness_id)}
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
              <h3 className="text-xl font-semibold">Witness Schedule Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Witness ID</p>
                <p className="font-medium">{viewData.witness_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case ID</p>
                <p className="font-medium">{viewData.case_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Number</p>
                <p className="font-medium">{viewData.case_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Witness Name</p>
                <p className="font-medium">{viewData.witness_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Contact Number</p>
                <p className="font-medium">{viewData.contact_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email ID</p>
                <p className="font-medium">{viewData.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Scheduled Date</p>
                <p className="font-medium">{new Date(viewData.scheduled_date).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Scheduled Time</p>
                <p className="font-medium">{viewData.scheduled_time}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-medium">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    viewData.status === "Confirmed" 
                      ? "bg-green-100 text-green-800" 
                      : viewData.status === "Pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-red-100 text-red-800"
                  }`}>
                    {viewData.status}
                  </span>
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Notes</p>
                <p className="font-medium whitespace-pre-line">{viewData.notes || "N/A"}</p>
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
              <h3 className="text-xl font-semibold">Edit Witness Schedule</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Witness ID</label>
                  <input
                    type="text"
                    name="witness_id"
                    value={editData.witness_id}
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
                  <label className="block text-sm text-gray-500 mb-1">Case Number</label>
                  <input
                    type="text"
                    name="case_number"
                    value={editData.case_number}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Witness Name</label>
                  <input
                    type="text"
                    name="witness_name"
                    value={editData.witness_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Contact Number</label>
                  <input
                    type="text"
                    name="contact_number"
                    value={editData.contact_number}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Email ID</label>
                  <input
                    type="email"
                    name="email"
                    value={editData.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Scheduled Date</label>
                  <input
                    type="date"
                    name="scheduled_date"
                    value={editData.scheduled_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Scheduled Time</label>
                  <input
                    type="time"
                    name="scheduled_time"
                    value={editData.scheduled_time}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="status"
                    value={editData.status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Notes</label>
                  <textarea
                    name="notes"
                    value={editData.notes || ""}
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

export default ManageScheduleWitness;