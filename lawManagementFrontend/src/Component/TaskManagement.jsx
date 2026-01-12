import { Formik, Form, Field } from "formik";
import React, { useState } from "react";

const TaskForm = () => {
  const [fileInput, setFileInput] = useState([]);

  const initialValues = {
    taskId: "",
    assignedTo: "",
    taskTitle: "",
    taskDescription: "",
    taskType: "",
    taskPriority: "",
    taskStatus: "",
    startDateTime: "",
    dueDateTime: "",
    completionDateTime: "",
    taskReminder: "",
    overdueAlert: "",
    taskNotes: "",
    taskAttachment: null,
    recurringTask: "",
    completedBy: "",
    reviewStatus: ""
  };

  const handleSubmit = (values) => {
    const finalValues = {
      ...values,
      taskAttachment: fileInput
    };
    console.log("Submitted Task Form:", finalValues);
  };

  const labelClass = "block font-medium text-gray-700 mb-1";
  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="relative w-full bg-white p-8 rounded-lg shadow-lg">

        <button
          onClick={() => window.location.href = "/"}
          className="absolute top-6 right-6 text-gray-500 hover:text-red-600 text-xl font-bold focus:outline-none"
        >
          ❌
        </button>

        <h1 className="text-2xl font-bold mb-6 text-gray-800 text-center">Task Management Form</h1>

        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({ setFieldValue }) => (
            <Form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>
                  <label className={labelClass}>Task ID (Auto Generated)</label>
                  <Field name="taskId" className={inputClass} disabled />
                </div>

                <div>
                  <label className={labelClass}>Assigned To</label>
                  <Field as="select" name="assignedTo" className={inputClass}>
                    <option value="">Select User</option>
                    <option>User 1</option>
                    <option>User 2</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Task Title</label>
                  <Field as="textarea" name="taskTitle" className={`${inputClass} h-24`} />
                </div>

                <div>
                  <label className={labelClass}>Task Description</label>
                  <Field as="textarea" name="taskDescription" className={`${inputClass} h-24`} />
                </div>

                <div>
                  <label className={labelClass}>Task Type</label>
                  <Field as="select" name="taskType" className={inputClass}>
                    <option value="">Select Type</option>
                    <option value="Client Meeting">Client Meeting</option>
                    <option value="Legal Drafting">Legal Drafting</option>
                    <option value="Court Hearing">Court Hearing</option>
                    <option value="Case Research">Case Research</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Task Priority</label>
                  <Field as="select" name="taskPriority" className={inputClass}>
                    <option value="">Select Priority</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Task Status</label>
                  <Field as="select" name="taskStatus" className={inputClass}>
                    <option value="">Select Status</option>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                    <option>Overdue</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Start Date & Time</label>
                  <Field type="datetime-local" name="startDateTime" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Due Date & Time</label>
                  <Field type="datetime-local" name="dueDateTime" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Completion Date & Time</label>
                  <Field type="datetime-local" name="completionDateTime" className={inputClass} />
                </div>

                <div>
                  <label className={labelClass}>Reminder</label>
                  <Field name="taskReminder" className={inputClass} disabled />
                </div>

                <div>
                  <label className={labelClass}>Overdue Alert</label>
                  <Field name="overdueAlert" className={inputClass} disabled />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Notes / Comments</label>
                  <Field as="textarea" name="taskNotes" className={`${inputClass} h-24`} />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Attachments (Multiple Allowed)</label>
                  <input
                    name="taskAttachment"
                    type="file"
                    multiple
                    className={inputClass}
                    onChange={(e) => {
                      const files = Array.from(e.target.files);
                      setFileInput(files);
                      setFieldValue("taskAttachment", files);
                    }}
                  />
                </div>

                <div>
                  <label className={labelClass}>Recurring Task</label>
                  <Field as="select" name="recurringTask" className={inputClass}>
                    <option value="">Select Frequency</option>
                    <option>None</option>
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Completed By</label>
                  <Field as="select" name="completedBy" className={inputClass}>
                    <option value="">Select Person</option>
                    <option>Assigned User</option>
                    <option>Assistant</option>
                  </Field>
                </div>

                <div>
                  <label className={labelClass}>Review Status</label>
                  <Field as="select" name="reviewStatus" className={inputClass}>
                    <option value="">Select Review Status</option>
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </Field>
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => window.location.href = "/"}
                  className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65]  border px-5 py-2 rounded-md"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border px-6 py-2 rounded-md"
                >
                  Save Task
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default TaskForm;

