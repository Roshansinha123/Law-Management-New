import { useState } from "react";
import { ChevronDown } from "lucide-react";
import BreadCrumb from "../BreadCrumb";

export default function DocumentUploadViewing() {
  const [step, setStep] = useState(1);
  const steps = [
    "Login Credentials",
    "Case Status Tracking",
    "Document Upload And Viewing",
    "Invoice And Payment Tracking",
  ];

  const breadcrumbPaths = [
    { label: "Login Credentials", link: true },
    { label: steps[step - 1], link: false },
  ];

  // Step content rendering
  const renderStepContent = () => {
    return (
      <form className="grid grid-cols-1 gap-6  w-full">
        {/* Document ID */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Document ID
          </label>
          <input
            type="text"
            defaultValue="01234"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Case ID */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">Case ID</label>
          <input
            type="text"
            defaultValue="01234"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Uploaded By */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Uploaded By
          </label>
          <input
            type="text"
            defaultValue="name here"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Client ID */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Client ID
          </label>
          <input
            type="text"
            defaultValue="01234"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Document Name */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Document Name
          </label>
          <input
            type="text"
            defaultValue="Case Evidence File"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* File Type/Extension */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            File Type/Extension
          </label>
          <input
            type="text"
            defaultValue="(pdf, jpg, docx or any other format)"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Upload Date & Time */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Upload Date & Time
          </label>
          <input
            type="text"
            defaultValue="25/04/2025  11:30 AM"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* AI-Detected Category */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            AI-Detected Category
          </label>
          <input
            type="text"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* OCR Text Extracted */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            OCR Text Extracted
          </label>
          <textarea
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded h-32"
            defaultValue="At vero eos et accusamus et iusto odio dignissimos ducimus..."
          />
        </div>

        {/* Document Status */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Document Status
          </label>
          <div className="relative flex-1">
            <select className="w-full p-2 border bg-white border-gray-300 rounded appearance-none">
              <option>Select</option>
              <option>Uploaded</option>
              <option>Under Review</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 pointer-events-none"
            />
          </div>
        </div>

        {/* Reviewed By */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Reviewed By
          </label>
          <input
            type="text"
            defaultValue="(lawyer ID Here)"
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded"
          />
        </div>

        {/* Review Comments */}
        <div className="flex items-center gap-[40px]">
          <label className="w-[150px] font-medium text-gray-700">
            Review Comments
          </label>
          <textarea
            className="flex-1 border bg-white border-gray-300 px-3 py-2 rounded h-32"
            defaultValue="At vero eos et accusamus et iusto odio dignissimos ducimus..."
          />
        </div>
      </form>
    );
  };

 
  return (
  <div className="bg-gray-100 p-4">
    <div className="px-4">{renderStepContent()}</div>
    {/* Buttons removed */}
  </div>
);

}
