import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";

const ManagePortal = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "ID",
    "Company/Firm Name",
    "Email",
    "Mobile",
    "GSTIN",
    "City",
    "Status",
    "Action",
  ];

  // Fetch all clients
  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-lawyer-business-form/`
        );
        
        console.log("API Response:", response.data); // Debug log
        
        // Transform API data to match our frontend structure
        const transformedClients = response.data.map(client => ({
          id: client.id || '',
          company_firm_name: client.company_firm_name || 'Unknown',
          email: client.email || 'No email',
          mobile: client.mobile || 'Not provided',
          gstin: client.gstin || 'Not provided',
          city: client.city || 'Unknown',
          status: client.registration_type || 'Unknown',
          // Include all original fields for view modal
          ...client
        }));
        
        setClients(transformedClients);
      } catch (err) {
        console.error("Error fetching clients:", err);
        setError("Failed to load client data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  const safeString = (value) => {
    return value ? value.toString().toLowerCase() : '';
  };

  const filteredClients = clients.filter((client) => {
    const searchTerm = search.toLowerCase();
    return (
      safeString(client.company_firm_name).includes(searchTerm) ||
      safeString(client.email).includes(searchTerm) ||
      safeString(client.gstin).includes(searchTerm) ||
      safeString(client.mobile).includes(searchTerm)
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

  const handleView = (client) => {
    setViewData(client);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (client) => {
    setEditData({...client});
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (clientId) => {
    if (window.confirm("Are you sure you want to delete this client?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/client/delete-lawyer-business-form/${clientId}/`
        );
        setClients(clients.filter(client => client.id !== clientId));
        setDropdownOpen(null);
      } catch (error) {
        console.error("Error deleting client:", error);
        alert("Failed to delete client. Please try again.");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-lawyer-business-form/${editData.id}/`,
        editData
      );
      
      setClients(clients.map(client => 
        client.id === editData.id ? response.data : client
      ));
      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating client:", error);
      alert("Failed to update client. Please try again.");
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
        Client Management <span className="text-gray-600"> / Manage Portal</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Portal</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search clients..."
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

      {error && (
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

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
                  <div className="flex justify-center items-center gap-2">
                    <Loader2 className="animate-spin h-6 w-6 text-blue-500" />
                    <span>Loading clients...</span>
                  </div>
                </td>
              </tr>
            ) : filteredClients.length > 0 ? (
              filteredClients.map((client, index) => (
                <tr
                  key={client.id}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-3 px-4">{client.id}</td>
                  <td className="py-3 px-4">{client.company_firm_name}</td>
                  <td className="py-3 px-4">{client.email}</td>
                  <td className="py-3 px-4">{client.mobile}</td>
                  <td className="py-3 px-4">{client.gstin}</td>
                  <td className="py-3 px-4">{client.city}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        client.status === "Regular"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {client.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex justify-start">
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
                  {clients.length === 0
                    ? "No clients found. Please add some clients."
                    : "No clients match your search criteria."}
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
                onClick={() => handleView(filteredClients[dropdownOpen])}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredClients[dropdownOpen])}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredClients[dropdownOpen].id)}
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
              <h3 className="text-xl font-semibold">Client Details</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Company/Firm Name</p>
                    <p className="font-medium">{viewData.company_firm_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Lawyer Name</p>
                    <p className="font-medium">{viewData.lawyer_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="font-medium">{viewData.email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Mobile</p>
                    <p className="font-medium">{viewData.mobile || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Address Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Address Line 1</p>
                    <p className="font-medium">{viewData.address_line1 || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Address Line 2</p>
                    <p className="font-medium">{viewData.address_line2 || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">City</p>
                    <p className="font-medium">{viewData.city || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">State</p>
                    <p className="font-medium">{viewData.state || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Pincode</p>
                    <p className="font-medium">{viewData.pincode || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Country</p>
                    <p className="font-medium">{viewData.country || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">GST Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">GSTIN</p>
                    <p className="font-medium">{viewData.gstin || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">GST State</p>
                    <p className="font-medium">{viewData.gst_state || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Registration Type</p>
                    <p className="font-medium">{viewData.registration_type || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Periodicity of GSTR-1</p>
                    <p className="font-medium">{viewData.periodicity_of_gstr_1 || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Bank Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Bank Name</p>
                    <p className="font-medium">{viewData.bank_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Account Number</p>
                    <p className="font-medium">{viewData.account_number || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">IFSC Code</p>
                    <p className="font-medium">{viewData.ifsc_code || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">UPI ID</p>
                    <p className="font-medium">{viewData.upi_id || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Other Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Telephone</p>
                    <p className="font-medium">{viewData.telephone || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Fax</p>
                    <p className="font-medium">{viewData.fax || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Website</p>
                    <p className="font-medium">
                      {viewData.website ? (
                        <a href={viewData.website} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
                          {viewData.website}
                        </a>
                      ) : '-'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Application Form</p>
                    <p className="font-medium">{viewData.application_form || '-'}</p>
                  </div>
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Client</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="space-y-6">
                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">Basic Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Company/Firm Name</label>
                      <input
                        type="text"
                        name="company_firm_name"
                        value={editData.company_firm_name || ''}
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
                        value={editData.lawyer_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={editData.email || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Mobile</label>
                      <input
                        type="text"
                        name="mobile"
                        value={editData.mobile || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">Address Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Address Line 1</label>
                      <input
                        type="text"
                        name="address_line1"
                        value={editData.address_line1 || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Address Line 2</label>
                      <input
                        type="text"
                        name="address_line2"
                        value={editData.address_line2 || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        value={editData.city || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">State</label>
                      <input
                        type="text"
                        name="state"
                        value={editData.state || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Pincode</label>
                      <input
                        type="text"
                        name="pincode"
                        value={editData.pincode || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={editData.country || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">GST Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">GSTIN</label>
                      <input
                        type="text"
                        name="gstin"
                        value={editData.gstin || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">GST State</label>
                      <input
                        type="text"
                        name="gst_state"
                        value={editData.gst_state || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Registration Type</label>
                      <select
                        name="registration_type"
                        value={editData.registration_type || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="Regular">Regular</option>
                        <option value="Composition">Composition</option>
                        <option value="Unregistered">Unregistered</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Periodicity of GSTR-1</label>
                      <select
                        name="periodicity_of_gstr_1"
                        value={editData.periodicity_of_gstr_1 || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="Monthly">Monthly</option>
                        <option value="Quarterly">Quarterly</option>
                      </select>
                    </div>
                  </div>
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

export default ManagePortal;