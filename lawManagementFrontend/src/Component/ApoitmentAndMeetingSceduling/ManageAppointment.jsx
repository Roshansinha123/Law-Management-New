// import React, { useState, useRef, useEffect } from "react";
// import {
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   Loader2,
// } from "lucide-react";
// import axios from "axios";

// const ManageAppointment = () => {
//   const [search, setSearch] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(null);
//   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
//   const [hearings, setHearings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editData, setEditData] = useState(null);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [viewData, setViewData] = useState(null);
//   const [error, setError] = useState(null);
//   const dropdownRef = useRef(null);

//   const tableHeaders = [
//     "Client Name",
//     "Lawyer Name",
//     "Case ID",
//     "Court Name",
//     "Hearing Date",
//     "Hearing Time",
//     "Case Type",
//     "Hearing Status",
//     "Previous Hearing Date",
//     "Next Hearing Date",
//     "Notification Medium",
//     "Remark",
//     "Hearing Outcome",
//     "Download Link",
//     "Actions"  
//   ];

//   // Fetch all court hearings
//   useEffect(() => {
//     const fetchHearings = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           "http://127.0.0.1:8000/client/list-court-hearings/"
//         );
//         setHearings(response.data);
//         setError(null);
//       } catch (error) {
//         console.error("Error fetching court hearings:", error);
//         setError("Failed to fetch court hearings. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHearings();
//   }, []);

//   // Filter hearings based on search term
//   const filteredHearings = hearings.filter((hearing) => {
//     if (!hearing) return false;
//     const searchTerm = search.toLowerCase();
//     return (
//       (hearing.client_name?.toLowerCase().includes(searchTerm) ||
//       (hearing.lawyer_name?.toLowerCase().includes(searchTerm)) ||
//       (hearing.case_id?.toLowerCase().includes(searchTerm)) ||
//       (hearing.court_name?.toLowerCase().includes(searchTerm))
//     ));
//   });

//   const toggleDropdown = (id, event) => {
//     event.stopPropagation();
//     const rect = event.currentTarget.getBoundingClientRect();
//     const viewportHeight = window.innerHeight;
//     const spaceBelow = viewportHeight - rect.bottom;
//     const dropdownHeight = 200;

//     let topPosition;
//     if (spaceBelow < dropdownHeight) {
//       topPosition = rect.top - dropdownHeight;
//     } else {
//       topPosition = rect.bottom + 5;
//     }

//     let leftPosition = rect.right - 190;
//     if (leftPosition < 10) {
//       leftPosition = 10;
//     }

//     setDropdownPosition({ top: topPosition, left: leftPosition });
//     setDropdownOpen(id === dropdownOpen ? null : id);
//   };

//   const handleView = async (hearing) => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://127.0.0.1:8000/client/court-hearings/${hearing.id}/`
//       );
//       setViewData(response.data);
//       setShowViewModal(true);
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error fetching hearing details:", error);
//       setError("Failed to fetch hearing details. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEdit = (hearing) => {
//     setEditData(hearing);
//     setShowEditModal(true);
//     setDropdownOpen(null);
//   };

//   const handleDelete = async (hearingId) => {
//     try {
//       setLoading(true);
//       await axios.delete(
//         `http://127.0.0.1:8000/client/delete-court-hearings/${hearingId}/`
//       );
//       setHearings(hearings.filter(hearing => hearing.id !== hearingId));
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error deleting hearing:", error);
//       setError("Failed to delete hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       const response = await axios.put(
//         `http://127.0.0.1:8000/client/update-court-hearings/${editData.id}/`,
//         editData
//       );
//       setHearings(hearings.map(hearing => 
//         hearing.id === editData.id ? response.data : hearing
//       ));
//       setShowEditModal(false);
//       setError(null);
//     } catch (error) {
//       console.error("Error updating hearing:", error);
//       setError("Failed to update hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setEditData({
//       ...editData,
//       [name]: value,
//     });
//   };

//   // Format date for display
//   const formatDate = (dateString) => {
//     if (!dateString) return "-";
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Format time for display
//   const formatTime = (timeString) => {
//     if (!timeString) return "-";
//     return timeString;
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(null);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="text-md mb-6 font-medium text-gray-600">
//         Client Management{" "}
//         <span className="text-gray-600"> / Manage Court Hearings</span>
//       </div>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <h2 className="text-xl font-semibold text-gray-600">Manage Court Hearings</h2>
//         <div className="relative w-full md:w-1/3 max-w-md">
//           <input
//             type="text"
//             placeholder="Search hearings..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search
//             size={20}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//         </div>
//       </div>

//       {error && (
//         <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//           {error}
//         </div>
//       )}

//       <div className="overflow-x-auto bg-white rounded-lg shadow max-w-full">
//         <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
//           <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
//             <tr>
//               {tableHeaders.map((header) => (
//                 <th
//                   key={header}
//                   className="py-3 px-4 text-left whitespace-nowrap text-xs sm:text-sm"
//                 >
//                   {header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={tableHeaders.length} className="text-center py-8">
//                   <div className="flex justify-center items-center gap-2">
//                     <Loader2 className="animate-spin h-5 w-5 text-blue-500" />
//                     <span>Loading...</span>
//                   </div>
//                 </td>
//               </tr>
//             ) : filteredHearings.length > 0 ? (
//               filteredHearings.map((hearing, index) => (
//                 <tr
//                   key={hearing.id || index}
//                   className="border-b hover:bg-gray-100 text-gray-700"
//                 >
//                   <td className="py-2 px-2 sm:px-4">{hearing.client_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.lawyer_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_id || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.court_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatTime(hearing.hearing_time) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_type || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     <span className={`px-2 py-1 rounded-full text-xs ${
//                       hearing.hearing_status === "Completed" 
//                         ? "bg-green-100 text-green-800" 
//                         : hearing.hearing_status === "Pending" 
//                           ? "bg-yellow-100 text-yellow-800" 
//                           : "bg-blue-100 text-blue-800"
//                     }`}>
//                       {hearing.hearing_status || "Unknown"}
//                     </span>
//                   </td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.previous_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.next_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.notification_medium || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.remark || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.hearing_outcome || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     {hearing.download_link ? (
//                       <a 
//                         href={hearing.download_link} 
//                         target="_blank" 
//                         rel="noopener noreferrer"
//                         className="text-blue-500 hover:underline"
//                       >
//                         Download
//                       </a>
//                     ) : "-"}
//                   </td>
//                   <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
//                     <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
//                       <button
//                         onClick={(e) => toggleDropdown(index, e)}
//                         className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
//                       >
//                         Actions
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={tableHeaders.length}
//                   className="text-center py-4 text-gray-500"
//                 >
//                   {search ? "No matching court hearings found." : "No court hearings available."}
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {dropdownOpen !== null && (
//           <div
//             ref={dropdownRef}
//             className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
//             style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
//           >
//             <ul className="text-left">
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
//                 onClick={() => handleView(filteredHearings[dropdownOpen])}
//               >
//                 <Eye size={16} className="text-green-500" />
//                 <span>View</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
//                 onClick={() => handleEdit(filteredHearings[dropdownOpen])}
//               >
//                 <Pencil size={16} className="text-blue-500" />
//                 <span>Edit</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
//                 onClick={() => {
//                   if (window.confirm("Are you sure you want to delete this hearing?")) {
//                     handleDelete(filteredHearings[dropdownOpen].id);
//                   }
//                 }}
//               >
//                 <Trash2 size={16} className="text-red-500" />
//                 <span>Delete</span>
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* View Modal */}
//       {showViewModal && viewData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Court Hearing Details</h3>
//               <button 
//                 onClick={() => setShowViewModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Client Name</p>
//                 <p className="font-medium">{viewData.client_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Lawyer Name</p>
//                 <p className="font-medium">{viewData.lawyer_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case ID</p>
//                 <p className="font-medium">{viewData.case_id || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Court Name</p>
//                 <p className="font-medium">{viewData.court_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Time</p>
//                 <p className="font-medium">{formatTime(viewData.hearing_time) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case Type</p>
//                 <p className="font-medium">{viewData.case_type || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Status</p>
//                 <p className="font-medium">{viewData.hearing_status || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Previous Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.previous_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Next Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.next_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Notification Medium</p>
//                 <p className="font-medium">{viewData.notification_medium || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Outcome</p>
//                 <p className="font-medium">{viewData.hearing_outcome || "N/A"}</p>
//               </div>
//               <div className="md:col-span-2">
//                 <p className="text-sm text-gray-500">Remarks</p>
//                 <p className="font-medium">{viewData.remark || "No remarks"}</p>
//               </div>
//               {viewData.download_link && (
//                 <div className="md:col-span-2">
//                   <p className="text-sm text-gray-500">Download Link</p>
//                   <a 
//                     href={viewData.download_link} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-500 hover:underline"
//                   >
//                     Download Document
//                   </a>
//                 </div>
//               )}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setShowViewModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {showEditModal && editData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Edit Court Hearing</h3>
//               <button 
//                 onClick={() => setShowEditModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             {error && (
//               <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//                 {error}
//               </div>
//             )}
//             <form onSubmit={handleUpdate}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Client Name</label>
//                   <input
//                     type="text"
//                     name="client_name"
//                     value={editData.client_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
//                   <input
//                     type="text"
//                     name="lawyer_name"
//                     value={editData.lawyer_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case ID</label>
//                   <input
//                     type="text"
//                     name="case_id"
//                     value={editData.case_id || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Court Name</label>
//                   <input
//                     type="text"
//                     name="court_name"
//                     value={editData.court_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
//                   <input
//                     type="date"
//                     name="hearing_date"
//                     value={editData.hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Time</label>
//                   <input
//                     type="time"
//                     name="hearing_time"
//                     value={editData.hearing_time || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case Type</label>
//                   <input
//                     type="text"
//                     name="case_type"
//                     value={editData.case_type || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Status</label>
//                   <select
//                     name="hearing_status"
//                     value={editData.hearing_status || "Pending"}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Completed">Completed</option>
//                     <option value="Adjourned">Adjourned</option>
//                     <option value="Scheduled">Scheduled</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Previous Hearing Date</label>
//                   <input
//                     type="date"
//                     name="previous_hearing_date"
//                     value={editData.previous_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
//                   <input
//                     type="date"
//                     name="next_hearing_date"
//                     value={editData.next_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Notification Medium</label>
//                   <select
//                     name="notification_medium"
//                     value={editData.notification_medium || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   >
//                     <option value="">Select Medium</option>
//                     <option value="Email">Email</option>
//                     <option value="SMS">SMS</option>
//                     <option value="Call">Phone Call</option>
//                     <option value="Letter">Letter</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Outcome</label>
//                   <input
//                     type="text"
//                     name="hearing_outcome"
//                     value={editData.hearing_outcome || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter hearing outcome"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Remarks</label>
//                   <textarea
//                     name="remark"
//                     value={editData.remark || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     rows="3"
//                     placeholder="Enter any remarks"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Download Link</label>
//                   <input
//                     type="text"
//                     name="download_link"
//                     value={editData.download_link || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter document URL"
//                   />
//                 </div>
//               </div>
//               <div className="mt-6 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowEditModal(false)}
//                   className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
//                   disabled={loading}
//                 >
//                   {loading && <Loader2 className="animate-spin h-4 w-4" />}
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAppointment;



// import React, { useState, useRef, useEffect } from "react";
// import {
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   Loader2,
// } from "lucide-react";
// import axios from "axios";

// const ManageAppointment = () => {
//   const [search, setSearch] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(null);
//   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
//   const [hearings, setHearings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editData, setEditData] = useState(null);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [viewData, setViewData] = useState(null);
//   const [error, setError] = useState(null);
//   const dropdownRef = useRef(null);

//   const tableHeaders = [
//     "Client Name",
//     "Lawyer Name",
//     "Case ID",
//     "Court Name",
//     "Hearing Date",
//     "Hearing Time",
//     "Case Type",
//     "Hearing Status",
//     "Previous Hearing Date",
//     "Next Hearing Date",
//     "Notification Medium",
//     "Remark",
//     "Hearing Outcome",
//     "Download Link",
//     "Actions"  
//   ];

//   // Fetch all court hearings
//   useEffect(() => {
//     const fetchHearings = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           "http://127.0.0.1:8000/client/list-court-hearings/"
//         );
//         setHearings(response.data);
//         setError(null);
//       } catch (error) {
//         console.error("Error fetching court hearings:", error);
//         setError("Failed to fetch court hearings. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHearings();
//   }, []);

//   // Filter hearings based on search term
//   const filteredHearings = hearings.filter((hearing) => {
//     if (!hearing) return false;
//     const searchTerm = search.toLowerCase();
//     return (
//       (hearing.client_name?.toLowerCase().includes(searchTerm) ||
//       (hearing.lawyer_name?.toLowerCase().includes(searchTerm)) ||
//       (hearing.case_id?.toLowerCase().includes(searchTerm)) ||
//       (hearing.court_name?.toLowerCase().includes(searchTerm))
//      ) );
//   });

//   const toggleDropdown = (id, event) => {
//     event.stopPropagation();
//     const rect = event.currentTarget.getBoundingClientRect();
//     const viewportHeight = window.innerHeight;
//     const spaceBelow = viewportHeight - rect.bottom;
//     const dropdownHeight = 200;

//     let topPosition;
//     if (spaceBelow < dropdownHeight) {
//       topPosition = rect.top - dropdownHeight;
//     } else {
//       topPosition = rect.bottom + 5;
//     }

//     let leftPosition = rect.right - 190;
//     if (leftPosition < 10) {
//       leftPosition = 10;
//     }

//     setDropdownPosition({ top: topPosition, left: leftPosition });
//     setDropdownOpen(id === dropdownOpen ? null : id);
//   };

//   const handleView = async (hearing) => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://127.0.0.1:8000/client/court-hearings/${hearing.id}/`
//       );
//       setViewData(response.data);
//       setShowViewModal(true);
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error fetching hearing details:", error);
//       setError("Failed to fetch hearing details. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEdit = (hearing) => {
//     setEditData(hearing);
//     setShowEditModal(true);
//     setDropdownOpen(null);
//   };

//   const handleDelete = async (hearingId) => {
//     try {
//       setLoading(true);
//       await axios.delete(
//         `http://127.0.0.1:8000/client/delete-court-hearings/${hearingId}/`
//       );
//       setHearings(hearings.filter(hearing => hearing.id !== hearingId));
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error deleting hearing:", error);
//       setError("Failed to delete hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       const response = await axios.put(
//         `http://127.0.0.1:8000/client/update-court-hearings/${editData.id}/`,
//         editData
//       );
//       setHearings(hearings.map(hearing => 
//         hearing.id === editData.id ? response.data.data : hearing
//       ));
//       setShowEditModal(false);
//       setError(null);
//     } catch (error) {
//       console.error("Error updating hearing:", error);
//       setError("Failed to update hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setEditData({
//       ...editData,
//       [name]: value,
//     });
//   };

//   // Format date for display
//   const formatDate = (dateString) => {
//     if (!dateString) return "-";
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Format time for display
//   const formatTime = (timeString) => {
//     if (!timeString) return "-";
//     return timeString;
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(null);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="text-md mb-6 font-medium text-gray-600">
//         Client Management{" "}
//         <span className="text-gray-600"> / Manage Court Hearings</span>
//       </div>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <h2 className="text-xl font-semibold text-gray-600">Manage Court Hearings</h2>
//         <div className="relative w-full md:w-1/3 max-w-md">
//           <input
//             type="text"
//             placeholder="Search hearings..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search
//             size={20}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//         </div>
//       </div>

//       {error && (
//         <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//           {error}
//         </div>
//       )}

//       <div className="overflow-x-auto bg-white rounded-lg shadow max-w-full">
//         <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
//           <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
//             <tr>
//               {tableHeaders.map((header) => (
//                 <th
//                   key={header}
//                   className="py-3 px-4 text-left whitespace-nowrap text-xs sm:text-sm"
//                 >
//                   {header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={tableHeaders.length} className="text-center py-8">
//                   <div className="flex justify-center items-center gap-2">
//                     <Loader2 className="animate-spin h-5 w-5 text-blue-500" />
//                     <span>Loading...</span>
//                   </div>
//                 </td>
//               </tr>
//             ) : filteredHearings.length > 0 ? (
//               filteredHearings.map((hearing, index) => (
//                 <tr
//                   key={hearing.id || index}
//                   className="border-b hover:bg-gray-100 text-gray-700"
//                 >
//                   <td className="py-2 px-2 sm:px-4">{hearing.client_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.lawyer_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_id || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.court_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatTime(hearing.hearing_time) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_type || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     <span className={`px-2 py-1 rounded-full text-xs ${
//                       hearing.hearing_status === "Completed" 
//                         ? "bg-green-100 text-green-800" 
//                         : hearing.hearing_status === "Pending" 
//                           ? "bg-yellow-100 text-yellow-800" 
//                           : "bg-blue-100 text-blue-800"
//                     }`}>
//                       {hearing.hearing_status || "Unknown"}
//                     </span>
//                   </td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.previous_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.next_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.notification_medium || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.remark || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.hearing_outcome || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     {hearing.download_link ? (
//                       <a 
//                         href={hearing.download_link} 
//                         target="_blank" 
//                         rel="noopener noreferrer"
//                         className="text-blue-500 hover:underline"
//                       >
//                         Download
//                       </a>
//                     ) : "-"}
//                   </td>
//                   <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
//                     <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
//                       <button
//                         onClick={(e) => toggleDropdown(hearing.id, e)}
//                         className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
//                       >
//                         Actions
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={tableHeaders.length}
//                   className="text-center py-4 text-gray-500"
//                 >
//                   {search ? "No matching court hearings found." : "No court hearings available."}
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {dropdownOpen !== null && (
//           <div
//             ref={dropdownRef}
//             className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
//             style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
//           >
//             <ul className="text-left">
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
//                 onClick={() => handleView(hearings.find(h => h.id === dropdownOpen))}
//               >
//                 <Eye size={16} className="text-green-500" />
//                 <span>View</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
//                 onClick={() => handleEdit(hearings.find(h => h.id === dropdownOpen))}
//               >
//                 <Pencil size={16} className="text-blue-500" />
//                 <span>Edit</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
//                 onClick={() => {
//                   if (window.confirm("Are you sure you want to delete this hearing?")) {
//                     handleDelete(dropdownOpen);
//                   }
//                 }}
//               >
//                 <Trash2 size={16} className="text-red-500" />
//                 <span>Delete</span>
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* View Modal */}
//       {showViewModal && viewData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Court Hearing Details</h3>
//               <button 
//                 onClick={() => setShowViewModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Client Name</p>
//                 <p className="font-medium">{viewData.client_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Lawyer Name</p>
//                 <p className="font-medium">{viewData.lawyer_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case ID</p>
//                 <p className="font-medium">{viewData.case_id || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Court Name</p>
//                 <p className="font-medium">{viewData.court_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Time</p>
//                 <p className="font-medium">{formatTime(viewData.hearing_time) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case Type</p>
//                 <p className="font-medium">{viewData.case_type || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Status</p>
//                 <p className="font-medium">{viewData.hearing_status || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Previous Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.previous_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Next Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.next_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Notification Medium</p>
//                 <p className="font-medium">{viewData.notification_medium || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Outcome</p>
//                 <p className="font-medium">{viewData.hearing_outcome || "N/A"}</p>
//               </div>
//               <div className="md:col-span-2">
//                 <p className="text-sm text-gray-500">Remarks</p>
//                 <p className="font-medium">{viewData.remark || "No remarks"}</p>
//               </div>
//               {viewData.download_link && (
//                 <div className="md:col-span-2">
//                   <p className="text-sm text-gray-500">Download Link</p>
//                   <a 
//                     href={viewData.download_link} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-500 hover:underline"
//                   >
//                     Download Document
//                   </a>
//                 </div>
//               )}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setShowViewModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {showEditModal && editData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Edit Court Hearing</h3>
//               <button 
//                 onClick={() => setShowEditModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             {error && (
//               <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//                 {error}
//               </div>
//             )}
//             <form onSubmit={handleUpdate}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Client Name</label>
//                   <input
//                     type="text"
//                     name="client_name"
//                     value={editData.client_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
//                   <input
//                     type="text"
//                     name="lawyer_name"
//                     value={editData.lawyer_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case ID</label>
//                   <input
//                     type="text"
//                     name="case_id"
//                     value={editData.case_id || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Court Name</label>
//                   <input
//                     type="text"
//                     name="court_name"
//                     value={editData.court_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
//                   <input
//                     type="date"
//                     name="hearing_date"
//                     value={editData.hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Time</label>
//                   <input
//                     type="time"
//                     name="hearing_time"
//                     value={editData.hearing_time || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case Type</label>
//                   <input
//                     type="text"
//                     name="case_type"
//                     value={editData.case_type || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Status</label>
//                   <select
//                     name="hearing_status"
//                     value={editData.hearing_status || "Pending"}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Completed">Completed</option>
//                     <option value="Adjourned">Adjourned</option>
//                     <option value="Scheduled">Scheduled</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Previous Hearing Date</label>
//                   <input
//                     type="date"
//                     name="previous_hearing_date"
//                     value={editData.previous_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
//                   <input
//                     type="date"
//                     name="next_hearing_date"
//                     value={editData.next_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Notification Medium</label>
//                   <select
//                     name="notification_medium"
//                     value={editData.notification_medium || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   >
//                     <option value="">Select Medium</option>
//                     <option value="Email">Email</option>
//                     <option value="SMS">SMS</option>
//                     <option value="Call">Phone Call</option>
//                     <option value="Letter">Letter</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Outcome</label>
//                   <input
//                     type="text"
//                     name="hearing_outcome"
//                     value={editData.hearing_outcome || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter hearing outcome"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Remarks</label>
//                   <textarea
//                     name="remark"
//                     value={editData.remark || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     rows="3"
//                     placeholder="Enter any remarks"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Download Link</label>
//                   <input
//                     type="text"
//                     name="download_link"
//                     value={editData.download_link || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter document URL"
//                   />
//                 </div>
//               </div>
//               <div className="mt-6 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowEditModal(false)}
//                   className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
//                   disabled={loading}
//                 >
//                   {loading && <Loader2 className="animate-spin h-4 w-4" />}
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAppointment;
// import React, { useState, useRef, useEffect } from "react";
// import {
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   Loader2,
// } from "lucide-react";
// import axios from "axios";

// const ManageAppointment = () => {
//   const [search, setSearch] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(null);
//   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
//   const [hearings, setHearings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [editData, setEditData] = useState(null);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [showViewModal, setShowViewModal] = useState(false);
//   const [viewData, setViewData] = useState(null);
//   const [error, setError] = useState(null);
//   const dropdownRef = useRef(null);

//   const tableHeaders = [
//     "Client Name",
//     "Lawyer Name",
//     "Case ID",
//     "Court Name",
//     "Hearing Date",
//     "Hearing Time",
//     "Case Type",
//     "Hearing Status",
//     "Previous Hearing Date",
//     "Next Hearing Date",
//     "Notification Medium",
//     "Remark",
//     "Hearing Outcome",
//     "Download Link",
//     "Actions"  
//   ];

//   // Fetch all court hearings
//   useEffect(() => {
//     const fetchHearings = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(
//           "http://127.0.0.1:8000/client/list-court-hearings/"
//         );
//         setHearings(response.data);
//         setError(null);
//       } catch (error) {
//         console.error("Error fetching court hearings:", error);
//         setError("Failed to fetch court hearings. Please try again.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHearings();
//   }, []);

//   // Filter hearings based on search term
//   const filteredHearings = hearings.filter((hearing) => {
//     if (!hearing) return false;
//     const searchTerm = search.toLowerCase();
//     return (
//       (hearing.client_name?.toLowerCase().includes(searchTerm) ||
//       (hearing.lawyer_name?.toLowerCase().includes(searchTerm)) ||
//       (hearing.case_id?.toLowerCase().includes(searchTerm)) ||
//       (hearing.court_name?.toLowerCase().includes(searchTerm))
//     ));
//   });

//   const toggleDropdown = (id, event) => {
//     event.stopPropagation();
//     const rect = event.currentTarget.getBoundingClientRect();
//     const viewportHeight = window.innerHeight;
//     const spaceBelow = viewportHeight - rect.bottom;
//     const dropdownHeight = 200;

//     let topPosition;
//     if (spaceBelow < dropdownHeight) {
//       topPosition = rect.top - dropdownHeight;
//     } else {
//       topPosition = rect.bottom + 5;
//     }

//     let leftPosition = rect.right - 190;
//     if (leftPosition < 10) {
//       leftPosition = 10;
//     }

//     setDropdownPosition({ top: topPosition, left: leftPosition });
//     setDropdownOpen(id === dropdownOpen ? null : id);
//   };

//   const handleView = async (hearing) => {
//     try {
//       setLoading(true);
//       const response = await axios.get(
//         `http://127.0.0.1:8000/client/court-hearings/${hearing.id}/`
//       );
//       setViewData(response.data);
//       setShowViewModal(true);
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error fetching hearing details:", error);
//       setError("Failed to fetch hearing details. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEdit = (hearing) => {
//     setEditData(hearing);
//     setShowEditModal(true);
//     setDropdownOpen(null);
//   };

//   const handleDelete = async (hearingId) => {
//     try {
//       setLoading(true);
//       await axios.delete(
//         `http://127.0.0.1:8000/client/delete-court-hearings/${hearingId}/`
//       );
//       setHearings(hearings.filter(hearing => hearing.id !== hearingId));
//       setDropdownOpen(null);
//       setError(null);
//     } catch (error) {
//       console.error("Error deleting hearing:", error);
//       setError("Failed to delete hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     try {
//       setLoading(true);
//       const response = await axios.put(
//         `http://127.0.0.1:8000/client/update-court-hearings/${editData.id}/`,
//         editData
//       );
//       setHearings(hearings.map(hearing => 
//         hearing.id === editData.id ? response.data : hearing
//       ));
//       setShowEditModal(false);
//       setError(null);
//     } catch (error) {
//       console.error("Error updating hearing:", error);
//       setError("Failed to update hearing. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setEditData({
//       ...editData,
//       [name]: value,
//     });
//   };

//   // Format date for display
//   const formatDate = (dateString) => {
//     if (!dateString) return "-";
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   // Format time for display
//   const formatTime = (timeString) => {
//     if (!timeString) return "-";
//     return timeString;
//   };

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(null);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="text-md mb-6 font-medium text-gray-600">
//         Client Management{" "}
//         <span className="text-gray-600"> / Manage Court Hearings</span>
//       </div>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <h2 className="text-xl font-semibold text-gray-600">Manage Court Hearings</h2>
//         <div className="relative w-full md:w-1/3 max-w-md">
//           <input
//             type="text"
//             placeholder="Search hearings..."
//             className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search
//             size={20}
//             className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
//           />
//         </div>
//       </div>

//       {error && (
//         <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//           {error}
//         </div>
//       )}

//       <div className="overflow-x-auto bg-white rounded-lg shadow max-w-full">
//         <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
//           <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
//             <tr>
//               {tableHeaders.map((header) => (
//                 <th
//                   key={header}
//                   className="py-3 px-4 text-left whitespace-nowrap text-xs sm:text-sm"
//                 >
//                   {header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {loading ? (
//               <tr>
//                 <td colSpan={tableHeaders.length} className="text-center py-8">
//                   <div className="flex justify-center items-center gap-2">
//                     <Loader2 className="animate-spin h-5 w-5 text-blue-500" />
//                     <span>Loading...</span>
//                   </div>
//                 </td>
//               </tr>
//             ) : filteredHearings.length > 0 ? (
//               filteredHearings.map((hearing, index) => (
//                 <tr
//                   key={hearing.id || index}
//                   className="border-b hover:bg-gray-100 text-gray-700"
//                 >
//                   <td className="py-2 px-2 sm:px-4">{hearing.client_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.lawyer_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_id || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.court_name || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatTime(hearing.hearing_time) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.case_type || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     <span className={`px-2 py-1 rounded-full text-xs ${
//                       hearing.hearing_status === "Completed" 
//                         ? "bg-green-100 text-green-800" 
//                         : hearing.hearing_status === "Pending" 
//                           ? "bg-yellow-100 text-yellow-800" 
//                           : "bg-blue-100 text-blue-800"
//                     }`}>
//                       {hearing.hearing_status || "Unknown"}
//                     </span>
//                   </td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.previous_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{formatDate(hearing.next_hearing_date) || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.notification_medium || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.remark || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">{hearing.hearing_outcome || "-"}</td>
//                   <td className="py-2 px-2 sm:px-4">
//                     {hearing.download_link ? (
//                       <a 
//                         href={hearing.download_link} 
//                         target="_blank" 
//                         rel="noopener noreferrer"
//                         className="text-blue-500 hover:underline"
//                       >
//                         Download
//                       </a>
//                     ) : "-"}
//                   </td>
//                   <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
//                     <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
//                       <button
//                         onClick={(e) => toggleDropdown(index, e)}
//                         className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
//                       >
//                         Actions
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan={tableHeaders.length}
//                   className="text-center py-4 text-gray-500"
//                 >
//                   {search ? "No matching court hearings found." : "No court hearings available."}
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {dropdownOpen !== null && (
//           <div
//             ref={dropdownRef}
//             className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
//             style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
//           >
//             <ul className="text-left">
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
//                 onClick={() => handleView(filteredHearings[dropdownOpen])}
//               >
//                 <Eye size={16} className="text-green-500" />
//                 <span>View</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
//                 onClick={() => handleEdit(filteredHearings[dropdownOpen])}
//               >
//                 <Pencil size={16} className="text-blue-500" />
//                 <span>Edit</span>
//               </li>
//               <li 
//                 className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
//                 onClick={() => {
//                   if (window.confirm("Are you sure you want to delete this hearing?")) {
//                     handleDelete(filteredHearings[dropdownOpen].id);
//                   }
//                 }}
//               >
//                 <Trash2 size={16} className="text-red-500" />
//                 <span>Delete</span>
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>

//       {/* View Modal */}
//       {showViewModal && viewData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Court Hearing Details</h3>
//               <button 
//                 onClick={() => setShowViewModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <p className="text-sm text-gray-500">Client Name</p>
//                 <p className="font-medium">{viewData.client_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Lawyer Name</p>
//                 <p className="font-medium">{viewData.lawyer_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case ID</p>
//                 <p className="font-medium">{viewData.case_id || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Court Name</p>
//                 <p className="font-medium">{viewData.court_name || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Time</p>
//                 <p className="font-medium">{formatTime(viewData.hearing_time) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Case Type</p>
//                 <p className="font-medium">{viewData.case_type || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Status</p>
//                 <p className="font-medium">{viewData.hearing_status || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Previous Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.previous_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Next Hearing Date</p>
//                 <p className="font-medium">{formatDate(viewData.next_hearing_date) || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Notification Medium</p>
//                 <p className="font-medium">{viewData.notification_medium || "N/A"}</p>
//               </div>
//               <div>
//                 <p className="text-sm text-gray-500">Hearing Outcome</p>
//                 <p className="font-medium">{viewData.hearing_outcome || "N/A"}</p>
//               </div>
//               <div className="md:col-span-2">
//                 <p className="text-sm text-gray-500">Remarks</p>
//                 <p className="font-medium">{viewData.remark || "No remarks"}</p>
//               </div>
//               {viewData.download_link && (
//                 <div className="md:col-span-2">
//                   <p className="text-sm text-gray-500">Download Link</p>
//                   <a 
//                     href={viewData.download_link} 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-500 hover:underline"
//                   >
//                     Download Document
//                   </a>
//                 </div>
//               )}
//             </div>
//             <div className="mt-6 flex justify-end">
//               <button
//                 onClick={() => setShowViewModal(false)}
//                 className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Edit Modal */}
//       {showEditModal && editData && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
//             <div className="flex justify-between items-center mb-4">
//               <h3 className="text-xl font-semibold">Edit Court Hearing</h3>
//               <button 
//                 onClick={() => setShowEditModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 ✕
//               </button>
//             </div>
//             {error && (
//               <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
//                 {error}
//               </div>
//             )}
//             <form onSubmit={handleUpdate}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Client Name</label>
//                   <input
//                     type="text"
//                     name="client_name"
//                     value={editData.client_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
//                   <input
//                     type="text"
//                     name="lawyer_name"
//                     value={editData.lawyer_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case ID</label>
//                   <input
//                     type="text"
//                     name="case_id"
//                     value={editData.case_id || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Court Name</label>
//                   <input
//                     type="text"
//                     name="court_name"
//                     value={editData.court_name || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
//                   <input
//                     type="date"
//                     name="hearing_date"
//                     value={editData.hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Time</label>
//                   <input
//                     type="time"
//                     name="hearing_time"
//                     value={editData.hearing_time || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Case Type</label>
//                   <input
//                     type="text"
//                     name="case_type"
//                     value={editData.case_type || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Status</label>
//                   <select
//                     name="hearing_status"
//                     value={editData.hearing_status || "Pending"}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     required
//                   >
//                     <option value="Pending">Pending</option>
//                     <option value="Completed">Completed</option>
//                     <option value="Adjourned">Adjourned</option>
//                     <option value="Scheduled">Scheduled</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Previous Hearing Date</label>
//                   <input
//                     type="date"
//                     name="previous_hearing_date"
//                     value={editData.previous_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
//                   <input
//                     type="date"
//                     name="next_hearing_date"
//                     value={editData.next_hearing_date?.split('T')[0] || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Notification Medium</label>
//                   <select
//                     name="notification_medium"
//                     value={editData.notification_medium || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                   >
//                     <option value="">Select Medium</option>
//                     <option value="Email">Email</option>
//                     <option value="SMS">SMS</option>
//                     <option value="Call">Phone Call</option>
//                     <option value="Letter">Letter</option>
//                   </select>
//                 </div>
//                 <div>
//                   <label className="block text-sm text-gray-500 mb-1">Hearing Outcome</label>
//                   <input
//                     type="text"
//                     name="hearing_outcome"
//                     value={editData.hearing_outcome || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter hearing outcome"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Remarks</label>
//                   <textarea
//                     name="remark"
//                     value={editData.remark || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     rows="3"
//                     placeholder="Enter any remarks"
//                   />
//                 </div>
//                 <div className="md:col-span-2">
//                   <label className="block text-sm text-gray-500 mb-1">Download Link</label>
//                   <input
//                     type="text"
//                     name="download_link"
//                     value={editData.download_link || ""}
//                     onChange={handleInputChange}
//                     className="w-full p-2 border rounded-md"
//                     placeholder="Enter document URL"
//                   />
//                 </div>
//               </div>
//               <div className="mt-6 flex justify-end gap-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowEditModal(false)}
//                   className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
//                   disabled={loading}
//                 >
//                   {loading && <Loader2 className="animate-spin h-4 w-4" />}
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageAppointment;



import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";
import axios from "axios";

const ManageAppointment = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [hearings, setHearings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Client Name",
    "Lawyer Name",
    "Case ID",
    "Court Name",
    "Hearing Date",
    "Hearing Time",
    "Case Type",
    "Hearing Status",
    "Previous Hearing Date",
    "Next Hearing Date",
    "Notification Medium",
    "Remark",
    "Hearing Outcome",
    "Download Link",
    "Actions"  
  ];

  // Fetch all court hearings
  useEffect(() => {
    const fetchHearings = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-court-hearings/`
        );
        setHearings(response.data);
        setError(null);
      } catch (error) {
        console.error("Error fetching court hearings:", error);
        setError("Failed to fetch court hearings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchHearings();
  }, []);

  // Filter hearings based on search term
  const filteredHearings = hearings.filter((hearing) => {
    if (!hearing) return false;
    const searchTerm = search.toLowerCase();
    return (
      (hearing.client_name?.toLowerCase().includes(searchTerm) ||
      (hearing.lawyer_name?.toLowerCase().includes(searchTerm)) ||
      (hearing.case_id?.toLowerCase().includes(searchTerm)) ||
      (hearing.court_name?.toLowerCase().includes(searchTerm))
     ) );
  });

  const toggleDropdown = (id, event) => {
    event.stopPropagation();
    const rect = event.currentTarget.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom;
    const dropdownHeight = 200;

    let topPosition;
    if (spaceBelow < dropdownHeight) {
      topPosition = rect.top - dropdownHeight;
    } else {
      topPosition = rect.bottom + 5;
    }

    let leftPosition = rect.right - 190;
    if (leftPosition < 10) {
      leftPosition = 10;
    }

    setDropdownPosition({ top: topPosition, left: leftPosition });
    setDropdownOpen(id === dropdownOpen ? null : id);
  };

  const handleView = async (hearing) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/court-hearings/${hearing.id}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
      setError(null);
    } catch (error) {
      console.error("Error fetching hearing details:", error);
      setError("Failed to fetch hearing details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (hearing) => {
    setEditData(hearing);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (hearingId) => {
    try {
      setLoading(true);
      await axios.delete(
        `${import.meta.env.VITE_APP_BASE_URL}/client/delete-court-hearings/${hearingId}/`
      );
      setHearings(hearings.filter(hearing => hearing.id !== hearingId));
      setDropdownOpen(null);
      setError(null);
    } catch (error) {
      console.error("Error deleting hearing:", error);
      setError("Failed to delete hearing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-court-hearings/${editData.id}/`,
        editData
      );
      setHearings(hearings.map(hearing => 
        hearing.id === editData.id ? response.data.data : hearing
      ));
      setShowEditModal(false);
      setError(null);
    } catch (error) {
      console.error("Error updating hearing:", error);
      setError("Failed to update hearing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({
      ...editData,
      [name]: value,
    });
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format time for display
  const formatTime = (timeString) => {
    if (!timeString) return "-";
    return timeString;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Client Management{" "}
        <span className="text-gray-600"> / Manage Court Hearings</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Court Hearings</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search hearings..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
        </div>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <div className="overflow-x-auto bg-white rounded-lg shadow max-w-full">
        <table className="min-w-full text-xs sm:text-sm md:text-base border-collapse">
          <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
            <tr>
              {tableHeaders.map((header) => (
                <th
                  key={header}
                  className="py-3 px-4 text-left whitespace-nowrap text-xs sm:text-sm"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={tableHeaders.length} className="text-center py-8">
                  <div className="flex justify-center items-center gap-2">
                    <Loader2 className="animate-spin h-5 w-5 text-blue-500" />
                    <span>Loading...</span>
                  </div>
                </td>
              </tr>
            ) : filteredHearings.length > 0 ? (
              filteredHearings.map((hearing, index) => (
                <tr
                  key={hearing.id || index}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-2 px-2 sm:px-4">{hearing.client_name || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.lawyer_name || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.case_id || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.court_name || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{formatDate(hearing.hearing_date) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{formatTime(hearing.hearing_time) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.case_type || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      hearing.hearing_status === "Completed" 
                        ? "bg-green-100 text-green-800" 
                        : hearing.hearing_status === "Pending" 
                          ? "bg-yellow-100 text-yellow-800" 
                          : "bg-blue-100 text-blue-800"
                    }`}>
                      {hearing.hearing_status || "Unknown"}
                    </span>
                  </td>
                  <td className="py-2 px-2 sm:px-4">{formatDate(hearing.previous_hearing_date) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{formatDate(hearing.next_hearing_date) || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.notification_medium || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.remark || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">{hearing.hearing_outcome || "-"}</td>
                  <td className="py-2 px-2 sm:px-4">
                    {hearing.download_link ? (
                      <a 
                        href={hearing.download_link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:underline"
                      >
                        Download
                      </a>
                    ) : "-"}
                  </td>
                  <td className="py-2 px-2 sm:px-4 whitespace-nowrap">
                    <div className="flex flex-col sm:flex-row flex-wrap gap-2 items-start sm:items-center">
                      <button
                        onClick={(e) => toggleDropdown(hearing.id, e)}
                        className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
                      >
                        Actions
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={tableHeaders.length}
                  className="text-center py-4 text-gray-500"
                >
                  {search ? "No matching court hearings found." : "No court hearings available."}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {dropdownOpen !== null && (
          <div
            ref={dropdownRef}
            className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
            style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
          >
            <ul className="text-left">
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
                onClick={() => handleView(hearings.find(h => h.id === dropdownOpen))}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(hearings.find(h => h.id === dropdownOpen))}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li 
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => {
                  if (window.confirm("Are you sure you want to delete this hearing?")) {
                    handleDelete(dropdownOpen);
                  }
                }}
              >
                <Trash2 size={16} className="text-red-500" />
                <span>Delete</span>
              </li>
            </ul>
          </div>
        )}
      </div>

      {/* View Modal */}
      {showViewModal && viewData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Court Hearing Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Client Name</p>
                <p className="font-medium">{viewData.client_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Lawyer Name</p>
                <p className="font-medium">{viewData.lawyer_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case ID</p>
                <p className="font-medium">{viewData.case_id || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Court Name</p>
                <p className="font-medium">{viewData.court_name || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Date</p>
                <p className="font-medium">{formatDate(viewData.hearing_date) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Time</p>
                <p className="font-medium">{formatTime(viewData.hearing_time) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Case Type</p>
                <p className="font-medium">{viewData.case_type || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Status</p>
                <p className="font-medium">{viewData.hearing_status || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Previous Hearing Date</p>
                <p className="font-medium">{formatDate(viewData.previous_hearing_date) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Next Hearing Date</p>
                <p className="font-medium">{formatDate(viewData.next_hearing_date) || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Notification Medium</p>
                <p className="font-medium">{viewData.notification_medium || "N/A"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Hearing Outcome</p>
                <p className="font-medium">{viewData.hearing_outcome || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">Remarks</p>
                <p className="font-medium">{viewData.remark || "No remarks"}</p>
              </div>
              {viewData.download_link && (
                <div className="md:col-span-2">
                  <p className="text-sm text-gray-500">Download Link</p>
                  <a 
                    href={viewData.download_link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    Download Document
                  </a>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowViewModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && editData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Court Hearing</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">
                {error}
              </div>
            )}
            <form onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Client Name</label>
                  <input
                    type="text"
                    name="client_name"
                    value={editData.client_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
                  <input
                    type="text"
                    name="lawyer_name"
                    value={editData.lawyer_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case ID</label>
                  <input
                    type="text"
                    name="case_id"
                    value={editData.case_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Name</label>
                  <input
                    type="text"
                    name="court_name"
                    value={editData.court_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Date</label>
                  <input
                    type="date"
                    name="hearing_date"
                    value={editData.hearing_date?.split('T')[0] || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Time</label>
                  <input
                    type="time"
                    name="hearing_time"
                    value={editData.hearing_time || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Type</label>
                  <input
                    type="text"
                    name="case_type"
                    value={editData.case_type || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Status</label>
                  <select
                    name="hearing_status"
                    value={editData.hearing_status || "Pending"}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    required
                  >
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                    <option value="Adjourned">Adjourned</option>
                    <option value="Scheduled">Scheduled</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Previous Hearing Date</label>
                  <input
                    type="date"
                    name="previous_hearing_date"
                    value={editData.previous_hearing_date?.split('T')[0] || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
                  <input
                    type="date"
                    name="next_hearing_date"
                    value={editData.next_hearing_date?.split('T')[0] || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Notification Medium</label>
                  <select
                    name="notification_medium"
                    value={editData.notification_medium || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Medium</option>
                    <option value="Email">Email</option>
                    <option value="SMS">SMS</option>
                    <option value="Call">Phone Call</option>
                    <option value="Letter">Letter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Hearing Outcome</label>
                  <input
                    type="text"
                    name="hearing_outcome"
                    value={editData.hearing_outcome || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Enter hearing outcome"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Remarks</label>
                  <textarea
                    name="remark"
                    value={editData.remark || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                    placeholder="Enter any remarks"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm text-gray-500 mb-1">Download Link</label>
                  <input
                    type="text"
                    name="download_link"
                    value={editData.download_link || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Enter document URL"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 flex items-center gap-2"
                  disabled={loading}
                >
                  {loading && <Loader2 className="animate-spin h-4 w-4" />}
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageAppointment;