import { useState } from "react";
import { FileDown } from "lucide-react";

export default function InvoicePaymentTracking() {
  const [autoReminderSent, setAutoReminderSent] = useState(false);
  const [lateFeeApplicable, setLateFeeApplicable] = useState(false);

  return (
    <form className="grid grid-cols-1 gap-6">
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Invoice Number</label>
        <input
          type="text"
          defaultValue="01234"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>
  {/* Client ID */}
       <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Client ID</label>
        <input
          type="text"
          defaultValue="01234"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>
      {/* Case ID */}
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Case ID</label>
        <input
          type="text"
          defaultValue="01234"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

    
     

      {/* Client Name */}
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Invoice Date </label>
        <input
          type="date"
          defaultValue="Shi. Mishra"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Due Date </label>
        <input
          type="date"
          defaultValue="Shi. Mishra"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Invoice Amount</label>
        <input
          type="text"
          defaultValue="Dummy"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

    
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Currency</label>
        <input
          type="text"
          defaultValue="Corporate Fraud"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

     <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Payment Status</label>
        <select className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded">
          <option value="">Select status</option>
          <option value="pending">Pending</option>
          <option value="partial">Partial</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
     

      {/* Case Status */}
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Payment Date</label>
        <input
          type="date"
          defaultValue="Ongoing"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* */}
      <div className="flex items-center gap-6 relative">
        <label className="w-40 font-medium text-gray-700">
        Paid Amount 
        </label>
        <input
          type="text"
          placeholder=""
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

      {/* Previous Hearing Date */}
      <div className="flex items-center gap-6 relative">
        <label className="w-40 font-medium text-gray-700">
          Balance Due
        </label>
        <input
          type="text"
          placeholder=""
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

       <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Payment Method</label>
        <select className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded">
          <option value="">Select method</option>
          <option value="cash">Cash</option>
          <option value="upi">UPI Payment</option>
          <option value="card">Card</option>
          <option value="bank-transfer">Bank Transfer</option>
          <option value="cheque">Cheque</option>
        </select>
      </div>

      {/* Assigned Lawyer ID */}
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">
          Transaction ID
        </label>
        <input
          type="text"
          defaultValue="012345"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

      

      
      {/* Case Notes / Internal Updates */}
     <div className="flex items-start gap-6 w-full">
  {/* Label */}
  <label className="w-40 pt-2 font-medium text-gray-700">
    Invoice Description
  </label>

  {/* Textarea */}
  <textarea
    className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded h-32"
    defaultValue="At vero eos et accusamus..."
  ></textarea>
</div>


    

{/* Invoice PDF Upload with Download Button */}
<div className="flex items-center gap-6 w-full">
  <label className="w-40 font-medium text-gray-700">Invoice PDF</label>

  <div className="flex flex-1 items-center gap-4">
    {/* File Upload Input */}
    <input
      type="file"
      className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
    />

    {/* Download Button */}
    <button
      type="button"
      className="flex items-center gap-2 px-4 py-2 bg-[#2B4B65] text-white rounded hover:bg-[#1e3a4a] transition"
      onClick={() => {
        // Replace with actual download URL or logic
        window.open("/path-to-invoice.pdf", "_blank");
      }}
    >
      <FileDown size={18} />
      Download
    </button>
  </div>
</div>

<div className="flex items-center gap-10 w-full">
  <label className="w-40 font-medium text-gray-700">Auto Reminder Sent ?</label>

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

<div className="flex items-center gap-10 w-full">
  <label className="w-40 font-medium text-gray-700">Late Fee Applicable ?</label>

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

<div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">
         Late Fee Amount
        </label>
        <input
          type="text"
          defaultValue="012345"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">
         Total Payable (With Late Fee)
        </label>
        <input
          type="text"
          defaultValue="012345"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>
      <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">
         Invoice Created By
        </label>
        <input
          type="text"
          defaultValue="012345"
          className="flex-1 border bg-white  border-gray-300 px-3 py-2 rounded"
        />
      </div>

     <div className="flex items-center gap-6">
        <label className="w-40 font-medium text-gray-700">Invoice Status</label>
        <select className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded">
          <option value="">Select status</option>
          <option value="pending">Pending</option>
          <option value="complete">Complete</option>
          <option value="cancel">Cancel</option>
        </select>
      </div>

    </form>
  );
}
