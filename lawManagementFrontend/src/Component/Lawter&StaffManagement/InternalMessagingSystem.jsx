import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const InternalMessagingSystem = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Internal Messaging System");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [profilePreview, setProfilePreview] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    // User Details
    user_id: "",
    user_name: "",
    user_role: "",
    profile_photo: "",
    active_status: true,
    can_chat: true,
    can_assign_task: false,
    can_view_notifications: true,

    // Messaging
    message_id: "",
    sender_id: "",
    receiver_id: "",
    message_type: "",
    message_timestamp: "",
    read_status: false,
    message_attachments: null,

    // Notifications
    notification_id: "",
    notification_receiver: "",
    notification_type: "",
    notification_title: "",
    notification_description: "",
    link_action: "",
    notification_timestamp: "",

    // Notification Task Details
    notif_task_id: "",
    notif_assigned_by: "",
    notif_assigned_to: "",
    notif_task_title: "",
    linked_chat_message_id: "",
    notif_deadline: "",
    notif_task_status: "",
    notif_notes: "",
  });

  const tabs = [
    "Role-Based Access",
    "Task Assignment",
    "Internal Messaging System"
  ];

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('internalMessagingData');
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      setFormData(parsedData);
      
      if (parsedData.profile_photo) {
        setProfilePreview(parsedData.profile_photo);
      }
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === "file") {
      if (name === "profile_photo" && files && files[0]) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setProfilePreview(reader.result);
        };
        reader.readAsDataURL(files[0]);
      }
      
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else if (type === "checkbox" || type === "radio") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError(null);

      const formattedData = new FormData();
      
      for (const key in formData) {
        if (key === 'profile_photo' || key === 'message_attachments') {
          if (formData[key]) {
            formattedData.append(key, formData[key]);
          }
        } else {
          formattedData.append(key, formData[key]);
        }
      }

      const dataToStore = {
        ...formData,
        profile_photo: profilePreview || null
      };
      localStorage.setItem('internalMessagingData', JSON.stringify(dataToStore));
      
      const response = await fetch(`${import.meta.env.VITE_APP_BASE_URL}/client/staff-management-create/`, {
        method: "POST",
        body: formattedData,
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      const result = await response.json();
      console.log("API response:", result);
      
      alert("Message data saved successfully!");
      setLoading(false);
      
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.message || "Failed to save message data");
      setLoading(false);
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "Role-Based Access":
        navigate("/lawyer-staff-management");
        break;
      case "Task Assignment":
        navigate("/task-assignment-tracking");
        break;
      case "Internal Messaging System":
        navigate("/internal-messaging-system");
        break;
      default:
        break;
    }
  };

  return (
    <div className="p-4 md:p-8 mx-auto bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-1">
        <h1 className="text-gray-700 font-semibold text-xl mb-10">
          <button 
            onClick={() => navigate(-1)}
            className="text-xl font-bold hover:text-[#2B4B65] mr-2"
          >
          </button>
          <span>
            Lawyer And Staff Management &nbsp;❯&nbsp; 
            <span className="text-[#2B4B65]">{activeTab}</span>
          </span>
        </h1>
      </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-10">
        {tabs.map((label) => (
          <button
            key={label}
            type="button"
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
              activeTab === label
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
            onClick={() => handleTabClick(label)}
          >
            {label}
          </button>
        ))}
      </div>
      
      {/* Form Content */}
      {activeTab === "Internal Messaging System" && (
        <form onSubmit={handleSubmit} className="bg-gray-100">
          <div className="space-y-8">
            {/* User Details Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <h3 className="text-lg font-medium text-gray-700 ">User Details</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* User ID */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">User ID</label>
                    <input
                      type="text"
                      name="user_id"
                      value={formData.user_id}
                      onChange={handleInputChange}
                      placeholder="Enter User ID"
                      className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                      required
                    />
                  </div>

                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">Name</label>
                    <input
                      type="text"
                      name="user_name"
                      value={formData.user_name}
                      onChange={handleInputChange}
                      placeholder="Enter Name"
                      className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                      required
                    />
                  </div>

                  {/* Role */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">Role</label>
                    <select
                      name="user_role"
                      value={formData.user_role}
                      onChange={handleInputChange}
                      className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                      required
                    >
                      <option value="">Select Role</option>
                      <option value="Lawyer">Lawyer</option>
                      <option value="Paralegal">Paralegal</option>
                      <option value="Admin">Admin</option>
                      <option value="Staff">Staff</option>
                    </select>
                  </div>

                  {/* Permissions */}
                  <div className="flex flex-col">
                    <label className="text-sm font-medium text-gray-700 mb-1">Permissions</label>
                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="can_chat"
                          checked={formData.can_chat}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <label className="text-sm">Chat</label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="can_assign_task"
                          checked={formData.can_assign_task}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <label className="text-sm">Assign Task</label>
                      </div>
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="can_view_notifications"
                          checked={formData.can_view_notifications}
                          onChange={handleInputChange}
                          className="mr-2"
                        />
                        <label className="text-sm">View Notifications</label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Photo */}
              <div className="flex flex-col items-center">
                <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-gray-300 mb-4">
                  {profilePreview ? (
                    <img 
                      src={profilePreview} 
                      alt="Profile Preview" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                      <span className="text-gray-500">No Image</span>
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  name="profile_photo"
                  onChange={handleInputChange}
                  accept="image/*"
                  className="hidden"
                  id="profile-upload"
                />
                <label
                  htmlFor="profile-upload"
                  className="bg-[#2B4B65] text-white px-4 py-2 rounded text-sm cursor-pointer hover:bg-[#1d3648] mb-2"
                >
                  Upload Photo
                </label>
                <div className="text-sm mb-2">
                  Status:{" "}
                  <span className={formData.active_status ? "text-green-600" : "text-red-600"}>
                    {formData.active_status ? "● Online" : "● Offline"}
                  </span>
                </div>
                <label className="flex items-center text-sm">
                  <input
                    type="checkbox"
                    name="active_status"
                    checked={formData.active_status}
                    onChange={handleInputChange}
                    className="mr-2"
                  />
                  Active Status
                </label>
              </div>
            </div>

            {/* Messaging Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">Messaging Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Message ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Message ID</label>
                  <input
                    type="text"
                    name="message_id"
                    value={formData.message_id}
                    onChange={handleInputChange}
                    placeholder="Enter Message ID"
                    className="border  border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Message Type */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Message Type</label>
                  <input
                    type="text"
                    name="message_type"
                    value={formData.message_type}
                    onChange={handleInputChange}
                    placeholder="Enter message type"
                    className="border border-gray-300  rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Sender ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Sender ID</label>
                  <input
                    type="text"
                    name="sender_id"
                    value={formData.sender_id}
                    onChange={handleInputChange}
                    placeholder="Enter Sender ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Receiver ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Receiver ID</label>
                  <input
                    type="text"
                    name="receiver_id"
                    value={formData.receiver_id}
                    onChange={handleInputChange}
                    placeholder="Enter Receiver ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Message Timestamp */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Message Timestamp</label>
                  <input
                    type="datetime-local"
                    name="message_timestamp"
                    value={formData.message_timestamp}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Read Status */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Read Status</label>
                  <select
                    name="read_status"
                    value={formData.read_status}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  >
                    <option value="false">Unread</option>
                    <option value="true">Read</option>
                  </select>
                </div>

                {/* Message Attachments */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Attachments</label>
                  <input
                    type="file"
                    name="message_attachments"
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  />
                  <p className="text-xs text-gray-500 mt-1">(pdf, jpg, docx or any other format)</p>
                </div>
              </div>
            </div>

            {/* Notification Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">Notification Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Notification ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Notification ID</label>
                  <input
                    type="text"
                    name="notification_id"
                    value={formData.notification_id}
                    onChange={handleInputChange}
                    placeholder="Enter Notification ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Notification Receiver */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Notification Receiver</label>
                  <input
                    type="text"
                    name="notification_receiver"
                    value={formData.notification_receiver}
                    onChange={handleInputChange}
                    placeholder="Enter Receiver ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Notification Type */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Notification Type</label>
                  <select
                    name="notification_type"
                    value={formData.notification_type}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="Task Assignment">Task Assignment</option>
                    <option value="Message">Message</option>
                    <option value="Alert">Alert</option>
                    <option value="Reminder">Reminder</option>
                  </select>
                </div>

                {/* Notification Title */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    name="notification_title"
                    value={formData.notification_title}
                    onChange={handleInputChange}
                    placeholder="Enter Title"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Link Action */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Link Action</label>
                  <input
                    type="text"
                    name="link_action"
                    value={formData.link_action}
                    onChange={handleInputChange}
                    placeholder="Enter Link Action"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Notification Timestamp */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Notification Timestamp</label>
                  <input
                    type="datetime-local"
                    name="notification_timestamp"
                    value={formData.notification_timestamp}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Notification Description */}
                <div className="flex flex-col md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="notification_description"
                    value={formData.notification_description}
                    onChange={handleInputChange}
                    rows="3"
                    className="border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    placeholder="Enter description..."
                    required
                  />
                </div>
              </div>
            </div>

            {/* Task Details Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-700">Task Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Task ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Task ID</label>
                  <input
                    type="text"
                    name="notif_task_id"
                    value={formData.notif_task_id}
                    onChange={handleInputChange}
                    placeholder="Enter Task ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Assigned By */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Assigned By</label>
                  <input
                    type="text"
                    name="notif_assigned_by"
                    value={formData.notif_assigned_by}
                    onChange={handleInputChange}
                    placeholder="Enter Assigner ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Assigned To */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                  <input
                    type="text"
                    name="notif_assigned_to"
                    value={formData.notif_assigned_to}
                    onChange={handleInputChange}
                    placeholder="Enter Assignee ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Task Title */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Task Title</label>
                  <input
                    type="text"
                    name="notif_task_title"
                    value={formData.notif_task_title}
                    onChange={handleInputChange}
                    placeholder="Enter Task Title"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Linked Chat Message ID */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Linked Chat Message ID</label>
                  <input
                    type="text"
                    name="linked_chat_message_id"
                    value={formData.linked_chat_message_id}
                    onChange={handleInputChange}
                    placeholder="Enter Linked Message ID"
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Deadline */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Deadline</label>
                  <input
                    type="datetime-local"
                    name="notif_deadline"
                    value={formData.notif_deadline}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  />
                </div>

                {/* Task Status */}
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-700 mb-1">Task Status</label>
                  <select
                    name="notif_task_status"
                    value={formData.notif_task_status}
                    onChange={handleInputChange}
                    className="border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    required
                  >
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Overdue">Overdue</option>
                  </select>
                </div>

                {/* Notes */}
                <div className="flex flex-col md:col-span-2">
                  <label className="text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea
                    name="notif_notes"
                    value={formData.notif_notes}
                    onChange={handleInputChange}
                    rows="3"
                    className="border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                    placeholder="Enter notes..."
                    required
                  />
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded text-sm">
                {error}
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-8 pt-25">
              <button
                type="button"
                onClick={() => navigate("/task-assignment-tracking")}
                className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition"
              >
                Previous
              </button>
              <button
                type="submit"
                className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : "Save"}
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Empty states for other tabs */}
      {activeTab !== "Internal Messaging System" && (
        <div className="mt-10 p-8 text-center bg-white rounded-lg shadow">
          <p className="text-gray-600">{activeTab} content will be displayed here</p>
        </div>
      )}
    </div>
  );
};

export default InternalMessagingSystem;