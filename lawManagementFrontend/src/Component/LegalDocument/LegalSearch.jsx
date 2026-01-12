/* eslint-disable no-unused-vars */
// import React, { useState } from "react";

// const LegalSearch = ({ onPrevious, onNext }) => {
//   const fieldOptions = {
//     "Case ID": ["CID-2023-001", "CID-2023-002", "CID-2023-003", "CID-2023-004"],
//     "Case Type": ["Murder", "Family Law Case", "Criminal Case", "Employment Case"],
//     Jurisdiction: ["Federal", "State", "Local", "International"],
//     "Relevant Past Cases": [
//       "Civil Case",
//       "Property",
//       "Domestic",
//       "Criminal Case",
//     ],
//     "Relevant Legal Section": [
//       "Section 101",
//       "Section 230",
//       "Section 501(c)",
//       "Section 1983",
//     ],
//   };

//   // State to track selected values for each field
//   const [selections, setSelections] = useState({
//     "Case ID": "",
//     "Case Type": "",
//     Jurisdiction: "",
//     "Relevant Past Cases": "",
//     "Relevant Legal Section": "",
//   });

//   // Handler for dropdown changes
//   const handleSelectChange = (field, value) => {
//     setSelections((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   return (
//     <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6">
//       <h1 className="text-md font-semibold mb-4">
//         Legal Search & Case Law Recommendation
//       </h1>
//       <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
//         {Object.keys(fieldOptions).map((fieldName, index) => (
//           <div className="flex items-start gap-4" key={index}>
//             <label className="w-48 text-md font-medium text-start">
//               {fieldName}
//             </label>
//             <select
//               className="h-10 w-full border rounded px-3 bg-white text-sm"
//               value={selections[fieldName]}
//               onChange={(e) => handleSelectChange(fieldName, e.target.value)}
//             >
//               <option value="">Select {fieldName}</option>
//               {fieldOptions[fieldName].map((option, optionIndex) => (
//                 <option key={optionIndex} value={option}>
//                   {option}
//                 </option>
//               ))}
//             </select>
//           </div>
//         ))}
//       </div>
//       {/* Case Strength Indicator */}
//       <div className="mt-20 ms-10 text-xl font-medium">
//         Case Strength Indicator
//       </div>
//       <div className="text-sm mt-1 mb-4 ms-10">Criminal Case</div>

//       <div className="flex justify-center sm:justify-start gap-10 flex-wrap ms-10">
//         {/* Weak Indicator (63%) */}
//         <div className="relative w-28 h-28">
//           <svg viewBox="0 0 36 36" className="w-full h-full">
//             <path
//               d="M18 2.0845
//               a 15.9155 15.9155 0 0 1 0 31.831
//               a 15.9155 15.9155 0 0 1 0 -31.831"
//               fill="none"
//               stroke="#e5e5e5"
//               strokeWidth="3"
//             />
//             <path
//               d="M18 2.0845
//               a 15.9155 15.9155 0 0 1 10 27"
//               fill="none"
//               stroke="#FF3B30"
//               strokeWidth="3"
//               strokeDasharray="63, 100"
//             />
//           </svg>
//           <div className="absolute inset-0 flex flex-col items-center justify-center">
//             <span className="font-bold text-sm">63%</span>
//             <span className="text-xs text-gray-700 mt-1">Weak</span>
//           </div>
//         </div>

//         {/* Strong Indicator (100%) */}
//         <div className="relative w-28 h-28">
//           <svg viewBox="0 0 36 36" className="w-full h-full">
//             <path
//               d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
//               fill="none"
//               stroke="#28CD41"
//               strokeWidth="3"
//             />
//             <path
//               d="M18 2.0845
//         a 15.9155 15.9155 0 0 1 0 31.831"
//               fill="none"
//               stroke="#28CD41"
//               strokeWidth="3"
//               strokeDasharray="100, 100 "
//             />
//           </svg>
//           <div className="absolute inset-0 flex flex-col items-center justify-center">
//             <span className="font-bold text-sm">100%</span>
//             <span className="text-xs text-gray-700 mt-1">Strong</span>
//           </div>
//         </div>
//       </div>
//       {/* Keywords */}
//       <div className="mb-4 mt-15 ms-10">
//         <label className="block text-lg font-medium mb-1">
//           Key Arguments Suggested
//         </label>
//         <textarea
//           rows={5}
//           className="w-full max-w-2xl border bg-white rounded-md p-3 resize-none text-sm mt-3"
//           placeholder="Enter keywords"
//           defaultValue={`At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi.`}
//         />
//       </div>
//       <div className="ms-10 max-w-2xl">
//         <label className="block text-md font-medium mb-1">
//           Case Law Summary Report
//         </label>
//         <textarea
//           rows={5}
//           className="w-full border bg-white rounded-md p-3 resize-none text-sm"
//           placeholder="Enter summary"
//           defaultValue={`At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.`}
//         />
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
//           Save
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

// export default LegalSearch;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LegalSearch = ({ onPrevious, onNext }) => {
  const navigate = useNavigate()
  const fieldOptions = {
    "Case ID": ["CID-2023-001", "CID-2023-002", "CID-2023-003", "CID-2023-004"],
    "Case Type": [
      "Murder",
      "Family Law Case",
      "Criminal Case",
      "Employment Case",
    ],
    Jurisdiction: ["Federal", "State", "Local", "International"],
    "Relevant Past Cases": [
      "Civil Case",
      "Property",
      "Domestic",
      "Criminal Case",
    ],
    "Relevant Legal Section": [
      "Section 101",
      "Section 230",
      "Section 501(c)",
      "Section 1983",
    ],
  };

  // State to track selected values for each field
  const [selections, setSelections] = useState({
    "Case ID": "",
    "Case Type": "",
    Jurisdiction: "",
    "Relevant Past Cases": "",
    "Relevant Legal Section": "",
  });

  // State for case strength indicator
  const [caseStrength, setCaseStrength] = useState(0);

  // State for key arguments and case law summary
  const [keyArguments, setKeyArguments] = useState("");
  const [caseLawSummary, setCaseLawSummary] = useState("");

  // Loading state for save button
  const [isSaving, setIsSaving] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success", // success or error
  });

  // Handler for dropdown changes
  const handleSelectChange = (field, value) => {
    setSelections((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handler for text area changes
  const handleTextAreaChange = (setter, value) => {
    setter(value);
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

  // Function to save data via API
  const handleSave = async () => {
    try {
      setIsSaving(true);

      // Get document ID from memory (simulating localStorage)
      const documentData = { id: 3 }; // This would come from your app's state management
      const documentId = documentData.id;

      if (!documentId) {
        showToast("Document ID not found. Please try again.", "error");
        return;
      }

      // Prepare payload according to API requirements
      const payload = {
        legal_search_caseid: selections["Case ID"] || "",
        case_type: selections["Case Type"] || "",
        jurisdiction: selections["Jurisdiction"] || "",
        relevant_past_cases: selections["Relevant Past Cases"]
          ? [selections["Relevant Past Cases"]]
          : [],
        relevant_legal_sections: selections["Relevant Legal Section"]
          ? [selections["Relevant Legal Section"]]
          : [],
        case_strength_indicator: caseStrength,
        key_arguments_suggested: keyArguments || "",
        case_law_summary_report: caseLawSummary || "",
      };

      // Make API call
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/update/${documentId}/`,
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
      showToast("Legal document updated successfully!");
    } catch (error) {
      console.error("Error updating legal document:", error);
      showToast("Failed to update legal document. Please try again.", "error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <>
    <div className="flex justify-end">
              <span>
                <button
                  onClick={() => navigate("/manage-legal-documnet")}
                  className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
                >
                  Manage Legal Documnets
                </button>
              </span>
            </div>
   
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

      <h1 className="text-md font-semibold mb-4">
        Legal Search & Case Law Recommendation
      </h1>

      <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
        {Object.keys(fieldOptions).map((fieldName, index) => (
          <div className="flex items-start gap-4" key={index}>
            <label className="w-48 text-md font-medium text-start">
              {fieldName}
            </label>
            <select
              className="h-10 w-full border rounded px-3 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={selections[fieldName]}
              onChange={(e) => handleSelectChange(fieldName, e.target.value)}
            >
              <option value="">Select {fieldName}</option>
              {fieldOptions[fieldName].map((option, optionIndex) => (
                <option key={optionIndex} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Case Strength Indicator */}
      <div className="mt-20 ms-10 text-xl font-medium">
        Case Strength Indicator
      </div>
      <div className="text-sm mt-1 mb-4 ms-10">
        <input
          type="number"
          min="0"
          max="100"
          step="0.1"
          value={caseStrength}
          onChange={(e) => setCaseStrength(parseFloat(e.target.value) || 0)}
          className="border rounded px-3 py-1 w-20 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="0-100"
        />
        <span className="ml-2 text-gray-600">%</span>
      </div>

      <div className="flex justify-center sm:justify-start gap-10 flex-wrap ms-10">
        {/* Case Strength Visualizer */}
        <div className="relative w-28 h-28">
          <svg viewBox="0 0 36 36" className="w-full h-full">
            <path
              d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#e5e5e5"
              strokeWidth="3"
            />
            <path
              d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831"
              fill="none"
              stroke={
                caseStrength >= 70
                  ? "#28CD41"
                  : caseStrength >= 40
                  ? "#FFA500"
                  : "#FF3B30"
              }
              strokeWidth="3"
              strokeDasharray={`${caseStrength}, 100`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-bold text-sm">{caseStrength}%</span>
            <span className="text-xs text-gray-700 mt-1">
              {caseStrength >= 70
                ? "Strong"
                : caseStrength >= 40
                ? "Medium"
                : "Weak"}
            </span>
          </div>
        </div>
      </div>

      {/* Key Arguments */}
      <div className="mb-4 mt-15 ms-10">
        <label className="block text-lg font-medium mb-1">
          Key Arguments Suggested
        </label>
        <textarea
          rows={5}
          className="w-full max-w-2xl border bg-white rounded-md p-3 resize-none text-sm mt-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter key arguments..."
          value={keyArguments}
          onChange={(e) =>
            handleTextAreaChange(setKeyArguments, e.target.value)
          }
        />
      </div>

      <div className="ms-10 max-w-2xl">
        <label className="block text-md font-medium mb-1">
          Case Law Summary Report
        </label>
        <textarea
          rows={5}
          className="w-full border bg-white rounded-md p-3 resize-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter case law summary..."
          value={caseLawSummary}
          onChange={(e) =>
            handleTextAreaChange(setCaseLawSummary, e.target.value)
          }
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
          onClick={onPrevious}
          disabled={isSaving}
        >
          Previous
        </button>
        <button
          className="bg-[#294254] text-white px-6 py-2 rounded-md hover:bg-[#1e333f] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save"}
        </button>
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300 transition-colors"
          onClick={onNext}
          disabled={isSaving}
        >
          Next
        </button>
      </div>
    </div>
     </>
  );
};

export default LegalSearch;