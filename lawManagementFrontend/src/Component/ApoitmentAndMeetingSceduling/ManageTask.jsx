import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const ManageTask = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Assigned To",
    "Task Title",
    "Description",
    "Type",
    "Priority",
    "Status",
    "Start Date",
    "Due Date",
    "Completion Date",
    "Notes",
    "Recurring",
    "Review Status",
    "Actions"
  ];

  // Fetch all tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-tasks/`
        );
        setTasks(response.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching tasks:", error);
        setError("Failed to fetch tasks. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Filter tasks based on search term
  const filteredTasks = tasks.filter((task) => {
    if (!task) return false;
    const searchTerm = search.toLowerCase();
    return (
      (task.assigned_to?.toLowerCase().includes(searchTerm)) ||
      (task.task_title?.toLowerCase().includes(searchTerm)) ||
      (task.task_description?.toLowerCase().includes(searchTerm)) ||
      (task.task_type?.toLowerCase().includes(searchTerm))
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

  const handleView = async (task) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/get-by-tasks/${task.task_id}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
      setError(null);
    } catch (error) {
      console.error("Error fetching task details:", error);
      setError("Failed to fetch task details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditData(task);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (taskId) => {
    try {
      setLoading(true);
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/client/delete-tasks/${taskId}/`
      );
      setTasks(tasks.filter(task => task.task_id !== taskId));
      setDropdownOpen(null);
      setError(null);
    } catch (error) {
      console.error("Error deleting task:", error);
      setError("Failed to delete task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // const handleUpdate = async (e) => {
  //   e.preventDefault();
  //   try {
  //     setLoading(true);
  //     const response = await axios.put(
  //       `http://127.0.0.1:8000/client/update-tasks/${editData.task_id}/`,
  //       editData
  //     );
  //     setTasks(tasks.map(task => 
  //       task.task_id === editData.task_id ? response.data.data : task
  //     ));
  //     setShowEditModal(false);
  //     setError(null);
  //   } catch (error) {
  //     console.error("Error updating task:", error);
  //     setError("Failed to update task. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

const handleUpdate = async (e) => {
  e.preventDefault();

  try {
    setLoading(true); // Start loading
    setError(null);   // Clear previous errors

    // Send PUT request to update task
    const response = await axios.put(
      `${import.meta.env.VITE_APP_BASE_URL}/client/update-tasks/${editData.id}/`,
      editData
    );

    // Update the tasks list with the new updated task
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === editData.id ? response.data.data : task
      )
    );

    // Close the edit modal and reset state
    setShowEditModal(false);
  } catch (error) {
    console.error("Error updating task:", error);
    setError("Failed to update task. Please try again.");
  } finally {
    setLoading(false); // Stop loading regardless of success/failure
  }
};


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({
      ...editData,
      [name]: value,
    });
  };

  // Format date for display
  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return "-";
    return dateTimeString;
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
        Task Management{" "}
        <span className="text-gray-600"> / Manage Tasks</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Tasks</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search tasks..."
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
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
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
                    <Loader2 className="animate-spin h-5 w-5 text-blue-500" />
                    <span>Loading...</span>
                  </div>
                </td>
              </tr>
            ) : filteredTasks.length > 0 ? (
              filteredTasks.map((task, index) => (
                <tr
                  key={task.task_id || index}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">{task.assigned_to || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{task.task_title || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{task.task_description || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{task.task_type || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      task.task_priority === "High" 
                        ? "bg-red-100 text-red-800" 
                        : task.task_priority === "Medium" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-green-100 text-green-800"
                    }`}>
                      {task.task_priority || "Unknown"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      task.task_status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : task.task_status === "Pending" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-blue-100 text-blue-800"
                    }`}>
                      {task.task_status || "Unknown"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">{formatDateTime(task.task_start_datetime) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{formatDateTime(task.task_due_datetime) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{formatDateTime(task.task_completion_datetime) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{task.task_notes || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{task.recurring_task || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      task.review_status === "Approved" 
                        ? "bg-green-100 text-green-800" 
                        : task.review_status === "Pending" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-gray-100 text-gray-800"
                    }`}>
                      {task.review_status || "Unknown"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
                      <button
                        onClick={(e) => toggleDropdown(task.task_id, e)}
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
                  {search ? "No matching tasks found." : "No tasks available."}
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
                onClick={() => handleView(tasks.find(t => t.task_id === dropdownOpen))}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(tasks.find(t => t.task_id === dropdownOpen))}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this task?")) {
                    handleDelete(dropdownOpen);
                  }
                }}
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
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Task Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Assigned To</p>
                <p className="font-medium">{viewData.assigned_to || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Task Title</p>
                <p className="font-medium">{viewData.task_title || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Task Description</p>
                <p className="font-medium">{viewData.task_description || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Task Type</p>
                <p className="font-medium">{viewData.task_type || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Task Priority</p>
                <p className="font-medium">{viewData.task_priority || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Task Status</p>
                <p className="font-medium">{viewData.task_status || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Start Date/Time</p>
                <p className="font-medium">{formatDateTime(viewData.task_start_datetime) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Due Date/Time</p>
                <p className="font-medium">{formatDateTime(viewData.task_due_datetime) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Completion Date/Time</p>
                <p className="font-medium">{formatDateTime(viewData.task_completion_datetime) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Reminder</p>
                <p className="font-medium">{formatDateTime(viewData.task_reminder) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Recurring Task</p>
                <p className="font-medium">{viewData.recurring_task || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Review Status</p>
                <p className="font-medium">{viewData.review_status || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Overdue Alert</p>
                <p className="font-medium">{viewData.overdue_alert ? "Yes" : "No"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Completed By</p>
                <p className="font-medium">{viewData.completed_by || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Notes</p>
                <p className="font-medium">{viewData.task_notes || "No notes"}</p>
              </div>
              {viewData.task_attachments && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Attachments</p>
                  <a 
                    href={viewData.task_attachments} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    View Attachment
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
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Task</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                {error}
              </div>
            )}
            <form onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Assigned To</label>
                  <input
                    type="text"
                    name="assigned_to"
                    value={editData.assigned_to || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Task Title</label>
                  <input
                    type="text"
                    name="task_title"
                    value={editData.task_title || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Task Description</label>
                  <textarea
                    name="task_description"
                    value={editData.task_description || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Task Type</label>
                  <input
                    type="text"
                    name="task_type"
                    value={editData.task_type || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Task Priority</label>
                  <select
                    name="task_priority"
                    value={editData.task_priority || "Medium"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Task Status</label>
                  <select
                    name="task_status"
                    value={editData.task_status || "Pending"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Start Date/Time</label>
                  <input
                    type="text"
                    name="task_start_datetime"
                    value={editData.task_start_datetime || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="DD-MM-YYYY HH:MM AM/PM"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Due Date/Time</label>
                  <input
                    type="text"
                    name="task_due_datetime"
                    value={editData.task_due_datetime || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="DD-MM-YYYY HH:MM AM/PM"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Completion Date/Time</label>
                  <input
                    type="text"
                    name="task_completion_datetime"
                    value={editData.task_completion_datetime || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="DD-MM-YYYY HH:MM AM/PM"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Recurring Task</label>
                  <select
                    name="recurring_task"
                    value={editData.recurring_task || "None"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="None">None</option>
                    <option value="Daily">Daily</option>
                    <option value="Weekly">Weekly</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Yearly">Yearly</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Review Status</label>
                  <select
                    name="review_status"
                    value={editData.review_status || "Pending"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Task Notes</label>
                  <textarea
                    name="task_notes"
                    value={editData.task_notes || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                    placeholder="Enter any notes"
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
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
                  disabled={loading}
                >
                  {loading && <Loader2 className="animate-spin h-4 w-4" />}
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

export default ManageTask;