import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const ManageLegalForm = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Form ID",
    "Template Name",
    "Form Type",
    "Filled By",
    "Client Name",
    "Case Number",
    "Court Name",
    "Template Content",
    "Placeholders Used",
    "Action",
  ];

  // Fetch all forms
  useEffect(() => {
    const fetchForms = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/list-legal-form/`
        );
        setForms(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching forms:", error);
        setLoading(false);
      }
    };

    fetchForms();
  }, []);

  // Filter forms based on search term
  const filteredForms = forms.filter((form) => {
    const searchTerm = search.toLowerCase();
    return (
      (form.client_name && form.client_name.toLowerCase().includes(searchTerm)) ||
      (form.filled_by && form.filled_by.toLowerCase().includes(searchTerm)) ||
      (form.case_number && form.case_number.toLowerCase().includes(searchTerm)) ||
      (form.form_id && form.form_id.toLowerCase().includes(searchTerm))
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

  const handleView = (form) => {
    setViewData(form);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (form) => {
    setEditData(form);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (formId) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/delete-legal-form/${formId}/`
      );
      setForms(forms.filter(form => form.form_id !== formId));
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting form:", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/compliance-regulatory/update-legal-form/${editData.form_id}/`,
        editData
      );
      setForms(forms.map(form => 
        form.form_id === editData.form_id ? editData : form
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating form:", error);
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
        <span className="text-gray-600"> / Manage Legal Forms</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Legal Forms</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search forms..."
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
              ) : filteredForms.length > 0 ? (
                filteredForms.map((form, index) => (
                  <tr
                    key={form.form_id}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    <td className="py-2 px-2 sm:px-3">{form.form_id}</td>
                    <td className="py-2 px-2 sm:px-3">{form.template_name}</td>
                    <td className="py-2 px-2 sm:px-3">{form.form_type}</td>
                    <td className="py-2 px-2 sm:px-3">{form.filled_by}</td>
                    <td className="py-2 px-2 sm:px-3">{form.client_name}</td>
                    <td className="py-2 px-2 sm:px-3">{form.case_number}</td>
                    <td className="py-2 px-2 sm:px-3">{form.court_name}</td>
                    <td className="py-2 px-2 sm:px-3 max-w-xs truncate">{form.template_content}</td>
                    <td className="py-2 px-2 sm:px-3 max-w-xs truncate">{form.placeholders_used}</td>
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
                    No forms found.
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
                onClick={() => handleView(filteredForms[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredForms[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredForms[dropdownOpen].form_id)}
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
              <h3 className="text-xl font-semibold">Form Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Form ID</p>
                <p className="font-medium">{viewData.form_id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Template Name</p>
                <p className="font-medium">{viewData.template_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Form Type</p>
                <p className="font-medium">{viewData.form_type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Filled By</p>
                <p className="font-medium">{viewData.filled_by}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Client Name</p>
                <p className="font-medium">{viewData.client_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Number</p>
                <p className="font-medium">{viewData.case_number}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.court_name}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Template Content</p>
                <p className="font-medium whitespace-pre-line">{viewData.template_content}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Placeholders Used</p>
                <p className="font-medium whitespace-pre-line">{viewData.placeholders_used}</p>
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
              <h3 className="text-xl font-semibold">Edit Form</h3>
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
                  <label className="block text-sm text-gray-500 mb-1">Form ID</label>
                  <input
                    type="text"
                    name="form_id"
                    value={editData.form_id}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    readOnly
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Template Name</label>
                  <select
                    name="template_name"
                    value={editData.template_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Petition">Petition</option>
                    <option value="Affidavit">Affidavit</option>
                    <option value="Application">Application</option>
                    <option value="Notice">Notice</option>
                    <option value="Memorandum">Memorandum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Form Type</label>
                  <select
                    name="form_type"
                    value={editData.form_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Select">Select</option>
                    <option value="Original">Original</option>
                    <option value="Copy">Copy</option>
                    <option value="Draft">Draft</option>
                    <option value="Final">Final</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Filled By</label>
                  <input
                    type="text"
                    name="filled_by"
                    value={editData.filled_by}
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
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Template Content</label>
                  <textarea
                    name="template_content"
                    value={editData.template_content}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="4"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Placeholders Used</label>
                  <textarea
                    name="placeholders_used"
                    value={editData.placeholders_used}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="2"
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

export default ManageLegalForm;