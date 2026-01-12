import { useState } from "react";
import { Calendar } from "lucide-react";
import FeedbackForm from "./FeedbackFrom";

export default function CaseManagementPortal() {
  const [clientFeedback, setClientFeedback] = useState("no");

  return (
    <form className="grid grid-cols-1 gap-6 mt-10 w-full">
      {/* Case ID */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Case ID</label>
        <input
          type="text"
          defaultValue="01234"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Client ID */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Client ID</label>
        <input
          type="text"
          defaultValue="01234"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Client Name */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Client Name</label>
        <input
          type="text"
          defaultValue="Shi. Mishra"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Case Title */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Case Title</label>
        <input
          type="text"
          defaultValue="Dummy"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Case Type */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Case Type</label>
        <input
          type="text"
          defaultValue="Corporate Fraud"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Court Name */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Court Name</label>
        <input
          type="text"
          defaultValue="High Court"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Case Status */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Case Status</label>
        <input
          type="text"
          defaultValue="Ongoing"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Next Hearing Date */}
      <div className="flex items-center gap-10 relative w-full">
        <label className="w-40 font-medium text-gray-700">Next Hearing Date</label>
        <input
          type="date"
          placeholder="dd/mm/yy"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
        
      </div>

      {/* Previous Hearing Date */}
      <div className="flex items-center gap-10 relative w-full">
        <label className="w-40 font-medium text-gray-700">Previous Hearing Date</label>
        <input
          type="date"
          placeholder="dd/mm/yy"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
       
      </div>

      {/* Case Progress */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Case Progress</label>
        <input
          type="text"
          defaultValue="70 % Completed"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Assigned Lawyer ID */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Assigned Lawyer ID</label>
        <input
          type="text"
          defaultValue="012345"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Assigned Lawyer Name */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Assigned Lawyer Name</label>
        <input
          type="text"
          defaultValue="R. S. Agrawal"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Assigned Lawyer Contact */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Assigned Lawyer Contact</label>
        <input
          type="text"
          defaultValue="+91-123456789"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Case Notes / Internal Updates */}
     <div className="flex items-start gap-6 w-full">
  <label className="w-[180px] font-medium text-gray-700 pt-2">
    Case Notes / Internal Updates
  </label>
  <textarea
    className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded h-32"
    defaultValue="At vero eos et accusamus..."
  ></textarea>
</div>


      {/* Last Update Date */}
      <div className="flex items-center gap-10 relative w-full">
        <label className="w-40 font-medium text-gray-700">Last Update Date</label>
        <input
          type="text"
          placeholder="dd/mm/yy"
          className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
        />
        <Calendar
          size={18}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
        />
      </div>

      {/* Document Requirement Status */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">Document Requirement</label>
        <select className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded">
          <option value="">Select</option>
          <option value="required">Required</option>
          <option value="not_required">Not Required</option>
        </select>
      </div>
{/* AI CASE STAGE */}
      <div className="flex items-center gap-10 w-full">
        <label className="w-40 font-medium text-gray-700">AI Case Stage</label>
        <select className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded">
          <option value="">Select</option>
          <option value="required">1</option>
          <option value="not_required">2</option>
          <option value="not_required">3</option>
          <option value="not_required">4</option>
        </select>
      </div>
{/* Client Feedback Allowed  */}
      <div className="flex items-center gap-10 w-full">
  <label className="w-40 font-medium text-gray-700">Client Feedback Allowed ?</label>

  <div className="flex items-center gap-6">
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="clientFeedbackAllowed"
        value="yes"
        className="form-radio text-indigo-600"
      />
      <span>Yes</span>
    </label>

    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name="clientFeedbackAllowed"
        value="no"
        className="form-radio text-indigo-600"
      />
      <span>No</span>
    </label>
  </div>
</div>
{/* <FeedbackForm/> */}
<div className="flex items-start gap-10 w-full flex-wrap">
  <label className="w-40 font-medium text-gray-700">Feedback & Rating</label>
  <div className="flex-1">
    <FeedbackForm />
  </div>
</div>


      
    </form>
  );
}
