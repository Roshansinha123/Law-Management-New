import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
  Ticket,
  Paperclip,
  User,
  Clock,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageClientEnquiry = () => {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [editData, setEditData] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Ticket ID",
    "Client ID",
    "Client Name",
    "Case ID",
    "Subject",
    "Category",
    "Assigned To",
    "Status",
    "Created At",
    "Attachment",
    "Actions",
  ];

  const filteredTickets = React.useMemo(() => {
    return tickets.filter(
      (ticket) =>
        ticket.client_name
          ?.toLowerCase()
          .includes(search.trim().toLowerCase()) ||
        ticket.ticket_id?.toLowerCase().includes(search.trim().toLowerCase()) ||
        ticket.case_id?.toLowerCase().includes(search.trim().toLowerCase()) ||
        ticket.subject?.toLowerCase().includes(search.trim().toLowerCase()) ||
        ticket.category?.toLowerCase().includes(search.trim().toLowerCase()) ||
        ticket.status?.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [search, tickets]);

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client-communication-crm/list-client-tickets/`
      );
      setTickets(response.data);
    } catch (err) {
      setError("Failed to fetch tickets: " + err.message);
      console.error("Error fetching tickets:", err);
      toast.error("Failed to fetch tickets");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const toggleDropdown = (index, event) => {
    event.stopPropagation();

    if (dropdownOpen === index) {
      setDropdownOpen(null);
    } else {
      const rect = event.currentTarget.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const dropdownHeight = 150;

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

      setDropdownPosition({
        top: topPosition,
        left: leftPosition,
      });
      setDropdownOpen(index);
    }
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

  const handleView = (ticket) => {
    setViewData(ticket);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (ticket) => {
    setEditData({ ...ticket });
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (ticketId) => {
    if (!window.confirm("Are you sure you want to delete this ticket?")) return;

    try {
      // Replace with actual delete endpoint when available
      // await axios.delete(`http://127.0.0.1:8000/client-communication-crm/client-tickets/${ticketId}/`);
      setTickets(tickets.filter((ticket) => ticket.ticket_id !== ticketId));
      toast.success("Ticket deleted successfully");
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting ticket:", error);
      toast.error("Failed to delete ticket");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      // Replace with actual update endpoint when available
      // await axios.put(`http://127.0.0.1:8000/client-communication-crm/client-tickets/${editData.ticket_id}/`, editData);

      // Update local state for demo
      setTickets(
        tickets.map((ticket) =>
          ticket.ticket_id === editData.ticket_id ? editData : ticket
        )
      );

      setShowEditModal(false);
      toast.success("Ticket updated successfully");
    } catch (error) {
      console.error("Error updating ticket:", error);
      toast.error("Failed to update ticket");
    }
  };

  const truncateText = (text, maxLength = 30) => {
    if (!text) return "N/A";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      Open: "bg-green-100 text-green-800",
      "In Progress": "bg-blue-100 text-blue-800",
      Closed: "bg-gray-100 text-gray-800",
      Pending: "bg-yellow-100 text-yellow-800",
      Resolved: "bg-purple-100 text-purple-800",
    };

    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          statusColors[status] || "bg-gray-100 text-gray-800"
        }`}
      >
        {status}
      </span>
    );
  };

  return (
    <>
      <div className="p-6 bg-gray-100 min-h-screen">
        <ToastContainer position="top-right" />

        <div className="text-md mb-6 font-medium text-gray-600">
          Client Communication And CRM{" "}
          <span className="text-gray-600"> / Client Enquiry Management</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-gray-600">
            Manage Client Enquiry
          </h2>
          <div className="relative w-full md:w-1/3 max-w-md">
            <input
              type="text"
              placeholder="Search tickets..."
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
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            <p>{error}</p>
            <button
              onClick={fetchTickets}
              className="mt-2 bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
            >
              Retry
            </button>
          </div>
        )}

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
                    <td
                      colSpan={tableHeaders.length}
                      className="text-center py-8"
                    >
                      <div className="flex justify-center">
                        <Loader2 className="animate-spin h-8 w-8 text-blue-500" />
                      </div>
                    </td>
                  </tr>
                ) : filteredTickets.length > 0 ? (
                  filteredTickets.map((ticket, index) => (
                    <tr
                      key={ticket.ticket_id}
                      className="border-b hover:bg-gray-100 text-gray-700"
                    >
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1">
                          <Ticket size={14} className="text-blue-500" />
                          {ticket.ticket_id}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">{ticket.client_id}</td>
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1">
                          <User size={14} className="text-gray-500" />
                          {ticket.client_name}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">{ticket.case_id}</td>
                      <td className="py-2 px-2 sm:px-3 max-w-xs">
                        <div className="truncate" title={ticket.subject}>
                          {truncateText(ticket.subject)}
                        </div>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        <span className="bg-blue-50 text-blue-800 px-2 py-1 rounded text-xs">
                          {ticket.category}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        {ticket.assigned_to}
                      </td>
                      <td className="py-2 px-2 sm:px-3 whitespace-nowrap">
                        {getStatusBadge(ticket.status)}
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1 text-sm">
                          <Clock size={12} className="text-gray-400" />
                          {ticket.created_at}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        {ticket.attachment_url ? (
                          <a
                            href={ticket.attachment_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-800"
                          >
                            <Paperclip size={14} />
                            <span className="text-xs">View</span>
                          </a>
                        ) : (
                          <span className="text-gray-400">No attachment</span>
                        )}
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
                      No tickets found.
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
                  onClick={() => handleView(filteredTickets[dropdownOpen])}
                >
                  <Eye size={16} className="text-green-500" />
                  <span>View</span>
                </li>
                <li
                  className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                  onClick={() => handleEdit(filteredTickets[dropdownOpen])}
                >
                  <Pencil size={16} className="text-blue-500" />
                  <span>Edit</span>
                </li>
                <li
                  className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                  onClick={() =>
                    handleDelete(filteredTickets[dropdownOpen].ticket_id)
                  }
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
                <h3 className="text-xl font-semibold">Ticket Details</h3>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Ticket ID</p>
                  <p className="font-medium">{viewData.ticket_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Client ID</p>
                  <p className="font-medium">{viewData.client_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Client Name</p>
                  <p className="font-medium">{viewData.client_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case ID</p>
                  <p className="font-medium">{viewData.case_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-medium">{viewData.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Assigned To</p>
                  <p className="font-medium">{viewData.assigned_to}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status</p>
                  <div className="mt-1">{getStatusBadge(viewData.status)}</div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Created At</p>
                  <p className="font-medium">{viewData.created_at}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Subject</p>
                  <p className="font-medium">{viewData.subject}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Description</p>
                  <p className="font-medium whitespace-pre-line">
                    {viewData.description}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Attachment</p>
                  {viewData.attachment_url ? (
                    <a
                      href={viewData.attachment_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      View Attachment
                    </a>
                  ) : (
                    <p className="font-medium text-gray-400">No attachment</p>
                  )}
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
                <h3 className="text-xl font-semibold">Edit Ticket</h3>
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
                    <label className="block text-sm text-gray-500 mb-1">
                      Ticket ID
                    </label>
                    <input
                      type="text"
                      name="ticket_id"
                      value={editData.ticket_id}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md bg-gray-100"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Client ID
                    </label>
                    <input
                      type="text"
                      name="client_id"
                      value={editData.client_id}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Client Name
                    </label>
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
                    <label className="block text-sm text-gray-500 mb-1">
                      Case ID
                    </label>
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
                    <label className="block text-sm text-gray-500 mb-1">
                      Category
                    </label>
                    <select
                      name="category"
                      value={editData.category}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    >
                      <option value="Legal Inquiry">Legal Inquiry</option>
                      <option value="Case Update">Case Update</option>
                      <option value="Document Request">Document Request</option>
                      <option value="Billing">Billing</option>
                      <option value="General">General</option>
                      <option value="Complaint">Complaint</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Assigned To
                    </label>
                    <input
                      type="text"
                      name="assigned_to"
                      value={editData.assigned_to}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      value={editData.status}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Pending">Pending</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Attachment URL
                    </label>
                    <input
                      type="url"
                      name="attachment_url"
                      value={editData.attachment_url}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-500 mb-1">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={editData.subject}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-500 mb-1">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={editData.description}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      rows="4"
                      required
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
    </>
  );
};

export default ManageClientEnquiry;
