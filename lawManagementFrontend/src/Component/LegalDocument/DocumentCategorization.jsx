// import React from "react";


// const DocumentCategorization = ({ onPrevious, onNext }) => {

//   return (
//     <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6">
//       <h1 className="text-md font-semibold mb-4">Document Management</h1>
//       <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
//         {/* Document ID field */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Document ID
//           </label>
//           <input
//             type="text"
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             placeholder="12345...."
//             defaultValue="12345...."
//           />
//         </div>

//         {/* Uploaded File field */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Uploaded File
//           </label>
//           <input
//             type="text"
//             readOnly
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             defaultValue="Original Document Uploaded"
//           />
//         </div>

//         {/* Detected Category dropdown */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Detected Category
//           </label>
//           <select className="h-10 w-full border rounded px-3 bg-white text-sm">
//             <option>Select1</option>
//             <option>Select2</option>
//             <option>Select3</option>
//           </select>
//         </div>

//         {/* Auto Generated Tags */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Auto Generated Tags
//           </label>
//           <div className="w-full">
//             <textarea
//               rows={5}
//               className="w-full border bg-white rounded px-3 py-2 text-sm resize-none"
//               defaultValue="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut"
//             />
        
//           </div>
//         </div>

//         {/* Auto Detected Keywords */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Auto Detected keywords
//           </label>
//           <div className="w-full">
//             <ul className="list-disc pl-5 text-sm">
//               <li>Contract</li>
//               <li>Agreement</li>
//               <li>Terms & Conditions</li>
//               <li>Deed</li>
//               <li>Will</li>
//               <li>Trust</li>
//               <li>Affidavit</li>
//               <li>Power of attorney</li>
//               <li>Lease</li>
//               <li>NDA (Non-disclosure agreement)</li>
//               <li>License</li>
//             </ul>
//             <div className="text-right text-sm text-blue-600 mt-1">
//               see more...
//             </div>
//           </div>
//         </div>

//         {/* Date Updated */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Date Updated
//           </label>
//           <input
//             type="text"
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             defaultValue="12/04/2025"
//           />
//         </div>

//         {/* Last Accessed */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Last Accessed
//           </label>
//           <input
//             type="text"
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             defaultValue="12/04/2025"
//           />
//         </div>

//         {/* Linked Case ID */}
//         <div className="flex items-start gap-4">
//           <label className="w-48 text-md font-medium text-start">
//             Linked Case ID
//           </label>
//           <input
//             type="text"
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             defaultValue="12345"
//           />
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="flex justify-center gap-4 mt-10">
//         <button
//           className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
//           onClick={onPrevious}
//         >
//           Previous
//         </button>
//         <button className="bg-[#294254] text-white px-6 py-2 rounded-md hover:bg-[#1e333f]">
//           Download
//         </button>
//         <button
//           className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
//           onClick={onNext}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DocumentCategorization;

import React, { useState } from "react";

const DocumentCategorization = ({ onPrevious, onNext }) => {
  // State for form fields
  const [documentData, setDocumentData] = useState({
    documentId: "",
    uploadedFile: null,
    detectedCategory: "",
    autoGeneratedTags: "",
    autoDetectedKeywords: [],
    dateUploaded: "",
    lastAccessed: "",
    linkedCaseId: "",
  });

  // Loading state for download button
  const [isUpdating, setIsUpdating] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success", // success or error
  });

  // Category options
  const categoryOptions = [
    "Contract",
    "Agreement",
    "Legal Document",
    "Court Filing",
    "Evidence",
    "Correspondence",
    "Other",
  ];

  // Update state when input fields change
  const handleInputChange = (field, value) => {
    setDocumentData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setDocumentData((prev) => ({
      ...prev,
      uploadedFile: file,
    }));
  };

  // Function to show toast notification
  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });

    // Auto hide toast after 3 seconds
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  // Function to update document via API
  const handleDownload = async () => {
    try {
      setIsUpdating(true);

      // Get document ID from memory (simulating localStorage)
      const documentIdData = { id: 3 }; // This would come from your app's state management
      const docId = documentIdData.id;

      if (!docId) {
        showToast("Document ID not found. Please try again.", "error");
        return;
      }

      // Parse auto generated tags from textarea (assuming comma or newline separated)
      const tagsArray = documentData.autoGeneratedTags
        .split(/[,\n]/)
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0);

      // Prepare payload according to API requirements
      const payload = {
        categorization_documentid: documentData.documentId || "",
        // Note: File upload would typically be handled separately or as FormData
        // categorization_documentfile: documentData.uploadedFile ? URL.createObjectURL(documentData.uploadedFile) : null,
        detected_category: documentData.detectedCategory || "",
        auto_generated_tags: tagsArray,
        detected_keywords: documentData.autoDetectedKeywords || [],
        date_uploaded: documentData.dateUploaded || "",
        last_accessed: documentData.lastAccessed || "",
        document_linked_case_id: documentData.linkedCaseId || "",
      };

      // Make API call
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/update/${docId}/`,
        {
          method: "PUT", // or 'PATCH' depending on your API
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      console.log("Update successful:", result);

      // Show success toast
      showToast("Document categorization updated successfully!");
    } catch (error) {
      console.error("Error updating document categorization:", error);
      showToast(
        "Failed to update document categorization. Please try again.",
        "error"
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div
          className={`fixed top-4 right-4 p-4 rounded-md shadow-md text-white z-50 ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          } transition-opacity duration-300`}
        >
          <div className="flex items-center">
            <span className="mr-2">{toast.type === "success" ? "✓" : "✗"}</span>
            {toast.message}
          </div>
        </div>
      )}

      <h1 className="text-md font-semibold mb-4">Document Management</h1>
      <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
        {/* Document ID field */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Document ID
          </label>
          <input
            type="text"
            className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter document ID..."
            value={documentData.documentId}
            onChange={(e) => handleInputChange("documentId", e.target.value)}
          />
        </div>

        {/* Uploaded File field */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Uploaded File
          </label>
          <div className="w-full">
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={handleFileChange}
            />
            {documentData.uploadedFile && (
              <p className="text-xs text-gray-600 mt-1">
                Selected: {documentData.uploadedFile.name}
              </p>
            )}
          </div>
        </div>

        {/* Detected Category dropdown */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Detected Category
          </label>
          <select
            className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={documentData.detectedCategory}
            onChange={(e) =>
              handleInputChange("detectedCategory", e.target.value)
            }
          >
            <option value="">Select category...</option>
            {categoryOptions.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Auto Generated Tags */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Auto Generated Tags
          </label>
          <div className="w-full">
            <textarea
              rows={5}
              className="w-full border bg-white rounded px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter tags separated by commas or new lines..."
              value={documentData.autoGeneratedTags}
              onChange={(e) =>
                handleInputChange("autoGeneratedTags", e.target.value)
              }
            />
          </div>
        </div>

        {/* Auto Detected Keywords */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Auto Detected Keywords
          </label>
          <div className="w-full">
            <textarea
              rows={5}
              className="w-full border bg-white rounded px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter keywords separated by new lines..."
              value={documentData.autoDetectedKeywords.join("\n")}
              onChange={(e) =>
                handleInputChange(
                  "autoDetectedKeywords",
                  e.target.value
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                )
              }
            />
          </div>
        </div>

        {/* Date Uploaded */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Date Uploaded
          </label>
          <input
            type="date"
            className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={documentData.dateUploaded}
            onChange={(e) => handleInputChange("dateUploaded", e.target.value)}
          />
        </div>

        {/* Last Accessed */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Last Accessed
          </label>
          <input
            type="date"
            className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={documentData.lastAccessed}
            onChange={(e) => handleInputChange("lastAccessed", e.target.value)}
          />
        </div>

        {/* Linked Case ID */}
        <div className="flex items-start gap-4">
          <label className="w-48 text-md font-medium text-start">
            Linked Case ID
          </label>
          <input
            type="text"
            className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter linked case ID..."
            value={documentData.linkedCaseId}
            onChange={(e) => handleInputChange("linkedCaseId", e.target.value)}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
          onClick={onPrevious}
          disabled={isUpdating}
        >
          Previous
        </button>
        <button
          className="bg-[#294254] text-white px-6 py-2 rounded-md hover:bg-[#1e333f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleDownload}
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Update"}
        </button>
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
          onClick={onNext}
          disabled={isUpdating}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DocumentCategorization;