import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
  Star,
  User,
  Clock,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ManageClientFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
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
    "Feedback ID",
    "Client ID",
    "Client Name",
    "Lawyer ID",
    "Lawyer Name",
    "Case ID",
    "Rating",
    "Review Text",
    "Submitted On",
    "Actions",
  ];

  const filteredFeedbacks = React.useMemo(() => {
    return feedbacks.filter(
      (feedback) =>
        feedback.client_name
          ?.toLowerCase()
          .includes(search.trim().toLowerCase()) ||
        feedback.feedback_id
          ?.toLowerCase()
          .includes(search.trim().toLowerCase()) ||
        feedback.case_id?.toLowerCase().includes(search.trim().toLowerCase()) ||
        feedback.lawyer_name
          ?.toLowerCase()
          .includes(search.trim().toLowerCase()) ||
        feedback.review_text
          ?.toLowerCase()
          .includes(search.trim().toLowerCase())
    );
  }, [search, feedbacks]);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        "http://127.0.0.1:8000/client-communication-crm/list-client-feedbacks/"
      );
      setFeedbacks(response.data);
    } catch (err) {
      setError("Failed to fetch feedbacks: " + err.message);
      console.error("Error fetching feedbacks:", err);
      toast.error("Failed to fetch feedbacks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeedbacks();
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

  const handleView = (feedback) => {
    setViewData(feedback);
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = (feedback) => {
    setEditData({ ...feedback });
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (feedbackId) => {
    if (!window.confirm("Are you sure you want to delete this feedback?"))
      return;

    try {
      // Replace with actual delete endpoint when available
      // await axios.delete(`http://127.0.0.1:8000/client-communication-crm/client-feedbacks/${feedbackId}/`);
      setFeedbacks(
        feedbacks.filter((feedback) => feedback.feedback_id !== feedbackId)
      );
      toast.success("Feedback deleted successfully");
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error deleting feedback:", error);
      toast.error("Failed to delete feedback");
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
      // await axios.put(`http://127.0.0.1:8000/client-communication-crm/client-feedbacks/${editData.feedback_id}/`, editData);

      // Update local state for demo
      setFeedbacks(
        feedbacks.map((feedback) =>
          feedback.feedback_id === editData.feedback_id ? editData : feedback
        )
      );

      setShowEditModal(false);
      toast.success("Feedback updated successfully");
    } catch (error) {
      console.error("Error updating feedback:", error);
      toast.error("Failed to update feedback");
    }
  };

  const truncateText = (text, maxLength = 30) => {
    if (!text) return "N/A";
    return text.length > maxLength
      ? text.substring(0, maxLength) + "..."
      : text;
  };

  const renderRatingStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          className={
            i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
          }
        />
      );
    }
    return <div className="flex">{stars}</div>;
  };

  return (
    <>
      <div className="p-6 bg-gray-100 min-h-screen">
        <ToastContainer position="top-right" />

        <div className="text-md mb-6 font-medium text-gray-600">
          Client Communication And CRM{" "}
          <span className="text-gray-600"> / Client Feedback Management</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
          <h2 className="text-xl font-semibold text-gray-600">
            Manage Client Feedback
          </h2>
          <div className="relative w-full md:w-1/3 max-w-md">
            <input
              type="text"
              placeholder="Search feedbacks..."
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
              onClick={fetchFeedbacks}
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
                ) : filteredFeedbacks.length > 0 ? (
                  filteredFeedbacks.map((feedback, index) => (
                    <tr
                      key={feedback.feedback_id}
                      className="border-b hover:bg-gray-100 text-gray-700"
                    >
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1">
                          {feedback.feedback_id}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        {feedback.client_id}
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1">
                          <User size={14} className="text-gray-500" />
                          {feedback.client_name}
                        </span>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        {feedback.lawyer_id}
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        {feedback.lawyer_name}
                      </td>
                      <td className="py-2 px-2 sm:px-3">{feedback.case_id}</td>
                      <td className="py-2 px-2 sm:px-3">
                        {renderRatingStars(parseInt(feedback.rating))}
                      </td>
                      <td className="py-2 px-2 sm:px-3 max-w-xs">
                        <div className="truncate" title={feedback.review_text}>
                          {truncateText(feedback.review_text)}
                        </div>
                      </td>
                      <td className="py-2 px-2 sm:px-3">
                        <span className="flex items-center gap-1 text-sm">
                          <Clock size={12} className="text-gray-400" />
                          {feedback.submitted_on}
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
                      No feedbacks found.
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
                  onClick={() => handleView(filteredFeedbacks[dropdownOpen])}
                >
                  <Eye size={16} className="text-green-500" />
                  <span>View</span>
                </li>
                <li
                  className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                  onClick={() => handleEdit(filteredFeedbacks[dropdownOpen])}
                >
                  <Pencil size={16} className="text-blue-500" />
                  <span>Edit</span>
                </li>
                <li
                  className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                  onClick={() =>
                    handleDelete(filteredFeedbacks[dropdownOpen].feedback_id)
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
                <h3 className="text-xl font-semibold">Feedback Details</h3>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Feedback ID</p>
                  <p className="font-medium">{viewData.feedback_id}</p>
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
                  <p className="text-sm text-gray-500">Lawyer ID</p>
                  <p className="font-medium">{viewData.lawyer_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lawyer Name</p>
                  <p className="font-medium">{viewData.lawyer_name}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case ID</p>
                  <p className="font-medium">{viewData.case_id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rating</p>
                  <div className="mt-1">
                    {renderRatingStars(parseInt(viewData.rating))}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Submitted On</p>
                  <p className="font-medium">{viewData.submitted_on}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Review Text</p>
                  <p className="font-medium whitespace-pre-line">
                    {viewData.review_text}
                  </p>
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
                <h3 className="text-xl font-semibold">Edit Feedback</h3>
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
                      Feedback ID
                    </label>
                    <input
                      type="text"
                      name="feedback_id"
                      value={editData.feedback_id}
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
                      Lawyer ID
                    </label>
                    <input
                      type="text"
                      name="lawyer_id"
                      value={editData.lawyer_id}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Lawyer Name
                    </label>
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
                      Rating
                    </label>
                    <select
                      name="rating"
                      value={editData.rating}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    >
                      <option value="1">1 Star</option>
                      <option value="2">2 Stars</option>
                      <option value="3">3 Stars</option>
                      <option value="4">4 Stars</option>
                      <option value="5">5 Stars</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-500 mb-1">
                      Submitted On
                    </label>
                    <input
                      type="text"
                      name="submitted_on"
                      value={editData.submitted_on}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded-md"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm text-gray-500 mb-1">
                      Review Text
                    </label>
                    <textarea
                      name="review_text"
                      value={editData.review_text}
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

export default ManageClientFeedback;
