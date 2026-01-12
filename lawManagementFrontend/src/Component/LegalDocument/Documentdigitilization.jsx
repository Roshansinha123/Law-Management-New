// import React, { useState, useEffect } from "react";
// import { Search, SlidersHorizontal, CalendarDays } from "lucide-react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";

// const DocumentDigitalization = ({ onNext }) => {
//   const [searchText, setSearchText] = useState("");
//   const [clients, setClients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [filteredClients, setFilteredClients] = useState([]);
//   const [showClientDropdown, setShowClientDropdown] = useState(false);
//   const [showToast, setShowToast] = useState(false);
//   const [toastMessage, setToastMessage] = useState("");
//   const [toastType, setToastType] = useState("success"); // success, error, info

//   const [formData, setFormData] = useState({
//     document_id: "",
//     document_type: "",
//     client_name: "",
//     client_id: "",
//     case_number: "",
//     case_id: "",
//     upload_date: "",
//     document_upload: null,
//     scanned_by: "",
//     linked_case_id: "",
//     lawyer_assigned: "",
//     court_name: "",
//     opposing_party_name: "",
//   });

//   const [textExtraction, setTextExtraction] = useState({
//     extracted_text: "",
//     keywords: "",
//     document_summary: "",
//     entities_recognized: "",
//   });

//   const [fileData, setFileData] = useState([
//     {
//       original_file: "",
//       ocr_processed_file: "",
//       selected_format: "PDF",
//     },
//   ]);

//   const location = useLocation();
//   const legalDocumentData = location.state?.legalDocumentData || {};

//   // Toast display function
//   const displayToast = (message, type = "success") => {
//     setToastMessage(message);
//     setToastType(type);
//     setShowToast(true);
//     setTimeout(() => {
//       setShowToast(false);
//     }, 3000);
//   };

//   // Store ID in localStorage
//   const storeIdInLocalStorage = (id) => {
//     try {
//       localStorage.setItem("documentId", JSON.stringify({ id: id }));
//       displayToast(`Document ID ${id} stored successfully!`, "success");
//     } catch (error) {
//       console.error("Error storing ID in localStorage:", error);
//       displayToast("Failed to store document ID", "error");
//     }
//   };

//   // Load ID from localStorage on component mount
//   useEffect(() => {
//     try {
//       const storedIdData = localStorage.getItem("documentId");
//       if (storedIdData) {
//         const parsedData = JSON.parse(storedIdData);
//         console.log("Loaded ID from localStorage:", parsedData.id);
//         // You can use this ID as needed in your component
//       }
//     } catch (error) {
//       console.error("Error loading ID from localStorage:", error);
//     }
//   }, []);

//   // Fetch client list on component mount
//   useEffect(() => {
//     const fetchClients = async () => {
//       try {
//         const response = await fetch(
//           `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
//         );

//         if (!response.ok) throw new Error("Failed to fetch clients.");
//         const responseData = await response.json();

//         // Handle both possible API response formats (direct array or data.results)
//         let clientsData;
//         if (Array.isArray(responseData)) {
//           clientsData = responseData;
//         } else if (responseData.data && Array.isArray(responseData.data)) {
//           clientsData = responseData.data;
//         } else if (
//           responseData.results &&
//           Array.isArray(responseData.results)
//         ) {
//           clientsData = responseData.results;
//         } else {
//           clientsData = [];
//           console.error("Unexpected API response format:", responseData);
//         }

//         console.log("Clients data fetched:", clientsData);
//         setClients(clientsData);
//         displayToast("Clients loaded successfully!", "info");
//       } catch (err) {
//         console.error("Error fetching clients:", err);
//         setError(err.message);
//         displayToast("Failed to load clients", "error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchClients();
//   }, []);

//   // Filter clients based on search text
//   useEffect(() => {
//     if (searchText.trim()) {
//       const filtered = clients.filter((client) => {
//         // Get the actual client data, handling both direct data and nested data format
//         const data = client.data || client;

//         return (
//           data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.created_at?.includes(searchText) ||
//           data.date_created?.includes(searchText)
//         );
//       });
//       setFilteredClients(filtered);
//       setShowClientDropdown(filtered.length > 0);
//     } else {
//       setFilteredClients([]);
//       setShowClientDropdown(false);
//     }
//   }, [searchText, clients]);

//   // Handle client selection and fetch details
//   const handleSelectClient = async (caseId) => {
//     try {
//       setLoading(true);
//       displayToast("Loading client details...", "info");

//       // Direct API call using fetch with exact case_id
//       const response = await fetch(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
//       );

//       if (!response.ok) {
//         throw new Error(
//           `Failed to fetch client details. Status: ${response.status}`
//         );
//       }

//       const responseData = await response.json();
//       // Extract client data from the response
//       // Check if we have records array with at least one item
//       if (responseData.records && responseData.records.length > 0) {
//         const clientRecord = responseData.records[0];

//         // Auto-fill form with client data
//         setFormData((prev) => ({
//           ...prev,
//           client_id: clientRecord.client_id || "",
//           client_name: clientRecord.client_name || "",
//           case_id: responseData.case_id || clientRecord.case_id || "",
//           case_number: responseData.case_id || clientRecord.case_id || "",
//           court_name: clientRecord.court_type || "",
//           opposing_party_name: clientRecord.opponent_name || "",
//           lawyer_assigned:
//             clientRecord.lawyer_name || clientRecord.assigned_advocate || "",
//         }));

//         // Auto-fill text extraction data if available
//         setTextExtraction((prev) => ({
//           ...prev,
//           document_summary: clientRecord.case_description || "",
//           entities_recognized: clientRecord.client_name || "",
//         }));

//         displayToast("Client details loaded successfully!", "success");
//       } else {
//         console.error("No records found in API response");
//         setError("No client records found for this case ID.");
//         displayToast("No client records found for this case ID", "error");
//       }

//       setShowClientDropdown(false);
//     } catch (err) {
//       console.error("Error fetching client:", err);
//       setError(`Error fetching client data: ${err.message}`);
//       displayToast(`Error fetching client data: ${err.message}`, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "document_upload" && files && files.length > 0) {
//       setFormData({
//         ...formData,
//         [name]: files[0],
//       });
//       displayToast("File uploaded successfully!", "success");
//     } else {
//       setFormData({
//         ...formData,
//         [name]: value,
//       });
//     }
//   };

//   const handleTextExtractionChange = (e) => {
//     const { name, value } = e.target;
//     setTextExtraction({
//       ...textExtraction,
//       [name]: value,
//     });
//   };

//   const handleFormatChange = (index, newFormat) => {
//     const updated = [...fileData];
//     updated[index].selected_format = newFormat;
//     setFileData(updated);
//     displayToast(`Format changed to ${newFormat}`, "info");
//   };

//   const handleFileChange = (index, type, file) => {
//     const updated = [...fileData];
//     updated[index][type] = file;
//     setFileData(updated);
//     displayToast(`${type} file uploaded successfully!`, "success");
//   };

//   const handleShare = (type, file) => {
//     const message = `Sharing ${
//       file?.ocr_processed_file?.name || "OCR File"
//     } as ${file.selected_format}`;
//     if (type === "whatsapp") {
//       window.open(
//         `https://wa.me/?text=${encodeURIComponent(message)}`,
//         "_blank"
//       );
//       displayToast("Shared via WhatsApp!", "success");
//     } else if (type === "email") {
//       window.open(
//         `mailto:?subject=Document Share&body=${encodeURIComponent(message)}`,
//         "_blank"
//       );
//       displayToast("Shared via Email!", "success");
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       setLoading(true);
//       displayToast("Submitting document...", "info");

//       const submissionData = new FormData();

//       // Append legalDocumentData from navigation state
//       Object.entries(legalDocumentData).forEach(([key, value]) => {
//         if (value !== null && value !== undefined) {
//           submissionData.append(key, value);
//         }
//       });

//       // Append form data
//       Object.entries(formData).forEach(([key, value]) => {
//         if (value !== null && value !== undefined) {
//           submissionData.append(key, value);
//         }
//       });

//       // Append text extraction data
//       Object.entries(textExtraction).forEach(([key, value]) => {
//         if (value !== null && value !== undefined) {
//           submissionData.append(key, value);
//         }
//       });

//       // Append file data
//       fileData.forEach((file, index) => {
//         if (file.original_file) {
//           submissionData.append(`original_file_${index}`, file.original_file);
//         }
//         if (file.ocr_processed_file) {
//           submissionData.append(
//             `ocr_processed_file_${index}`,
//             file.ocr_processed_file
//           );
//         }
//         submissionData.append(`selected_format_${index}`, file.selected_format);
//       });

//       // For demonstration, log entries
//       for (let pair of submissionData.entries()) {
//         console.log(`${pair[0]}:`, pair[1]);
//       }

//       // Send data to backend with proper headers for multipart/form-data
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/create/`,
//         submissionData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       console.log("Submission successful:", response.data);

//       // Store the ID (assuming the response contains an ID)
//       const documentId = response.data.id || 1; // Default to 1 if no ID in response
//       storeIdInLocalStorage(documentId);

//       displayToast("Document uploaded successfully!", "success");
//     } catch (err) {
//       console.error("Submission error:", err);
//       setError(`Submission failed: ${err.message}`);
//       displayToast("Failed to upload document. Please try again.", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Get toast background color based on type
//   const getToastBgColor = () => {
//     switch (toastType) {
//       case "success":
//         return "bg-green-500";
//       case "error":
//         return "bg-red-500";
//       case "info":
//         return "bg-blue-500";
//       default:
//         return "bg-green-500";
//     }
//   };

//   return (
//     <div className="p-4 md:p-8 min-h-screen rounded-lg ">
//       {/* Toast Notification */}
//       {showToast && (
//         <div
//           className={`fixed top-4 right-4 ${getToastBgColor()} text-white px-6 py-3 rounded-md shadow-lg z-50 transition-all duration-300 transform`}
//         >
//           <div className="flex items-center space-x-2">
//             <span>{toastMessage}</span>
//             <button
//               onClick={() => setShowToast(false)}
//               className="ml-4 text-white hover:text-gray-200"
//             >
//               ×
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Section Title */}
//       <h1 className="text-md font-semibold mb-4">
//         Document Digitization & Search
//       </h1>

//       {/* Search Bar */}
//       <div className="flex items-center mb-6 gap-2 max-w-md w-full">
//         <div className="relative w-full">
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
//           <input
//             id="searchText"
//             type="text"
//             placeholder="Search by ID, Name, Case Number, or Date"
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
//           />
//           <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

//           {/* Client Dropdown */}
//           {showClientDropdown && (
//             <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
//               {filteredClients.map((client) => {
//                 // Handle both direct data and nested data format
//                 const data = client.data || client;

//                 return (
//                   <div
//                     key={data.case_id || data.id}
//                     className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                     onClick={() => handleSelectClient(data.case_id)}
//                   >
//                     <div className="font-medium">{data.client_name}</div>
//                     <div className="text-sm text-gray-600">
//                       Client ID: {data.client_id} | Case ID:{" "}
//                       {data.case_id || "N/A"}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {loading && <div className="mb-4 text-blue-500">Loading...</div>}
//       {error && <div className="mb-4 text-red-500">{error}</div>}

//       {/* Basic Document Information */}
//       <h3 className="font-semibold mb-4">Basic Document Information</h3>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//         <div>
//           <label className="block text-sm mb-1">Document ID</label>
//           <input
//             type="text"
//             name="document_id"
//             value={formData.document_id}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Document ID"
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Case Number</label>
//           <input
//             type="text"
//             name="case_number"
//             value={formData.case_id}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Case Number"
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Client Name</label>
//           <input
//             type="text"
//             name="client_name"
//             value={formData.client_name}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Client Name"
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Client ID</label>
//           <input
//             type="text"
//             name="client_id"
//             value={formData.client_id}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Client ID"
//             readOnly
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Document Type</label>
//           <input
//             type="text"
//             name="document_type"
//             value={formData.document_type}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Document Type"
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Document Upload</label>
//           <input
//             type="file"
//             name="document_upload"
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
//           />
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Upload Date</label>
//           <div className="relative">
//             <input
//               type="date"
//               name="upload_date"
//               value={formData.upload_date}
//               onChange={handleChange}
//               className="w-full border px-3 py-2 rounded-md bg-white"
//             />
//           </div>
//         </div>
//         <div>
//           <label className="block text-sm mb-1">Scanned By</label>
//           <input
//             type="text"
//             name="scanned_by"
//             value={formData.scanned_by}
//             onChange={handleChange}
//             className="w-full border px-3 py-2 rounded-md bg-white"
//             placeholder="Enter Name"
//           />
//         </div>
//       </div>


//       <div className="mt-5 flex items-center justify-center ">
//         <button className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65]  px-6 py-2 rounded-md border">
//           Upload
//         </button>
//       </div>

//       {/* Text Extraction Details */}
//       <div className="p-4 md:p-6 mt-6">
//         <h3 className="text-lg font-semibold mb-4">Text Extraction Details</h3>

//         {/* Specific Assignment */}
//         <div className="mb-4">
//           <label className="block text-md font-medium mb-1">
//             Specific Assignment
//           </label>
//           <textarea
//             rows={5}
//             className="w-full md:w-[40vw] border bg-white rounded-md p-3 resize-none text-sm"
//             placeholder="From backend specific assignment"
//             name="extracted_text"
//             value={textExtraction.extracted_text}
//             onChange={handleTextExtractionChange}
//           />
//         </div>

//         {/* Keywords */}
//         <div className="mb-4">
//           <label className="block text-md font-medium mb-1">Keywords</label>
//           <input
//             type="text"
//             name="keywords"
//             value={textExtraction.keywords}
//             onChange={handleTextExtractionChange}
//             className="w-full md:w-[40vw] border rounded-md p-2 text-sm bg-white"
//             placeholder="From backend keywords"
//           />
//         </div>

//         {/* Document Summary */}
//         <div>
//           <label className="block text-md font-medium mb-1">
//             Document Summary
//           </label>
//           <textarea
//             rows={5}
//             className="w-full border bg-white rounded-md p-3 resize-none text-sm"
//             placeholder="From backend summary"
//             name="document_summary"
//             value={textExtraction.document_summary}
//             onChange={handleTextExtractionChange}
//           />
//         </div>
//       </div>

//       {/* Entities Recognized */}
//       <h3 className="text-lg font-semibold mb-4">Entities Recognized</h3>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 mb-6">
//         <div>
//           <label className="block text-sm font-medium mb-1">Client Name</label>
//           <input
//             type="text"
//             name="entities_recognized"
//             value={textExtraction.entities_recognized}
//             onChange={handleTextExtractionChange}
//             placeholder="Enter Client Name"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">Date</label>
//           <input
//             type="date"
//             name="upload_date"
//             value={formData.upload_date}
//             onChange={handleChange}
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">Case Number</label>
//           <input
//             type="text"
//             name="case_number"
//             value={formData.case_id}
//             onChange={handleChange}
//             placeholder="Enter Case Number"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Opponent Details
//           </label>
//           <input
//             type="text"
//             name="opposing_party_details"
//             onChange={handleChange}
//             placeholder="Enter Opponent Details"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//       </div>

//       {/* Case & Legal Reference Linkage */}
//       <h3 className="text-lg font-semibold mb-4">
//         Case & Legal Reference Linkage
//       </h3>
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Linked Case ID
//           </label>
//           <input
//             type="text"
//             name="linked_case_id"
//             value={formData.linked_case_id}
//             onChange={handleChange}
//             placeholder="Enter Linked Case ID"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Lawyer Assigned
//           </label>
//           <input
//             type="text"
//             name="lawyer_assigned"
//             value={formData.lawyer_assigned}
//             onChange={handleChange}
//             placeholder="Enter Assigned Lawyer"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">Court Name</label>
//           <input
//             type="text"
//             name="court_name"
//             value={formData.court_name}
//             onChange={handleChange}
//             placeholder="Enter Court Name"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Opposing Party Name
//           </label>
//           <input
//             type="text"
//             name="opposing_party_name"
//             value={formData.opposing_party_name}
//             onChange={handleChange}
//             placeholder="Enter Opposing Party Name"
//             className="w-full border rounded-md p-2 text-sm bg-white"
//           />
//         </div>
//       </div>

//       {/* File Storage & Export Fields */}
//       <div className="bg-gray-100 text-gray-900 p-4 sm:p-6 flex justify-center items-start mt-6">
//         <div className="w-full max-w-6xl">
//           <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-md overflow-x-auto">
//             <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center text-gray-800">
//               File Storage & Export Fields
//             </h3>

//             <div className="overflow-x-auto">
//               <table className="min-w-full border border-gray-300 text-sm text-left">
//                 <thead className="bg-gray-100">
//                   <tr>
//                     <th className="border px-4 py-2">Original File</th>
//                     <th className="border px-4 py-2">OCR Processed File</th>
//                     <th className="border px-4 py-2">Download Format</th>
//                     <th className="border px-4 py-2">Share Document</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {fileData.map((file, index) => (
//                     <tr key={index}>
//                       <td className="bg-white border px-4 py-2">
//                         <label className="cursor-pointer underline text-gray-900">
//                           {file.original_file?.name || "Upload Original File"}
//                           <input
//                             type="file"
//                             accept=".png,.jpg,.jpeg"
//                             className="hidden"
//                             onChange={(e) =>
//                               handleFileChange(
//                                 index,
//                                 "original_file",
//                                 e.target.files[0]
//                               )
//                             }
//                           />
//                         </label>
//                       </td>
//                       <td className="bg-white border px-4 py-2">
//                         <label className="cursor-pointer underline text-gray-900">
//                           {file.ocr_processed_file?.name || "Upload OCR PDF"}
//                           <input
//                             type="file"
//                             accept=".pdf"
//                             className="hidden"
//                             onChange={(e) =>
//                               handleFileChange(
//                                 index,
//                                 "ocr_processed_file",
//                                 e.target.files[0]
//                               )
//                             }
//                           />
//                         </label>
//                       </td>
//                       <td className="bg-white border px-4 py-2">
//                         <select
//                           value={file.selected_format}
//                           onChange={(e) =>
//                             handleFormatChange(index, e.target.value)
//                           }
//                           className="border border-gray-300 rounded-md p-1 w-full"
//                         >
//                           <option value="PDF">PDF</option>
//                           <option value="DOCX">DOCX</option>
//                           <option value="TXT">TXT</option>
//                         </select>
//                       </td>
//                       <td className="bg-white border px-4 py-2">
//                         <select
//                           onChange={(e) => handleShare(e.target.value, file)}
//                           className="border border-gray-300 rounded-md p-1 w-full"
//                         >
//                           <option>Select Here</option>
//                           <option value="email">Email</option>
//                           <option value="whatsapp">WhatsApp</option>
//                         </select>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="flex justify-center gap-4 mt-6">
//         <button
//           onClick={handleSubmit}
//           className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65]  px-6 py-2 rounded-md border"
//           disabled={loading}
//         >
//           {loading ? "Saving..." : "Save"}
//         </button>
//         <button
//           className="border border-gray-400 px-6 py-2 rounded-md bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] "
//           onClick={onNext}
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DocumentDigitalization;

import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, CalendarDays } from "lucide-react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const DocumentDigitalization = ({ onNext }) => {
  const [searchText, setSearchText] = useState("");
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success"); // success, error, info
  const [uploadedDocumentId, setUploadedDocumentId] = useState(null); // Store document ID from upload
  const [hasUploaded, setHasUploaded] = useState(false); // Track if document has been uploaded
  const [isSearching, setIsSearching] = useState(false); // Track auto-search state

  const [formData, setFormData] = useState({
    document_id: "",
    document_type: "",
    client_name: "",
    client_id: "",
    case_number: "",
    case_id: "",
    upload_date: "",
    upload_document: "",
    scanned_by: "",
    linked_case_id: "",
    lawyer_assigned: "",
    court_name: "",
    opposing_party_name: "",
  });

  const [textExtraction, setTextExtraction] = useState({
    extracted_text: "",
    keywords: "",
    document_summary: "",
    entities_recognized: "",
  });

  const [fileData, setFileData] = useState([
    {
      original_file: "",
      ocr_processed_file: "",
      selected_format: "PDF",
    },
  ]);

  const location = useLocation();
  const legalDocumentData = location.state?.legalDocumentData || {};

  // Toast display function
  const displayToast = (message, type = "success") => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  // Load data from localStorage on component mount
  useEffect(() => {
    const loadData = () => {
      try {
        const savedData = localStorage.getItem("documentUploadData");
        if (savedData) {
          const parsedData = JSON.parse(savedData);
          setFormData(parsedData.formData || formData);
          setTextExtraction(parsedData.textExtraction || textExtraction);
          setFileData(parsedData.fileData || fileData);
          if (parsedData.documentId) {
            setUploadedDocumentId(parsedData.documentId);
            setHasUploaded(true);
          }
          displayToast("Loaded saved document data", "info");
        }
      } catch (error) {
        console.error("Error parsing saved data:", error);
        displayToast("Failed to load saved data", "error");
      }
    };
    loadData();
  }, []);

  // Fetch client list on component mount
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
        );

        if (!response.ok) throw new Error("Failed to fetch clients.");
        const responseData = await response.json();

        // Handle both possible API response formats (direct array or data.results)
        let clientsData;
        if (Array.isArray(responseData)) {
          clientsData = responseData;
        } else if (responseData.data && Array.isArray(responseData.data)) {
          clientsData = responseData.data;
        } else if (
          responseData.results &&
          Array.isArray(responseData.results)
        ) {
          clientsData = responseData.results;
        } else {
          clientsData = [];
          console.error("Unexpected API response format:", responseData);
        }

        console.log("Clients data fetched:", clientsData);
        setClients(clientsData);
      } catch (err) {
        console.error("Error fetching clients:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  // Filter clients based on search text
  useEffect(() => {
    if (searchText.trim()) {
      const filtered = clients.filter((client) => {
        // Get the actual client data, handling both direct data and nested data format
        const data = client.data || client;

        return (
          data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.created_at?.includes(searchText) ||
          data.date_created?.includes(searchText)
        );
      });
      setFilteredClients(filtered);
      setShowClientDropdown(filtered.length > 0);
    } else {
      setFilteredClients([]);
      setShowClientDropdown(false);
    }
  }, [searchText, clients]);

  // Handle client selection and fetch details
  const handleSelectClient = async (caseId) => {
    try {
      setLoading(true);
      displayToast("Loading client details...", "info");

      // Direct API call using fetch with exact case_id
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch client details. Status: ${response.status}`
        );
      }

      const responseData = await response.json();
      // Extract client data from the response
      // Check if we have records array with at least one item
      if (responseData.records && responseData.records.length > 0) {
        const clientRecord = responseData.records[0];

        // Auto-fill form with client data
        setFormData((prev) => ({
          ...prev,
          client_id: clientRecord.client_id || "",
          client_name: clientRecord.client_name || "",
          case_id: responseData.case_id || clientRecord.case_id || "",
          case_number: responseData.case_id || clientRecord.case_id || "",
          court_name: clientRecord.court_type || "",
          opposing_party_name: clientRecord.opponent_name || "",
          lawyer_assigned:
            clientRecord.lawyer_name || clientRecord.assigned_advocate || "",
        }));

        // Auto-fill text extraction data if available
        setTextExtraction((prev) => ({
          ...prev,
          document_summary: clientRecord.case_description || "",
          entities_recognized: clientRecord.client_name || "",
        }));
      } else {
        console.error("No records found in API response");
        setError("No client records found for this case ID.");
      }

      setShowClientDropdown(false);
    } catch (err) {
      console.error("Error fetching client:", err);
      setError(`Error fetching client data: ${err.message}`);
      displayToast(`Error fetching client data: ${err.message}`, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "upload_document" && files && files.length > 0) {
      setFormData({
        ...formData,
        [name]: files[0],
      });
      displayToast("File selected successfully!", "success");
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleTextExtractionChange = (e) => {
    const { name, value } = e.target;
    setTextExtraction({
      ...textExtraction,
      [name]: value,
    });
  };

  const handleFormatChange = (index, newFormat) => {
    const updated = [...fileData];
    updated[index].selected_format = newFormat;
    setFileData(updated);
    displayToast(`Format changed to ${newFormat}`, "info");
  };

  const handleFileChange = (index, type, file) => {
    const updated = [...fileData];
    updated[index][type] = file;
    setFileData(updated);
    displayToast(`${type} file uploaded successfully!`, "success");
  };

  const handleShare = (type, file) => {
    const message = `Sharing ${
      file?.ocr_processed_file?.name || "OCR File"
    } as ${file.selected_format}`;
    if (type === "whatsapp") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(message)}`,
        "_blank"
      );
      displayToast("Shared via WhatsApp!", "success");
    } else if (type === "email") {
      window.open(
        `mailto:?subject=Document Share&body=${encodeURIComponent(message)}`,
        "_blank"
      );
      displayToast("Shared via Email!", "success");
    }
  };

  // Handle Upload button - First API call (Upload API)
  const handleUpload = async () => {
    // Validate required fields for upload
    if (
      !formData.document_id ||
      !formData.document_type ||
      !formData.client_name ||
      !formData.client_id ||
      !formData.case_number ||
      !formData.upload_date ||
      !formData.scanned_by ||
      !formData.upload_document
    ) {
      displayToast("Please fill all required fields before uploading", "error");
      return;
    }

    try {
      setLoading(true);
      displayToast("Uploading document...", "info");

      // Prepare form data for upload API
      const uploadData = new FormData();

      // Add fields for upload (first 8 fields)
      uploadData.append("document_id", formData.document_id);
      uploadData.append("document_type", formData.document_type);
      uploadData.append("client_name", formData.client_name);
      uploadData.append("client_id", formData.client_id);
      uploadData.append("case_number", formData.case_number);
      uploadData.append("case_id", formData.case_id);
      uploadData.append("upload_date", formData.upload_date);
      uploadData.append("scanned_by", formData.scanned_by);

      // Add document file
      if (formData.upload_document) {
        uploadData.append("upload_document", formData.upload_document);
      }

      // Add legalDocumentData from navigation state if available
      Object.entries(legalDocumentData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          uploadData.append(key, value);
        }
      });

      // Call upload API
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/upload-legal-documents/`,
        uploadData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload successful:", response.data);

      // Store the document ID from response
      const documentId = response.data.data?.document_id;
      console.log("iddd", documentId);
      setUploadedDocumentId(documentId);
      setHasUploaded(true);

      // Save document ID to localStorage
      localStorage.setItem("documentUploadId", documentId.toString());

      // Save current form data to localStorage
      // const dataToStore = {
      //   formData,
      //   textExtraction,
      //   fileData,
      //   documentId,
      //   timestamp: new Date().toISOString(),
      // };
      // localStorage.setItem("documentUploadData", JSON.stringify(dataToStore));

      displayToast(
        "Document uploaded successfully! Fetching details...",
        "success"
      );

      // Automatically fetch document details after successful upload
      await handleAutoFetchDocumentDetails(documentId);
    } catch (err) {
      console.error("Upload error:", err);
      setError(`Upload failed: ${err.message}`);
      displayToast("Failed to upload document. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch document details using get-by-id API
  const handleAutoFetchDocumentDetails = async (docId = null) => {
    try {
      setIsSearching(true);
      displayToast("Fetching document details...", "info");

      // Get document ID from parameter, state, or localStorage
      let documentId = docId || uploadedDocumentId;

      if (!documentId) {
        const savedId = localStorage.getItem("documentUploadId");
        if (savedId) {
          documentId = savedId;
        }
      }

      if (!documentId) {
        displayToast(
          "Document ID not found. Please upload document first.",
          "error"
        );
        return;
      }

      // GET request to fetch document details by ID using axios
      const response = await axios.get(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/client/get-legal-document/${documentId}/`
      );

      console.log("Document details response:", response.data);

      // Handle the axios response (response.data contains the actual data)
      const documentData = response.data;

      // Handle different response formats
      let data;
      if (documentData.data) {
        data = documentData.data;
      } else if (documentData.results && documentData.results.length > 0) {
        data = documentData.results[0];
      } else {
        data = documentData;
      }

      console.log("Processed document data:", data);

      // Auto-fill text extraction data with API response
      setTextExtraction((prev) => ({
        ...prev,
        extracted_text: data.extracted_text || "",
        keywords: data.keywords || "",
        document_summary: data.document_summary || "",
        entities_recognized: data.entities_recognized || data.client_name || "",
      }));

      // Also update form data if available in response
      setFormData((prev) => ({
        ...prev,
        client_name: data.client_name || prev.client_name,
        case_id: data.case_id || prev.case_id,
        document_type: data.document_type || prev.document_type,
        court_name: data.court_name || prev.court_name,
        opposing_party_name:
          data.opposing_party_name || prev.opposing_party_name,
        lawyer_assigned: data.lawyer_assigned || prev.lawyer_assigned,
        linked_case_id: data.linked_case_id || prev.linked_case_id,
        upload_date: data.upload_date || prev.upload_date,
        scanned_by: data.scanned_by || prev.scanned_by,
      }));

      displayToast("Document details loaded successfully!", "success");
    } catch (err) {
      console.error("Error fetching document details:", err);
      displayToast(
        `Error fetching document details: ${
          err.response?.data?.message || err.message
        }`,
        "error"
      );
    } finally {
      setIsSearching(false);
    }
  };

  // Handle Save button - Create API call to save all data
  const handleSubmit = async () => {
    // Validate that document has been uploaded first
    if (!hasUploaded || !uploadedDocumentId) {
      displayToast("Please upload document first!", "error");
      return;
    }

    // Validate required fields
    if (!formData.client_name || !formData.document_type) {
      displayToast("Please fill in required fields", "error");
      return;
    }

    try {
      setLoading(true);
      displayToast("Saving document details...", "info");

      const saveData = new FormData();

      // Add all form data
      Object.entries(formData).forEach(([key, value]) => {
        if (
          value !== null &&
          value !== undefined &&
          key !== "upload_document"
        ) {
          saveData.append(key, value);
        }
      });

      // Add text extraction data
      Object.entries(textExtraction).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          saveData.append(key, value);
        }
      });

      // Add file data
      fileData.forEach((file, index) => {
        if (file.original_file) {
          saveData.append(`original_file_${index}`, file.original_file);
        }
        if (file.ocr_processed_file) {
          saveData.append(
            `ocr_processed_file_${index}`,
            file.ocr_processed_file
          );
        }
        saveData.append(`selected_format_${index}`, file.selected_format);
      });

      // Add legalDocumentData from navigation state
      Object.entries(legalDocumentData).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          saveData.append(key, value);
        }
      });

      // Add uploaded document ID for reference
      saveData.append("uploaded_document_id", uploadedDocumentId);

      // Call create API to save all data
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/create/`,
        saveData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Save successful:", response.data);
      displayToast("Document details saved successfully!", "success");

      // Clear localStorage after successful save
      localStorage.removeItem("documentUploadData");
      localStorage.removeItem("documentUploadId");
      console.log("localStorage cleared after successful save");
    } catch (err) {
      console.error("Save error:", err);
      setError(`Save failed: ${err.message}`);
      displayToast(
        "Failed to save document details. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  // Add button to manually refresh document details (optional)
  const handleManualRefresh = () => {
    handleAutoFetchDocumentDetails();
  };

  // Get toast background color based on type
  const getToastBgColor = () => {
    switch (toastType) {
      case "success":
        return "bg-green-500";
      case "error":
        return "bg-red-500";
      case "info":
        return "bg-blue-500";
      default:
        return "bg-green-500";
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen ">
      {/* Toast Notification */}
      {showToast && (
        <div
          className={`fixed top-4 right-4 ${getToastBgColor()} text-white px-6 py-3 shadow-lg z-50 transition-all duration-300 transform`}
        >
          <div className="flex items-center space-x-2">
            <span>{toastMessage}</span>
            <button
              onClick={() => setShowToast(false)}
              className="ml-4 text-white hover:text-gray-200"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Section Title */}
      <h1 className="text-md font-semibold mb-4">
        Document Digitization & Search
      </h1>

      {/* Search Bar */}
      <div className="flex items-center mb-6 gap-2 max-w-md w-full">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            id="searchText"
            type="text"
            placeholder="Search by ID, Name, Case Number, or Date"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="pl-10 pr-10 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

          {/* Client Dropdown */}
          {showClientDropdown && (
            <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
              {filteredClients.map((client) => {
                // Handle both direct data and nested data format
                const data = client.data || client;

                return (
                  <div
                    key={data.case_id || data.id}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleSelectClient(data.case_id)}
                  >
                    <div className="font-medium">{data.client_name}</div>
                    <div className="text-sm text-gray-600">
                      Client ID: {data.client_id} | Case ID:{" "}
                      {data.case_id || "N/A"}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {loading && <div className="mb-4 text-blue-500">Loading...</div>}
      {error && <div className="mb-4 text-red-500">{error}</div>}

      {/* Show upload status */}
      {hasUploaded && uploadedDocumentId && (
        <div className="mb-4 p-3 bg-green-100 border border-green-300 rounded-md">
          <span className="text-green-700 font-medium">
            Document ID: {uploadedDocumentId} (Document uploaded successfully)
          </span>
        </div>
      )}

      {/* Basic Document Information */}
      <div>
        <h2 className="text-lg font-semibold mb-6">
          Basic Document Information
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Document ID *</label>
              <input
                type="text"
                name="document_id"
                value={formData.document_id}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Document ID"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Client Name *</label>
              <input
                type="text"
                name="client_name"
                value={formData.client_name}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Client Name"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">
                Document Type *
              </label>
              <input
                type="text"
                name="document_type"
                value={formData.document_type}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Document Type"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Upload Date *</label>
              <input
                type="date"
                name="upload_date"
                value={formData.upload_date}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                required
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Case Number *</label>
              <input
                type="text"
                name="case_number"
                value={formData.case_number}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Case Number"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Client ID *</label>
              <input
                type="text"
                name="client_id"
                value={formData.client_id}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Client ID"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">
                Document Upload *
              </label>
              <input
                type="file"
                name="upload_document"
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                required
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Scanned By *</label>
              <input
                type="text"
                name="scanned_by"
                value={formData.scanned_by}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Enter Name"
                required
              />
            </div>
          </div>
        </div>

        {/* Upload Button - First API Call */}
        <div className="mt-5 flex items-center justify-center">
          <button
            onClick={handleUpload}
            className={`px-8 py-3 rounded-md text-sm font-medium transition-colors ${
              loading || isSearching
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-[#2B4B65] hover:bg-[#334c61] text-white"
            }`}
            disabled={loading || isSearching}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Uploading...
              </span>
            ) : (
              "Upload Document"
            )}
          </button>
        </div>
      </div>

      {/* Results Section - Only show after upload */}
      {hasUploaded && (
        <div>
          <hr className="border-gray-300 my-8" />

          {/* Text Extraction Details */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Text Extraction Details</h2>
              {uploadedDocumentId && (
                <button
                  onClick={handleManualRefresh}
                  className="bg-[#2B4B65] hover:bg-[#334c61] text-white px-4 py-2 rounded text-sm"
                  disabled={loading || isSearching}
                >
                  {isSearching ? "Refreshing..." : "Refresh Data"}
                </button>
              )}
            </div>

            <div className="space-y-4">
              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Extracted Text
                </label>
                <textarea
                  rows={5}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                  placeholder="Extracted text will be auto-populated..."
                  name="extracted_text"
                  value={textExtraction.extracted_text}
                  onChange={handleTextExtractionChange}
                  readOnly
                />
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Keywords</label>
                <input
                  type="text"
                  name="keywords"
                  value={textExtraction.keywords}
                  onChange={handleTextExtractionChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  placeholder="Keywords will be auto-populated..."
                  readOnly
                />
              </div>

              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Document Summary
                </label>
                <textarea
                  rows={5}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                  placeholder="Document summary will be auto-populated..."
                  name="document_summary"
                  value={textExtraction.document_summary}
                  onChange={handleTextExtractionChange}
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Entities Recognized */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-6">Entities Recognized</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Client Name</label>
              <input
                type="text"
                name="entities_recognized"
                value={textExtraction.entities_recognized}
                onChange={handleTextExtractionChange}
                placeholder="Enter Client Name"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Date</label>
              <input
                type="date"
                name="upload_date"
                value={formData.upload_date}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Case Number</label>
              <input
                type="text"
                name="case_number"
                value={formData.case_id}
                onChange={handleChange}
                placeholder="Enter Case Number"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Opponent Details
              </label>
              <input
                type="text"
                name="opposing_party_details"
                onChange={handleChange}
                placeholder="Enter Opponent Details"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Case & Legal Reference Linkage */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-6">
          Case & Legal Reference Linkage
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Linked Case ID</label>
              <input
                type="text"
                name="linked_case_id"
                value={formData.linked_case_id}
                onChange={handleChange}
                placeholder="Enter Linked Case ID"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">
                Lawyer Assigned
              </label>
              <input
                type="text"
                name="lawyer_assigned"
                value={formData.lawyer_assigned}
                onChange={handleChange}
                placeholder="Enter Assigned Lawyer"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">Court Name</label>
              <input
                type="text"
                name="court_name"
                value={formData.court_name}
                onChange={handleChange}
                placeholder="Enter Court Name"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            <div className="flex items-center">
              <label className="w-48 text-sm font-medium">
                Opposing Party Name
              </label>
              <input
                type="text"
                name="opposing_party_name"
                value={formData.opposing_party_name}
                onChange={handleChange}
                placeholder="Enter Opposing Party Name"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* File Storage & Export Fields */}
      <div className="bg-gray-100 text-gray-900 p-4 sm:p-6 flex justify-center items-start mt-6">
        <div className="w-full max-w-6xl">
          <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-md overflow-x-auto">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center text-gray-800">
              File Storage & Export Fields
            </h3>

            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300 text-sm text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-4 py-2">Original File</th>
                    <th className="border px-4 py-2">OCR Processed File</th>
                    <th className="border px-4 py-2">Download Format</th>
                    <th className="border px-4 py-2">Share Document</th>
                  </tr>
                </thead>
                <tbody>
                  {fileData.map((file, index) => (
                    <tr key={index}>
                      <td className="bg-white border px-4 py-2">
                        <label className="cursor-pointer underline text-gray-900">
                          {file.original_file?.name || "Upload Original File"}
                          <input
                            type="file"
                            accept=".png,.jpg,.jpeg"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                index,
                                "original_file",
                                e.target.files[0]
                              )
                            }
                          />
                        </label>
                      </td>
                      <td className="bg-white border px-4 py-2">
                        <label className="cursor-pointer underline text-gray-900">
                          {file.ocr_processed_file?.name || "Upload OCR PDF"}
                          <input
                            type="file"
                            accept=".pdf"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                index,
                                "ocr_processed_file",
                                e.target.files[0]
                              )
                            }
                          />
                        </label>
                      </td>
                      <td className="bg-white border px-4 py-2">
                        <select
                          value={file.selected_format}
                          onChange={(e) =>
                            handleFormatChange(index, e.target.value)
                          }
                          className="border border-gray-300 rounded-md p-1 w-full"
                        >
                          <option value="PDF">PDF</option>
                          <option value="DOCX">DOCX</option>
                          <option value="TXT">TXT</option>
                        </select>
                      </td>
                      <td className="bg-white border px-4 py-2">
                        <select
                          onChange={(e) => handleShare(e.target.value, file)}
                          className="border border-gray-300 rounded-md p-1 w-full"
                        >
                          <option>Select Here</option>
                          <option value="email">Email</option>
                          <option value="whatsapp">WhatsApp</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={handleSubmit}
          className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] px-6 py-2 rounded-md border"
          disabled={loading || !uploadedDocumentId}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          className="border border-gray-400 px-6 py-2 rounded-md bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65]"
          onClick={onNext}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DocumentDigitalization;

