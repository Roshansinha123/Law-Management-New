import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TaskAssignmentTracking = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Task Assignment");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null); 

  const [formData, setFormData] = useState({
    task_id: "",
    task_assigned_by: "",
    task_assigned_to: "",
    case_id: "",
    task_title: "",
    task_description: "",
    priority: "",
    assignment_date: "",
    deadline: "",
    progress_status: "",
    task_completion_rate: "",
    turnaround_time: "",
    task_attachments: null,
  });

  const tabs = [
    "Role-Based Access",
    "Task Assignment",
    "Messaging System"
  ];

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('taskAssignmentData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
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

      // Format dates
      const formattedData = {
        ...formData,
        assignment_date: formData.assignment_date ? new Date(formData.assignment_date).toISOString() : "",
      };

      // Save to localStorage
      localStorage.setItem('taskAssignmentData', JSON.stringify(formattedData));
      
      // For demo purposes, we'll just log and show success
      console.log("Form submitted:", formattedData);
      alert("Task assignment saved successfully!");
      setLoading(false);
      
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.message || "Failed to save task assignment");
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
      case "Messaging System":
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
      
      {/* <div className="flex justify-end mb-8">
        <button
          type="button"
          onClick={() => navigate("/manage-lawyer")}
          className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded text-sm"
        >
          Manage Lawyer
        </button>
      </div> */}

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
      <form onSubmit={handleSubmit} className="bg-gray-100">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {/* Task ID */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Task ID</label>
              <input
                type="text"
                name="task_id"
                value={formData.task_id}
                onChange={handleInputChange}
                placeholder="Enter Task ID"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Assigned By */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Assigned By</label>
              <input
                type="text"
                name="task_assigned_by"
                value={formData.task_assigned_by}
                onChange={handleInputChange}
                placeholder="Enter Assigned By Name"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Assigned To */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Assigned To</label>
              <select
                name="task_assigned_to"
                value={formData.task_assigned_to}
                onChange={handleInputChange}
                className="w-3/4 border  border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              >
                <option value="">Select Name</option>
                <option value="Lawyer 1">Lawyer 1</option>
                <option value="Lawyer 2">Lawyer 2</option>
                <option value="Lawyer 3">Lawyer 3</option>
                <option value="Lawyer 4">Lawyer 4</option>
              </select>
            </div>

            {/* Case ID */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Case ID</label>
              <input
                type="text"
                name="case_id"
                value={formData.case_id}
                onChange={handleInputChange}
                placeholder="Enter Case ID"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Task Title */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Task Title</label>
              <input
                type="text"
                name="task_title"
                value={formData.task_title}
                onChange={handleInputChange}
                placeholder="Enter Task Title"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Task Description */}
            <div className="flex items-start">
              <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">Task Description</label>
              <textarea
                name="task_description"
                value={formData.task_description}
                onChange={handleInputChange}
                rows="5"
                className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                placeholder="Enter task description..."
                required
              />
            </div>

            {/* Priority */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              >
                <option value="">Select Priority</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {/* Assignment Date */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Assignment Date</label>
              <input
                type="date"
                name="assignment_date"
                value={formData.assignment_date}
                onChange={handleInputChange}
                className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Deadline */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Deadline</label>
              <input
                type="text"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                placeholder="Enter Deadline (e.g., 10 days)"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Progress Status */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Progress Status</label>
              <select
                name="progress_status"
                value={formData.progress_status}
                onChange={handleInputChange}
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              >
                <option value="">Select Status</option>
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>

            {/* Task Completion Rate */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Task Completion Rate</label>
              <input
                type="text"
                name="task_completion_rate"
                value={formData.task_completion_rate}
                onChange={handleInputChange}
                placeholder="Enter completion rate (e.g., 50%)"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Turnaround Time */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Turnaround Time</label>
              <input
                type="text"
                name="turnaround_time"
                value={formData.turnaround_time}
                onChange={handleInputChange}
                placeholder="Enter turnaround time (e.g., 2 hrs)"
                className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                required
              />
            </div>

            {/* Attachments */}
            <div className="flex items-center">
              <label className="w-1/4 text-sm font-medium text-gray-700">Attachments</label>
              <div className="w-3/4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 bg-white p-2">
                    (pdf, jpg, docx or any other format)
                  </span>
                  <input
                    type="file"
                    name="task_attachments"
                    onChange={handleInputChange}
                    className="block text-sm text-gray-900
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-semibold
                      file:bg-blue-50 file:text-blue-700
                      hover:file:bg-blue-100"
                  />
                  <button
                  type="button"
                  className="flex items-center gap-2 bg-[#2B4B65] text-white px-4 py-2 rounded-md hover:bg-[#202f3d] transition text-sm mt-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M16 12l-4-4m0 0l-4 4m4-4v12"
                    />
                  </svg>
                  Upload
                </button>
                </div>
                
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-2 bg-red-100 text-red-700 rounded text-sm">
              {error}
            </div>
          )}

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-25">
            <button
              type="button"
              className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
              onClick={() => navigate("/lawyer-staff-management")}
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
            <button
              type="button"
              className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
              onClick={() => navigate("/internal-messaging-system")}
            >
              Next
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TaskAssignmentTracking;
