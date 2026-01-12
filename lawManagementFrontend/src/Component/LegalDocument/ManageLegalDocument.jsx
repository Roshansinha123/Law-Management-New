import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
  Check,
  X,
  AlertTriangle,
  Bell,
  FileText,
  Hash,
  User,
  Mail,
  Phone,
  Shield,
  ClipboardCheck,
} from "lucide-react";
import axios from "axios";

const ManageLegalDocument = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [signatures, setSignatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Document ID",
    "Case Number",
    "Client Name",
    "Document Type",
    "Linked Case ID",
    "Court Name",
    "Jurisdiction",
    " Date Upload",
    "Validation ID",
    "Issue Date",
    "Action",
  ];

  // Fetch all signatures
  useEffect(() => {
    const fetchSignatures = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-legal-document/`
        );
        setSignatures(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching signatures:", error);
        setLoading(false);
      }
    };

    fetchSignatures();
  }, []);

  // Filter signatures based on search term
  const filteredSignatures = signatures.filter((signature) => {
    const searchTerm = search.toLowerCase();
    return (
      signature.signer_name?.toLowerCase().includes(searchTerm) ||
      (signature.case_id?.toLowerCase().includes(searchTerm)) ||
      (signature.signature_documentid?.toLowerCase().includes(searchTerm)) ||
      (signature.signer_contact?.toLowerCase().includes(searchTerm))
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

  const handleView = (signature) => {
    setViewData(signature);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (signature) => {
    setEditData({
      ...signature,
      integrity_check: signature.integrity_check ? "true" : "false",
      forgery_detection_alert: signature.forgery_detection_alert ? "true" : "false",
      auto_notify_lawyer: signature.auto_notify_lawyer ? "true" : "false"
    });
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this signature?")) {
      return;
    }
    
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/delete/${id}/`
      );
      setSignatures(signatures.filter(signature => signature.id !== id));
      setDropdownOpen(null);
      alert("Signature deleted successfully!");
    } catch (error) {
      console.error("Error deleting signature:", error);
      alert("Failed to delete signature. Please try again.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...editData,
        integrity_check: editData.integrity_check === "true",
        forgery_detection_alert: editData.forgery_detection_alert === "true",
        auto_notify_lawyer: editData.auto_notify_lawyer === "true"
      };
      
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/update/${editData.id}/`,
        payload
      );
      
      setSignatures(signatures.map(sig => 
        sig.id === editData.id ? response.data : sig
      ));
      setShowEditModal(false);
      alert("Signature updated successfully!");
    } catch (error) {
      console.error("Error updating signature:", error);
      alert("Failed to update signature. Please try again.");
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
        Document Management <span className="text-gray-600"> / E-Signatures</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage E-Signatures</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search signatures..."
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
            ) : filteredSignatures.length > 0 ? (
              filteredSignatures.map((signature, index) => (
                <tr
                  key={signature.id || index}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">
                    {signature.signature_documentid || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {signature.case_id || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {signature.signer_name || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {signature.signer_contact || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4" title={signature.signature_hash_value}>
                    {signature.signature_hash_value
                      ? `${signature.signature_hash_value.substring(0, 10)}...`
                      : "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`inline-flex items-center gap-1 ${
                      signature.integrity_check ? "text-green-600" : "text-red-600"
                    }`}>
                      {signature.integrity_check ? (
                        <Check size={16} />
                      ) : (
                        <X size={16} />
                      )}
                      {signature.integrity_check ? " Pass" : " Fail"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`inline-flex items-center gap-1 ${
                      signature.forgery_detection_alert ? "text-red-600" : "text-green-600"
                    }`}>
                      {signature.forgery_detection_alert ? (
                        <AlertTriangle size={16} />
                      ) : (
                        <Check size={16} />
                      )}
                      {signature.forgery_detection_alert ? " Yes" : " No"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {signature.validation_source || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`inline-flex items-center gap-1 ${
                      signature.auto_notify_lawyer ? "text-green-600" : "text-gray-600"
                    }`}>
                      {signature.auto_notify_lawyer ? (
                        <Bell size={16} />
                      ) : (
                        <X size={16} />
                      )}
                      {signature.auto_notify_lawyer ? " Yes" : " No"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                      signature.file_compliance_status === "Compliant"
                        ? "bg-green-100 text-green-800"
                        : signature.file_compliance_status === "Not Compliant"
                        ? "bg-red-100 text-red-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {signature.file_compliance_status || "Pending"}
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
                  No e-signatures found.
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
                onClick={() => handleView(filteredSignatures[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredSignatures[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredSignatures[dropdownOpen].id)}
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
              <h3 className="text-xl font-semibold">E-Signature Details</h3>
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
                  <FileText size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Document ID</p>
                  <p className="font-medium">{viewData.signature_documentid || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Hash size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case Number</p>
                  <p className="font-medium">{viewData.case_id || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <User size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Signer Name</p>
                  <p className="font-medium">{viewData.signer_name || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {viewData.signer_contact?.includes('@') ? (
                    <Mail size={18} className="text-blue-500" />
                  ) : (
                    <Phone size={18} className="text-blue-500" />
                  )}
                </div>
                <div>
                  <p className="text-sm text-gray-500">Signer Contact</p>
                  <p className="font-medium">{viewData.signer_contact || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Shield size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Signature Hash</p>
                  <p className="font-medium break-all">
                    {viewData.signature_hash_value || "N/A"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <ClipboardCheck size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Integrity Check</p>
                  <p className={`font-medium ${
                    viewData.integrity_check ? "text-green-600" : "text-red-600"
                  }`}>
                    {viewData.integrity_check ? "Passed" : "Failed"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <AlertTriangle size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Forgery Alert</p>
                  <p className={`font-medium ${
                    viewData.forgery_detection_alert ? "text-red-600" : "text-green-600"
                  }`}>
                    {viewData.forgery_detection_alert ? "Detected" : "None"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Shield size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Validation Source</p>
                  <p className="font-medium">{viewData.validation_source || "N/A"}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <Bell size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Auto Notify Lawyer</p>
                  <p className={`font-medium ${
                    viewData.auto_notify_lawyer ? "text-green-600" : "text-gray-600"
                  }`}>
                    {viewData.auto_notify_lawyer ? "Enabled" : "Disabled"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  <FileText size={18} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Compliance Status</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                    viewData.file_compliance_status === "Compliant"
                      ? "bg-green-100 text-green-800"
                      : viewData.file_compliance_status === "Not Compliant"
                      ? "bg-red-100 text-red-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}>
                    {viewData.file_compliance_status || "Pending"}
                  </span>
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
              <h3 className="text-xl font-semibold">Edit E-Signature</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Document ID</label>
                  <input
                    type="text"
                    name="signature_documentid"
                    value={editData.signature_documentid || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Number</label>
                  <input
                    type="text"
                    name="case_id"
                    value={editData.case_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Signer Name</label>
                  <input
                    type="text"
                    name="signer_name"
                    value={editData.signer_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Signer Contact</label>
                  <input
                    type="text"
                    name="signer_contact"
                    value={editData.signer_contact || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Integrity Check</label>
                  <select
                    name="integrity_check"
                    value={editData.integrity_check}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="true">Pass</option>
                    <option value="false">Fail</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Forgery Alert</label>
                  <select
                    name="forgery_detection_alert"
                    value={editData.forgery_detection_alert}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="false">No</option>
                    <option value="true">Yes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Validation Source</label>
                  <input
                    type="text"
                    name="validation_source"
                    value={editData.validation_source || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Auto Notify Lawyer</label>
                  <select
                    name="auto_notify_lawyer"
                    value={editData.auto_notify_lawyer}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Compliance Status</label>
                  <select
                    name="file_compliance_status"
                    value={editData.file_compliance_status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Compliant">Compliant</option>
                    <option value="Not Compliant">Not Compliant</option>
                    <option value="Pending">Pending</option>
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

export default ManageLegalDocument;