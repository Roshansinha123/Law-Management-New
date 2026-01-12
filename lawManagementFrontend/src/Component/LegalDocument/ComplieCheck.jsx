/* eslint-disable no-unused-vars */
// import React, { useState } from "react";


// const CompileCheck = ({ onPrevious, onNext }) => {
//   const [showDropdown, setShowDropdown] = useState(false);
//   return (
//     <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6">
//       <h1 className="text-md font-semibold mb-4">Document Validation</h1>

//       <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
//         {/* First row - Two columns */}
//         <div className="flex gap-6">
//           <div className="flex items-start gap-4 w-1/2">
//             <label className="w-40 text-md font-medium text-start">
//               Validation ID
//             </label>
//             <input
//               type="text"
//               className="h-10 w-full border rounded px-3 bg-white text-sm"
//               defaultValue="12345"
//             />
//           </div>

//           <div className="flex items-start gap-4 w-1/2">
//             <label className="w-40 text-md font-medium text-start">
//               Case ID
//             </label>
//             <input
//               type="text"
//               className="h-10 w-full border rounded px-3 bg-white text-sm"
//               defaultValue="12345"
//             />
//           </div>
//         </div>

//         {/* Second row - Two columns */}
//         <div className="flex gap-6">
//           <div className="flex items-start gap-4 w-1/2">
//             <label className="w-40 text-md font-medium text-start">
//               Uploaded Document
//             </label>
//             <input
//               type="text"
//               className="h-10 w-full border rounded px-3 bg-white text-sm"
//               defaultValue="Pdf"
//             />
//           </div>

//           <div className="flex items-start gap-4 w-1/2">
//             <label className="w-40 text-md font-medium text-start">
//               Document Type
//             </label>
//             <select className="h-10 w-full border rounded px-3 bg-white text-sm">
//               <option>Select</option>
//             </select>
//           </div>
//         </div>

//         {/* AI Compliance Status */}
//         <div className="flex items-center gap-4 mt-2">
//           <label className="w-40 text-md font-medium text-start">
//             AI Compliance Status
//           </label>
//           <div className="flex gap-6">
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">Yes</span>
//             </div>
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">No</span>
//             </div>
//           </div>
//         </div>

//         {/* Issue Detected */}
//         <div className="flex items-center gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Issue Detected
//           </label>
//           <div className="flex gap-6">
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">Missing Signature</span>
//             </div>
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">Stamp Not Visible</span>
//             </div>
//           </div>
//         </div>

//         {/* Mandatory Clause Check */}
//         <div className="flex items-center gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Mandatory Clause Check
//           </label>
//           <div className="flex gap-6">
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">Yes</span>
//             </div>
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">No</span>
//             </div>
//           </div>
//         </div>

//         {/* Legal Recommendation */}
//         <div className="flex items-start gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Legal Recommendation
//           </label>
//           <textarea
//             rows={5}
//             className="w-full border bg-white rounded px-3 py-2 text-sm resize-none"
//             defaultValue="At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum"
//           />
//         </div>

//         {/* Lawyer Assigned */}
//         <div className="flex items-start gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Lawyer Assigned
//           </label>
//           <select className="h-10 w-full border rounded px-3 bg-white text-sm">
//             <option>Select</option>
//           </select>
//         </div>

//         {/* Notification Sent */}
//         <div className="flex items-center gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Notification Sent
//           </label>
//           <div className="flex gap-6">
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">Yes</span>
//             </div>
//             <div className="flex items-center">
//               <input type="checkbox" className="mr-2" />
//               <span className="text-sm">No</span>
//             </div>
//           </div>
//         </div>

//         {/* Notification Date & Time */}
//         <div className="flex items-start gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Notification Date & Time
//           </label>
//           <input
//             type="text"
//             className="h-10 w-full border rounded px-3 bg-white text-sm"
//             defaultValue="12/04/2023  11:30 AM"
//           />
//         </div>

//         {/* Final Compliance Check */}
//         <div className="flex items-start gap-4">
//           <label className="w-40 text-md font-medium text-start">
//             Final Compliance Check
//           </label>
//           <div className="relative w-full">
//             <select
//               className="h-10 w-full border rounded px-3 bg-white text-sm"
//               onClick={() => setShowDropdown(!showDropdown)}
//             >
//               <option>Select</option>
//             </select>

//             {/* Dropdown Menu */}
//             {showDropdown && (
//               <div className="absolute right-0 mt-1 w-40 bg-white shadow-lg rounded-md z-10 border border-gray-200">
//                 <div className="py-1">
//                   <div className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
//                     Pending
//                   </div>
//                   <div className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
//                     Approved
//                   </div>
//                   <div className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
//                     Rejected
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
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
//           Save
//         </button>
//         <button
//           className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
//           onClick={onNext}
//         >
//           Next
//         </button>
//       </div>

//       {/* Table */}
//       <div className="mt-10 overflow-x-auto">
//         <table className="w-full border-collapse bg-white text-sm">
//           <thead>
//             <tr className="bg-gray-100">
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Validation ID
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Case ID
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Uploaded Document
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Document Type
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 AI Compliance Status
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Issue Detected
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Mandatory Clause Check
//               </th>
//               <th className="border border-gray-300 px-4 py-2 text-left font-medium">
//                 Legal Recommendation
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr>
//               <td className="border border-gray-300 px-4 py-2">0123</td>
//               <td className="border border-gray-300 px-4 py-2">08678</td>
//               <td className="border border-gray-300 px-4 py-2">PDF</td>
//               <td className="border border-gray-300 px-4 py-2">Affidavit</td>
//               <td className="border border-gray-300 px-4 py-2">Yes</td>
//               <td className="border border-gray-300 px-4 py-2">1. Dummy</td>
//               <td className="border border-gray-300 px-4 py-2">Yes</td>
//               <td className="border border-gray-300 px-4 py-2">arb xyz</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default CompileCheck;
import React, { useState, useEffect } from "react";

const CompileCheck = ({ onPrevious, onNext }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  // State for form fields
  const [formData, setFormData] = useState({
    validation_id: "",
    compliance_caseid: "",
    compliance_uploaded_document: null, // Changed to null for file
    compliance_documenttype: "",
    ai_compliance_status: true,
    issues_detected: [],
    mandatory_clause_check: true,
    legal_recommendation: "",
    compliance_lawyer_assigned: "",
    compliance_notification_sent: true,
    notification_datetime: "",
    final_compliance_status: "",
  });

  // State for table data (saved documents)
  const [tableData, setTableData] = useState([]);

  // Loading state
  const [isLoading, setIsLoading] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success", 
  });

  useEffect(() => {
    fetchDocuments();
  }, []);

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

  // Remove duplicates from array
  const removeDuplicates = (array) => {
    return [...new Set(array)];
  };

  // Fetch documents from API
  const fetchDocuments = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-legal-document/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Remove duplicates and set documents
      const uniqueDocuments = data.filter(
        (doc, index, self) =>
          index === self.findIndex((d) => d.validation_id === doc.validation_id)
      );

      setTableData(uniqueDocuments);
    } catch (error) {
      console.error("Error fetching documents:", error);
      showToast("Error fetching documents: " + error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Format datetime to expected format
  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return "";
    
    try {
      const date = new Date(dateTimeString);
      // Format as YYYY-MM-DDThh:mm:ss
      return date.toISOString().slice(0, 19);
    } catch (error) {
      console.error("Date formatting error:", error);
      return dateTimeString;
    }
  };

  // Update state for text inputs
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      compliance_uploaded_document: file,
    }));
  };

  // Update state for radio/checkbox inputs
  const handleRadioChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Update state for boolean fields
  const handleBooleanChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Update state for issue detection checkboxes
  const handleIssueDetectedChange = (issue, checked) => {
    setFormData((prev) => {
      let updatedIssues = [...prev.issues_detected];

      if (checked) {
        if (!updatedIssues.includes(issue)) {
          updatedIssues.push(issue);
        }
      } else {
        updatedIssues = updatedIssues.filter((item) => item !== issue);
      }

      return {
        ...prev,
        issues_detected: removeDuplicates(updatedIssues),
      };
    });
  };

  // Format issue detected for display
  const getIssueDetectedText = (issues) => {
    return issues && issues.length > 0 ? issues.join(", ") : "None";
  };

  // Function to save data via API
  const handleSave = async () => {
    try {
      setIsLoading(true);

      // Get document ID from localStorage (Note: this won't work in Claude artifacts)
      // For demo purposes, we'll use a placeholder
      const documentId = 1; // Replace with actual document ID logic

      // Create FormData for file upload
      const formDataToSend = new FormData();
      
      // Append all form fields
      formDataToSend.append('validation_id', formData.validation_id);
      formDataToSend.append('compliance_caseid', formData.compliance_caseid);
      formDataToSend.append('compliance_documenttype', formData.compliance_documenttype);
      formDataToSend.append('ai_compliance_status', formData.ai_compliance_status);
      formDataToSend.append('issues_detected', JSON.stringify(removeDuplicates(formData.issues_detected)));
      formDataToSend.append('mandatory_clause_check', formData.mandatory_clause_check);
      formDataToSend.append('legal_recommendation', formData.legal_recommendation);
      formDataToSend.append('compliance_lawyer_assigned', formData.compliance_lawyer_assigned);
      formDataToSend.append('compliance_notification_sent', formData.compliance_notification_sent);
      formDataToSend.append('final_compliance_status', formData.final_compliance_status);
      
      // Format and append datetime
      const formattedDateTime = formatDateTime(formData.notification_datetime);
      formDataToSend.append('notification_datetime', formattedDateTime);
      
      // Append file if present
      if (formData.compliance_uploaded_document) {
        formDataToSend.append('compliance_uploaded_document', formData.compliance_uploaded_document);
      }

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/update/${documentId}/`,
        {
          method: "PUT",
          body: formDataToSend, // Don't set Content-Type header for FormData
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`HTTP error! status: ${response.status}, details: ${JSON.stringify(errorData)}`);
      }

      const updatedData = await response.json();

      // Update the documents list with the new data
      setTableData((prev) =>
        prev.map((doc) =>
          doc.validation_id === updatedData.validation_id ? updatedData : doc
        )
      );

      showToast("Document updated successfully!", "success");

      // Refresh the documents list
      await fetchDocuments();
    } catch (error) {
      console.error("Error updating document:", error);
      showToast("Error updating document: " + error.message, "error");
    } finally {
      setIsLoading(false);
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

      <h1 className="text-md font-semibold mb-4">Document Validation</h1>

      <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
        {/* First row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-start gap-4 w-1/2">
            <label className="w-40 text-md font-medium text-start">
              Validation ID
            </label>
            <input
              type="text"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
              value={formData.validation_id}
              onChange={(e) =>
                handleInputChange("validation_id", e.target.value)
              }
            />
          </div>

          <div className="flex items-start gap-4 w-1/2">
            <label className="w-40 text-md font-medium text-start">
              Case ID
            </label>
            <input
              type="text"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
              value={formData.compliance_caseid}
              onChange={(e) =>
                handleInputChange("compliance_caseid", e.target.value)
              }
            />
          </div>
        </div>

        {/* Second row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-start gap-4 w-1/2">
            <label className="w-40 text-md font-medium text-start">
              Uploaded Document
            </label>
            <input
              type="file"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
              onChange={handleFileChange}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
          </div>

          <div className="flex items-start gap-4 w-1/2">
            <label className="w-40 text-md font-medium text-start">
              Document Type
            </label>
            <select
              className="h-10 w-full border rounded px-3 bg-white text-sm"
              value={formData.compliance_documenttype}
              onChange={(e) =>
                handleInputChange("compliance_documenttype", e.target.value)
              }
            >
              <option value="">Select</option>
              <option value="NDA">NDA</option>
              <option value="Contract">Contract</option>
              <option value="Agreement">Agreement</option>
              <option value="Policy">Policy</option>
            </select>
          </div>
        </div>

        {/* AI Compliance Status */}
        <div className="flex items-center gap-4 mt-2">
          <label className="w-40 text-md font-medium text-start">
            AI Compliance Status
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.ai_compliance_status === true}
                onChange={() =>
                  handleBooleanChange("ai_compliance_status", true)
                }
              />
              <span className="text-sm">Yes</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.ai_compliance_status === false}
                onChange={() =>
                  handleBooleanChange("ai_compliance_status", false)
                }
              />
              <span className="text-sm">No</span>
            </div>
          </div>
        </div>

        {/* Issue Detected */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium text-start">
            Issue Detected
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={formData.issues_detected.includes("Missing Signature")}
                onChange={(e) =>
                  handleIssueDetectedChange(
                    "Missing Signature",
                    e.target.checked
                  )
                }
              />
              <span className="text-sm">Missing Signature</span>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={formData.issues_detected.includes("Stamp Not Visible")}
                onChange={(e) =>
                  handleIssueDetectedChange(
                    "Stamp Not Visible",
                    e.target.checked
                  )
                }
              />
              <span className="text-sm">Stamp Not Visible</span>
            </div>
          </div>
        </div>

        {/* Mandatory Clause Check */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium text-start">
            Mandatory Clause Check
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.mandatory_clause_check === true}
                onChange={() =>
                  handleBooleanChange("mandatory_clause_check", true)
                }
              />
              <span className="text-sm">Yes</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.mandatory_clause_check === false}
                onChange={() =>
                  handleBooleanChange("mandatory_clause_check", false)
                }
              />
              <span className="text-sm">No</span>
            </div>
          </div>
        </div>

        {/* Legal Recommendation */}
        <div className="flex items-start gap-4">
          <label className="w-40 text-md font-medium text-start">
            Legal Recommendation
          </label>
          <textarea
            rows={5}
            className="w-full border bg-white rounded px-3 py-2 text-sm resize-none"
            value={formData.legal_recommendation}
            onChange={(e) =>
              handleInputChange("legal_recommendation", e.target.value)
            }
          />
        </div>

        {/* Lawyer Assigned */}
        <div className="flex items-start gap-4">
          <label className="w-40 text-md font-medium text-start">
            Lawyer Assigned
          </label>
          <select
            className="h-10 w-full border rounded px-3 bg-white text-sm"
            value={formData.compliance_lawyer_assigned}
            onChange={(e) =>
              handleInputChange("compliance_lawyer_assigned", e.target.value)
            }
          >
            <option value="">Select</option>
            <option value="Advocate Verma">Advocate Verma</option>
            <option value="John Doe">John Doe</option>
            <option value="Jane Smith">Jane Smith</option>
            <option value="Robert Johnson">Robert Johnson</option>
          </select>
        </div>

        {/* Notification Sent */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium text-start">
            Notification Sent
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.compliance_notification_sent === true}
                onChange={() =>
                  handleBooleanChange("compliance_notification_sent", true)
                }
              />
              <span className="text-sm">Yes</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.compliance_notification_sent === false}
                onChange={() =>
                  handleBooleanChange("compliance_notification_sent", false)
                }
              />
              <span className="text-sm">No</span>
            </div>
          </div>
        </div>

        {/* Notification Date & Time */}
        <div className="flex items-start gap-4">
          <label className="w-40 text-md font-medium text-start">
            Notification Date & Time
          </label>
          <input
            type="datetime-local"
            className="h-10 w-full border rounded px-3 bg-white text-sm"
            value={formData.notification_datetime}
            onChange={(e) =>
              handleInputChange("notification_datetime", e.target.value)
            }
          />
        </div>

        {/* Final Compliance Check */}
        <div className="flex items-start gap-4">
          <label className="w-40 text-md font-medium text-start">
            Final Compliance Status
          </label>
          <div className="relative w-full">
            <select
              className="h-10 w-full border rounded px-3 bg-white text-sm"
              value={formData.final_compliance_status}
              onChange={(e) =>
                handleInputChange("final_compliance_status", e.target.value)
              }
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <option value="">Select</option>
              <option value="Compliant">Compliant</option>
              <option value="Non-Compliant">Non-Compliant</option>
              <option value="Pending">Pending</option>
            </select>

            {/* Dropdown Menu */}
            {showDropdown && (
              <div className="absolute right-0 mt-1 w-40 bg-white shadow-lg rounded-md z-10 border border-gray-200">
                <div className="py-1">
                  <div
                    className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      handleInputChange("final_compliance_status", "Compliant");
                      setShowDropdown(false);
                    }}
                  >
                    Compliant
                  </div>
                  <div
                    className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      handleInputChange(
                        "final_compliance_status",
                        "Non-Compliant"
                      );
                      setShowDropdown(false);
                    }}
                  >
                    Non-Compliant
                  </div>
                  <div
                    className="px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      handleInputChange("final_compliance_status", "Pending");
                      setShowDropdown(false);
                    }}
                  >
                    Pending
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
          onClick={onPrevious}
        >
          Previous
        </button>
        <button
          className="bg-[#294254] text-white px-6 py-2 rounded-md hover:bg-[#1e333f] disabled:opacity-50"
          onClick={handleSave}
          disabled={isLoading}
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
          onClick={onNext}
        >
          Next
        </button>
      </div>

      {/* Table */}
      <div className="mt-10 overflow-x-auto">
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-2">Loading...</span>
          </div>
          
        )}

        <table className="w-full border-collapse bg-white text-sm">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Validation ID
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Case ID
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Document Type
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                AI Compliance Status
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Issue Detected
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Mandatory Clause Check
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Legal Recommendation
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Lawyer Assigned
              </th>
              <th className="border border-gray-300 px-4 py-2 text-left font-medium">
                Final Status
              </th>
            </tr>
          </thead>
          <tbody>
            {tableData.length === 0 ? (
              <tr>
                <td
                  colSpan="9"
                  className="border border-gray-300 px-4 py-8 text-center text-gray-500"
                >
                  No documents found
                </td>
              </tr>
            ) : (
              tableData.map((row, index) => (
                <tr key={index}>
                  <td className="border border-gray-300 px-4 py-2">
                    {row.validation_id || ""}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {row.compliance_caseid || ""}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {row.compliance_documenttype || ""}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span
                      className={`inline-flex items-center ${
                        row.ai_compliance_status
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {row.ai_compliance_status
                        ? " Compliant"
                        : " Non-Compliant"}
                    </span>
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {getIssueDetectedText(row.issues_detected)}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span
                      className={`inline-flex items-center ${
                        row.mandatory_clause_check
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {row.mandatory_clause_check ? " Passed" : " Failed"}
                    </span>
                  </td>
                  <td
                    className="border border-gray-300 px-4 py-2 max-w-xs truncate"
                    title={row.legal_recommendation}
                  >
                    {row.legal_recommendation
                      ? row.legal_recommendation.substring(0, 50) + "..."
                      : ""}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {row.compliance_lawyer_assigned || ""}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <span
                      className={`inline-block px-2 py-1 rounded-full text-xs ${
                        row.final_compliance_status === "Compliant"
                          ? "bg-green-100 text-green-800"
                          : row.final_compliance_status === "Non-Compliant"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {row.final_compliance_status || "Not Set"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CompileCheck;