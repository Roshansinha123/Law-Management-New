import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Search,
  X,
  Eye,
  Pencil,
  Trash2,
  PlusCircle,
  CheckCircle2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageClients = () => {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const filteredClients = React.useMemo(() => {
    return clients.filter((client) =>
      client.client_name?.toLowerCase().includes(search.trim().toLowerCase())
    );
  }, [search, clients]);

  const fetchClients = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-clients/`
      );
      setClients(response.data);
    } catch (err) {
      setError("Failed to fetch clients: " + err.message);
      console.error("Error fetching clients:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const toggleDropdown = (id, event) => {
    event.stopPropagation();

    if (dropdownOpen === id) {
      setDropdownOpen(null);
    } else {
      const rect = event.currentTarget.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const dropdownHeight = 200; // Increased height for more menu items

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
      setDropdownOpen(id);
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

  const handleAction = (action, clientId) => {
    const client = clients.find((c) => c.client_id === clientId);
    if (!client) return;

    switch (action) {
      case "view":
        navigate(`/view-client-details/${clientId}`);
        break;
      case "edit":
        navigate(`/edit-client-details/${clientId}`);
        break;
      case "delete":
        handleDeleteClient(clientId);
        break;
      case "addCase":
        navigate(`/case-steaper/${clientId}`);
        break;
      case "approveCase":
        handleApproveCase(clientId);
        break;
      default:
        break;
    }
    setDropdownOpen(null);
  };

  const handleDeleteClient = async (Client_id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_APP_BASE_URL}/client/delete-client/${Client_id}/`);
      setClients(clients.filter((client) => client.client_id));
      toast.success("Client deleted successfully");
      fetchClients();
    } catch (error) {
      console.error("Error deleting client:", error);
      toast.error("Failed to delete client");
    }
  };

  const handleApproveCase = async (id) => {
    // try {
    //   await axios.delete(`http://127.0.0.1:8000/client/delete-client/${id}/`);
    //   fetchClients();
    //   toast.success("Case approved successfully");
    // } catch (error) {
    //   console.error("Error approving case:", error);
    //   toast.error("Failed to approve case");
    // }
  };

  const tableHeaders = [
    "Client ID",
    "Client Name",
    "Contact No.",
    "Legal Practice",
    "Status",
    "Lawyer Assigned",
    "Action",
  ];

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-600 text-xl">Loading clients...</p>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <ToastContainer position="top-right" />
      <div className="text-xl mb-6 font-medium text-gray-600">
        Client Management ❯ <span className="text-gray-600">Manage Client</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Clients</h2>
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
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p>{error}</p>
          <button
            onClick={fetchClients}
            className="mt-2 bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
          >
            Retry
          </button>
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
            {filteredClients.length > 0 ? (
              filteredClients.map((client, index) => (
                <tr
                  key={client.client_id || index}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">
                    {client.client_id || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {client.client_name || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {client.phone_number || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {client.legal_Practice || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {client.current_status || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    {client.lawyers_name || "N/A"}
                  </td>
                  <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
                      <button
                        onClick={(e) => toggleDropdown(client.client_id, e)}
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
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {dropdownOpen && (
          <div
            ref={dropdownRef}
            className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
            style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
          >
            <ul className="text-left">
              <li>
                <button
                  onClick={() => handleAction("view", dropdownOpen)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-500 hover:text-white flex items-center gap-2"
                >
                  <Eye size={16} className="text-green-500" />
                  <span>View</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction("edit", dropdownOpen)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-yellow-500 hover:text-white flex items-center gap-2"
                >
                  <Pencil size={16} className="text-blue-500" />
                  <span>Edit</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction("delete", dropdownOpen)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-500 hover:text-white flex items-center gap-2"
                >
                  <Trash2 size={16} className="text-red-500" />
                  <span>Delete</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction("addCase", dropdownOpen)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-purple-500 hover:text-white flex items-center gap-2"
                >
                  <PlusCircle size={16} className="text-green-500" />
                  <span>Add Case</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleAction("approveCase", dropdownOpen)}
                  className="w-full text-left px-4 py-2 text-gray-700 hover:bg-green-500 hover:text-white flex items-center gap-2"
                >
                  <CheckCircle2 size={16} className="text-green-500" />
                  <span>Approve Case</span>
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageClients;