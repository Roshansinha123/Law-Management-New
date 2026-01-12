import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const ManageLawyerLicense = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [licenses, setLicenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Compliance ID",
    "Lawyer Name",
    "Bar Council Number",
    "Bar Council Name",
    "License Issue Date",
    "License Expiry Date",
    "Payment Status",
    "Status",
    "Action",
  ];

  // Fetch all licenses
  useEffect(() => {
    const fetchLicenses = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/list-license-renewal/`
        );
        setLicenses(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching licenses:", error);
        setLoading(false);
      }
    };

    fetchLicenses();
  }, []);

  // Filter licenses based on search term
  const filteredLicenses = licenses.filter((license) => {
    const searchTerm = search.toLowerCase();
    return (
      license.lawyer_name.toLowerCase().includes(searchTerm) ||
      license.bar_council_number.toLowerCase().includes(searchTerm) ||
      license.compliance_id.toLowerCase().includes(searchTerm)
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

  const handleView = (license) => {
    setViewData(license);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (license) => {
    setEditData(license);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (complianceId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/delete-license-renewal/${complianceId}/`
      );
      setLicenses(licenses.filter(license => license.compliance_id !== complianceId));
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting license:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/update-license-renewal/${editData.compliance_id}/`,
        editData
      );
      setLicenses(licenses.map(license => 
        license.compliance_id === editData.compliance_id ? editData : license
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating license:", error);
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
        Compliance And Regulatory{" "}
        <span className="text-gray-600"> / Manage Compliance & Regulatory</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Lawyer Licenses</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search licenses..."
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
            ) : filteredLicenses.length > 0 ? (
              filteredLicenses.map((license, index) => (
                <tr
                  key={license.compliance_id}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">{license.compliance_id}</td>
                  <td className="py-2 px-2 sm:px-4">{license.lawyer_name}</td>
                  <td className="py-2 px-2 sm:px-4">{license.bar_council_number}</td>
                  <td className="py-2 px-2 sm:px-4">{license.bar_council_name}</td>
                  <td className="py-2 px-2 sm:px-4">{license.license_issue_date}</td>
                  <td className="py-2 px-2 sm:px-4">{license.license_expiry_date}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      license.payment_status === "Paid" 
                        ? "bg-green-100 text-green-800" 
                        : license.payment_status === "Pending" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-red-100 text-red-800"
                    }`}>
                      {license.payment_status}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      license.status === "Approved" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {license.status}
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
                  No licenses found.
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
                onClick={() => handleView(filteredLicenses[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredLicenses[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredLicenses[dropdownOpen].compliance_id)}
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
              <h3 className="text-xl font-semibold">License Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Compliance ID</p>
                <p className="font-medium">{viewData.compliance_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Lawyer Name</p>
                <p className="font-medium">{viewData.lawyer_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Bar Council Number</p>
                <p className="font-medium">{viewData.bar_council_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Bar Council Name</p>
                <p className="font-medium">{viewData.bar_council_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">License Issue Date</p>
                <p className="font-medium">{viewData.license_issue_date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">License Expiry Date</p>
                <p className="font-medium">{viewData.license_expiry_date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Renewal Alert Date</p>
                <p className="font-medium">{viewData.renewal_due_alert_date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment Status</p>
                <p className="font-medium">{viewData.payment_status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-medium">{viewData.status}</p>
              </div>
              {viewData.bar_council_url && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Bar Council URL</p>
                  <a 
                    href={viewData.bar_council_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    View Document
                  </a>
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
              <h3 className="text-xl font-semibold">Edit License</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Bar Council Number</label>
                  <input
                    type="text"
                    name="bar_council_number"
                    value={editData.bar_council_number}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Bar Council Name</label>
                  <input
                    type="text"
                    name="bar_council_name"
                    value={editData.bar_council_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">License Issue Date</label>
                  <input
                    type="date"
                    name="license_issue_date"
                    value={editData.license_issue_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">License Expiry Date</label>
                  <input
                    type="date"
                    name="license_expiry_date"
                    value={editData.license_expiry_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Renewal Alert Date</label>
                  <input
                    type="date"
                    name="renewal_due_alert_date"
                    value={editData.renewal_due_alert_date}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Payment Status</label>
                  <select
                    name="payment_status"
                    value={editData.payment_status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Unpaid">Unpaid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Status</label>
                  <select
                    name="status"
                    value={editData.status}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Bar Council URL</label>
                  <input
                    type="text"
                    name="bar_council_url"
                    value={editData.bar_council_url}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Enter document URL"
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

export default ManageLawyerLicense;