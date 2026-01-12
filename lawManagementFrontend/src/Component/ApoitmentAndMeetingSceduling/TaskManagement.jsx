import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskRemainder from "./TaskRemainder";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

function TaskManagement() {
  const [formData, setFormData] = useState({
    assigned_to: "",
    task_title: "",
    task_description: "",
    task_type: "",
    task_priority: "",
    task_status: "",
    task_start_datetime: "",
    task_due_datetime: "",
    task_completion_datetime: "",
    task_notes: "",
    task_attachments: null,
    recurring_task: "",
    review_status: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      task_attachments: e.target.files[0],
    }));
  };

  // Helper to format date-time as 'DD-MM-YYYY hh:mm [AM|PM]'
  const formatDateTime = (dateTimeStr) => {
    if (!dateTimeStr) return "";
    const date = new Date(dateTimeStr);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // Convert 0 to 12
    const formattedTime = `${String(hours).padStart(
      2,
      "0"
    )}:${minutes} ${ampm}`;
    return `${day}-${month}-${year} ${formattedTime}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formPayload = new FormData();

      // Format date-time fields before appending
      const formattedFormData = {
        ...formData,
        task_start_datetime: formatDateTime(formData.task_start_datetime),
        task_due_datetime: formatDateTime(formData.task_due_datetime),
        task_completion_datetime: formatDateTime(
          formData.task_completion_datetime
        ),
      };

      // Append all fields to the form data
      Object.keys(formattedFormData).forEach((key) => {
        if (key === "task_attachments" && formattedFormData[key]) {
          formPayload.append(key, formattedFormData[key]);
        } else if (
          formattedFormData[key] !== null &&
          formattedFormData[key] !== ""
        ) {
          formPayload.append(key, formattedFormData[key]);
        }
      });

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/tasks/create/`,
        formPayload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Task created successfully:", response.data);
      navigate("/appointment-schedule");
    } catch (error) {
      toast.error("Error creating task:", error);
    }
  };

  const handleSave = () => {
    handleSubmit(new Event("submit"));
  };

  const handlePrevious = () => {
    console.log("Previous clicked");
  };

  const handleNext = () => {
    console.log("Next clicked");
    navigate(+1);
  };

  return (
    <>
    <div className="flex justify-end mt-0">
        <span>
          <button
            onClick={() => navigate("/manage-task")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
          >
            Manage Task
          </button>
        </span>
      </div>
    <form onSubmit={handleSubmit} className="space-y-6">
      <ToastContainer position="top-right" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="assigned_to"
              className="block text-sm font-medium text-gray-700"
            >
              Assigned To
            </label>
            <input
              type="text"
              id="assigned_to"
              name="assigned_to"
              value={formData.assigned_to}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="task_title"
              className="block text-sm font-medium text-gray-700"
            >
              Task Title
            </label>
            <input
              type="text"
              id="task_title"
              name="task_title"
              value={formData.task_title}
              onChange={handleChange}
              className="mt-1 block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="task_description"
              className="block text-sm font-medium text-gray-700"
            >
              Task Description
            </label>
            <div className="mt-1">
              <textarea
                id="task_description"
                name="task_description"
                rows="4"
                value={formData.task_description}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              ></textarea>
            </div>
          </div>

          <div>
            <label
              htmlFor="task_type"
              className="block text-sm font-medium text-gray-700"
            >
              Task Type
            </label>
            <div className="mt-1">
              <select
                id="task_type"
                name="task_type"
                value={formData.task_type}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="court">Court Hearing</option>
                <option value="legal">Legal Drafting</option>
                <option value="consultation">Client Consultation</option>
                <option value="research">Case Research</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="task_priority"
              className="block text-sm font-medium text-gray-700"
            >
              Task Priority
            </label>
            <div className="mt-1">
              <select
                id="task_priority"
                name="task_priority"
                value={formData.task_priority}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="task_status"
              className="block text-sm font-medium text-gray-700"
            >
              Task Status
            </label>
            <div className="mt-1">
              <select
                id="task_status"
                name="task_status"
                value={formData.task_status}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="task_start_datetime"
              className="block text-sm font-medium text-gray-700"
            >
              Task Start Date & Time
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="datetime-local"
                id="task_start_datetime"
                name="task_start_datetime"
                value={formData.task_start_datetime}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="task_due_datetime"
              className="block text-sm font-medium text-gray-700"
            >
              Task Due Date & Time
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="datetime-local"
                id="task_due_datetime"
                name="task_due_datetime"
                value={formData.task_due_datetime}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <div>
            <label
              htmlFor="task_completion_datetime"
              className="block text-sm font-medium text-gray-700"
            >
              Task Completion Date & Time
            </label>
            <div className="mt-1 relative rounded-md shadow-sm">
              <input
                type="datetime-local"
                id="task_completion_datetime"
                name="task_completion_datetime"
                value={formData.task_completion_datetime}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="task_notes"
              className="block text-sm font-medium text-gray-700"
            >
              Task Notes & Comments
            </label>
            <div className="mt-1">
              <textarea
                id="task_notes"
                name="task_notes"
                rows="3"
                value={formData.task_notes}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              ></textarea>
            </div>
          </div>

          <div>
            <label
              htmlFor="task_attachments"
              className="block text-sm font-medium text-gray-700"
            >
              Task Attachment
            </label>
            <div className="mt-1 flex items-center">
              <input
                type="file"
                id="task_attachments"
                name="task_attachments"
                onChange={handleFileChange}
                className="sr-only"
              />
              <label
                htmlFor="task_attachments"
                className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Choose File To Upload
              </label>
              <span className="ml-3 text-sm text-gray-500">
                {formData.task_attachments
                  ? formData.task_attachments.name
                  : "No file chosen"}
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="recurring_task"
              className="block text-sm font-medium text-gray-700"
            >
              Recurring Task
            </label>
            <div className="mt-1">
              <select
                id="recurring_task"
                name="recurring_task"
                value={formData.recurring_task}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="none">None</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="review_status"
              className="block text-sm font-medium text-gray-700"
            >
              Review Status
            </label>
            <div className="mt-1">
              <select
                id="review_status"
                name="review_status"
                value={formData.review_status}
                onChange={handleChange}
                className="block w-full border bg-white border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              >
                <option value="">Select</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Task Reminder Modal */}
      {/* <TaskRemainder /> */}

      {/* Button Row - Updated to match ClientMeetingScheduler */}
      <div className="flex justify-center gap-10 pt-4">
        <button
          type="button"
          onClick={handlePrevious}
             className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          
        >
          Previous
        </button>

        <button
          type="button"
          onClick={handleSave}
             className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
          
        >
          Save
        </button>

        <button
          type="button"
          onClick={handleNext}
             className="border border-gray-400 px-6 py-2 rounded text-sm bg-white hover:bg-gray-200"
          
        >
          Next
        </button>
      </div>
    </form>
    </>
  );
}

export default TaskManagement;
