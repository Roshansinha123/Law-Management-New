// import React, { useState, useRef, useEffect } from "react";
// import {
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   PlusCircle,
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import axios from "axios";

// const ManageMultiCourt = () => {
//   const [search, setSearch] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(null);
//   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
//   const [cases, setCases] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const dropdownRef = useRef(null);
//   const tableContainerRef = useRef(null);

//   // All table headers including all fields from your data structure
//   const tableHeaders = [
//     "Case ID",
//     "Client Name",
//     "Lawyer Name",
//     "Case Title",
//     "Jurisdiction Country",
//     "Current Court Level",
//     "Overall Status",
//     "Created At",
//     "Last Updated",
//     "Court Level",
//     "Court Name",
//     "Case Number",
//     "Case Status",
//     "Next Hearing",
//     "Judgment Date",
//     "Appeal Filed To",
//     "Legal Representative",
//     "MJ Court Level",
//     "MJ Court Name",
//     "MJ Case No",
//     "MJ Case Status",
//     "MJ Next Hearing",
//     "MJ Judgment Date",
//     "MJ Appeal Filed",
//     "MJ Legal Rep",
//     "Legal Case ID",
//     "Legal Country",
//     "Action"
//   ];

//   useEffect(() => {
//     const fetchCases = async () => {
//       try {
//         const response = await axios.get(
//           "http://127.0.0.1:8000/client/list-multi-court-jurisdiction/"
//         );
//         setCases(response.data);
//         setLoading(false);
//       } catch (error) {
//         console.error("Error fetching cases:", error);
//         setLoading(false);
//       }
//     };

//     fetchCases();
//   }, []);

//   const filteredCases = cases.filter((caseItem) => {
//     const searchTerm = search.toLowerCase();
//     return (
//       (caseItem.case_id?.toString().toLowerCase().includes(searchTerm) ||
//       (caseItem.client_name?.toLowerCase().includes(searchTerm)) ||
//       (caseItem.lawyer_name?.toLowerCase().includes(searchTerm)) ||
//       (caseItem.case_title?.toLowerCase().includes(searchTerm)) ||
//       (caseItem.jurisdiction_country?.toLowerCase().includes(searchTerm)) ||
//       (caseItem.court_name?.toLowerCase().includes(searchTerm))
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

//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setDropdownOpen(null);
//       }
//     };
//     document.addEventListener("click", handleClickOutside);
//     return () => document.removeEventListener("click", handleClickOutside);
//   }, []);

//   const formatDate = (dateString) => {
//     if (!dateString) return "N/A";
//     try {
//       const date = new Date(dateString);
//       return isNaN(date) ? "N/A" : date.toLocaleDateString();
//     } catch {
//       return "N/A";
//     }
//   };

//   const scrollTable = (direction) => {
//     if (tableContainerRef.current) {
//       const scrollAmount = direction === 'left' ? -200 : 200;
//       tableContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="text-md mb-6 font-medium text-gray-600">
//         Multi-Court & Jurisdiction Support{" "}
//         <span className="text-gray-600"> / Manage Multi-Court & Jurisdiction Support</span>
//       </div>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <h2 className="text-xl font-semibold text-gray-600">Manage Multi-Court</h2>
//         <div className="relative w-full md:w-1/3 max-w-md">
//           <input
//             type="text"
//             placeholder="Search cases..."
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

//       <div className="relative">
//         <button 
//           onClick={() => scrollTable('left')}
//           className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-full shadow-md hover:bg-gray-300"
//           style={{ marginLeft: '-20px' }}
//         >
//           <ChevronLeft size={20} />
//         </button>
        
//         <div 
//           ref={tableContainerRef}
//           className="overflow-x-auto bg-white rounded-lg shadow max-w-full"
//           style={{ scrollBehavior: 'smooth' }}
//         >
//           <table className="min-w-max text-xs sm:text-sm md:text-base border-collapse">
//             <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
//               <tr>
//                 {tableHeaders.map((header) => (
//                   <th
//                     key={header}
//                     className="py-3 px-2 sm:px-3 text-left whitespace-nowrap text-xs sm:text-sm"
//                   >
//                     {header}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {loading ? (
//                 <tr>
//                   <td colSpan={tableHeaders.length} className="text-center py-4">
//                     Loading...
//                   </td>
//                 </tr>
//               ) : filteredCases.length > 0 ? (
//                 filteredCases.map((caseItem, index) => (
//                   <tr
//                     key={index}
//                     className="border-b hover:bg-gray-100 text-gray-700"
//                   >
//                     {/* Step 1 Fields */}
//                     <td className="py-2 px-2 sm:px-3">{caseItem.case_id || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.client_name || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.lawyer_name || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.case_title || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.jurisdiction_country || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.current_court_level || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.overall_status || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.created_at)}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.last_updated_at)}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.court_level || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.court_name || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.case_number || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.case_status || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.next_hearing_date)}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.judgment_date)}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.appeal_filed_to || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_representative || "N/A"}</td>
                    
//                     {/* Step 2 Fields */}
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_court_level || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_court_name || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_case_no || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_case_status || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.mj_next_hearing_date)}</td>
//                     <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.mj_judgment_date)}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_appeal_filed_to || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.mj_legal_representative || "N/A"}</td>
                    
//                     {/* Step 3 Fields */}
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_case_id || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_country || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_law_domain || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_law_reference_title || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_law_reference_detail || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_relevant_section || "N/A"}</td>
//                     <td className="py-2 px-2 sm:px-3">{caseItem.legal_case_title || "N/A"}</td>
                    
//                     {/* Action Column */}
//                     <td className="py-2 px-2 sm:px-3 whitespace-nowrap sticky right-0 bg-white">
//                       <div className="flex gap-2 items-center">
//                         <button
//                           onClick={(e) => toggleDropdown(index, e)}
//                           className="bg-[#2B4B65] text-white px-3 py-1 rounded-md hover:bg-[#39566d] text-sm transition"
//                         >
//                           Actions
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={tableHeaders.length} className="text-center py-4 text-gray-500">
//                     No cases found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>

//         <button 
//           onClick={() => scrollTable('right')}
//           className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-full shadow-md hover:bg-gray-300"
//           style={{ marginRight: '-20px' }}
//         >
//           <ChevronRight size={20} />
//         </button>
//       </div>

//       {dropdownOpen !== null && (
//         <div
//           ref={dropdownRef}
//           className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
//           style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
//         >
//           <ul className="text-left">
//             <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-default">
//               <Eye size={16} className="text-green-500" />
//               <span>View</span>
//             </li>
//             <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-default">
//               <Pencil size={16} className="text-blue-500" />
//               <span>Edit</span>
//             </li>
//             <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-default">
//               <Trash2 size={16} className="text-red-500" />
//               <span>Delete</span>
//             </li>
//             <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-purple-100 cursor-default">
//               <PlusCircle size={16} className="text-green-500" />
//               <span>Add Case</span>
//             </li>
//             <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-green-100 cursor-default">
//               <CheckCircle2 size={16} className="text-green-500" />
//               <span>Approve Case</span>
//             </li>
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ManageMultiCourt;


import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  Eye,
  Pencil,
  Trash2,
  PlusCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import axios from "axios";

const ManageMultiCourt = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [formData, setFormData] = useState({});
  const dropdownRef = useRef(null);
  const tableContainerRef = useRef(null);

  const tableHeaders = [
    "Case ID",
    "Client Name",
    "Lawyer Name",
    "Case Title",
    "Jurisdiction Country",
    "Current Court Level",
    "Overall Status",
    "Created At",
    "Last Updated",
    "Court Level",
    "Court Name",
    "Case Number",
    "Case Status",
    "Next Hearing",
    "Judgment Date",
    "Appeal Filed To",
    "Legal Representative",
    "MJ Court Level",
    "MJ Court Name",
    "MJ Case No",
    "MJ Case Status",
    "MJ Next Hearing",
    "MJ Judgment Date",
    "MJ Appeal Filed",
    "MJ Legal Rep",
    "Legal Case ID",
    "Legal Country",
    "Action"
  ];

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-multi-court-jurisdiction/`
        );
        setCases(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching cases:", error);
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  const filteredCases = cases.filter((caseItem) => {
    const searchTerm = search.toLowerCase();
    return (
      (caseItem.case_id?.toString().toLowerCase().includes(searchTerm) ||
      (caseItem.client_name?.toLowerCase().includes(searchTerm)) ||
      (caseItem.lawyer_name?.toLowerCase().includes(searchTerm)) ||
      (caseItem.case_title?.toLowerCase().includes(searchTerm)) ||
      (caseItem.jurisdiction_country?.toLowerCase().includes(searchTerm)) ||
      (caseItem.court_name?.toLowerCase().includes(searchTerm))
    ));
  });

  const toggleDropdown = (id, event, caseItem) => {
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

    setSelectedCase(caseItem);
    setDropdownPosition({ top: topPosition, left: leftPosition });
    setDropdownOpen(id === dropdownOpen ? null : id);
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

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      return isNaN(date) ? "N/A" : date.toLocaleDateString();
    } catch {
      return "N/A";
    }
  };

  const scrollTable = (direction) => {
    if (tableContainerRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      tableContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const handleView = () => {
    setShowViewModal(true);
    setDropdownOpen(null);
  };

  const handleEdit = () => {
    setFormData(selectedCase);
    setShowEditModal(true);
    setDropdownOpen(null);
  };

  const handleDelete = async (caseItem) => {
    if (window.confirm(`Are you sure you want to delete the case "${caseItem.case_title}" (ID: ${caseItem.case_id})?`)) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}client/delete-multi-court-jurisdiction/${caseItem.case_id}/`
        );
        setCases(cases.filter(item => item.case_id !== caseItem.case_id));
        alert("Case deleted successfully!");
      } catch (error) {
        console.error("Error deleting case:", error);
        alert("Failed to delete case. Please try again.");
      }
    }
    setDropdownOpen(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-multi-court-jurisdiction/${formData.case_id}/`,
        formData
      );
      setCases(cases.map(item => 
        item.case_id === formData.case_id ? response.data.data : item
      ));
      setShowEditModal(false);
      alert("Case updated successfully!");
    } catch (error) {
      console.error("Error updating case:", error);
      alert("Failed to update case. Please try again.");
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="text-md mb-6 font-medium text-gray-600">
        Multi-Court & Jurisdiction Support{" "}
        <span className="text-gray-600"> / Manage Multi-Court & Jurisdiction Support</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Multi-Court</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search cases..."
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

      <div className="relative">
        <button 
          onClick={() => scrollTable('left')}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-full shadow-md hover:bg-gray-300"
          style={{ marginLeft: '-20px' }}
        >
          <ChevronLeft size={20} />
        </button>
        
        <div 
          ref={tableContainerRef}
          className="overflow-x-auto bg-white rounded-lg shadow max-w-full"
          style={{ scrollBehavior: 'smooth' }}
        >
          <table className="min-w-max text-xs sm:text-sm md:text-base border-collapse">
            <thead className="bg-[#2B4B65] text-white sticky top-0 z-10">
              <tr>
                {tableHeaders.map((header) => (
                  <th
                    key={header}
                    className="py-3 px-2 sm:px-3 text-left whitespace-nowrap text-xs sm:text-sm"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={tableHeaders.length} className="text-center py-4">
                    Loading...
                  </td>
                </tr>
              ) : filteredCases.length > 0 ? (
                filteredCases.map((caseItem, index) => (
                  <tr
                    key={index}
                    className="border-b hover:bg-gray-100 text-gray-700"
                  >
                    {/* Step 1 Fields */}
                    <td className="py-2 px-2 sm:px-3">{caseItem.case_id || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.client_name || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.lawyer_name || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.case_title || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.jurisdiction_country || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.current_court_level || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.overall_status || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.created_at)}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.last_updated_at)}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.court_level || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.court_name || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.case_number || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.case_status || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.next_hearing_date)}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.judgment_date)}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.appeal_filed_to || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.legal_representative || "N/A"}</td>
                    
                    {/* Step 2 Fields */}
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_court_level || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_court_name || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_case_no || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_case_status || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.mj_next_hearing_date)}</td>
                    <td className="py-2 px-2 sm:px-3">{formatDate(caseItem.mj_judgment_date)}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_appeal_filed_to || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.mj_legal_representative || "N/A"}</td>
                    
                    {/* Step 3 Fields */}
                    <td className="py-2 px-2 sm:px-3">{caseItem.legal_case_id || "N/A"}</td>
                    <td className="py-2 px-2 sm:px-3">{caseItem.legal_country || "N/A"}</td>
                    
                    {/* Action Column */}
                    <td className="py-2 px-2 sm:px-3 whitespace-nowrap sticky right-0 bg-white">
                      <div className="flex gap-2 items-center">
                        <button
                          onClick={(e) => toggleDropdown(index, e, caseItem)}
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
                  <td colSpan={tableHeaders.length} className="text-center py-4 text-gray-500">
                    No cases found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <button 
          onClick={() => scrollTable('right')}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-gray-200 p-2 rounded-full shadow-md hover:bg-gray-300"
          style={{ marginRight: '-20px' }}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Action Dropdown */}
      {dropdownOpen !== null && (
        <div
          ref={dropdownRef}
          className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
          style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
        >
          <ul className="text-left">
            <li 
              className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-pointer"
              onClick={handleView}
            >
              <Eye size={16} className="text-green-500" />
              <span>View</span>
            </li>
            <li 
              className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
              onClick={handleEdit}
            >
              <Pencil size={16} className="text-blue-500" />
              <span>Edit</span>
            </li>
            <li 
              className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
              onClick={() => handleDelete(selectedCase)}
            >
              <Trash2 size={16} className="text-red-500" />
              <span>Delete</span>
            </li>
            <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-purple-100 cursor-pointer">
              <PlusCircle size={16} className="text-green-500" />
              <span>Add Case</span>
            </li>
            <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-green-100 cursor-pointer">
              <CheckCircle2 size={16} className="text-green-500" />
              <span>Approve Case</span>
            </li>
          </ul>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10">
              <h3 className="text-xl font-semibold">Case Details</h3>
              <button 
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Basic Information</h4>
                <div>
                  <p className="text-sm text-gray-500">Case ID</p>
                  <p className="font-medium">{selectedCase.case_id || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Client Name</p>
                  <p className="font-medium">{selectedCase.client_name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Lawyer Name</p>
                  <p className="font-medium">{selectedCase.lawyer_name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case Title</p>
                  <p className="font-medium">{selectedCase.case_title || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Jurisdiction Country</p>
                  <p className="font-medium">{selectedCase.jurisdiction_country || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current Court Level</p>
                  <p className="font-medium">{selectedCase.current_court_level || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Overall Status</p>
                  <p className="font-medium">{selectedCase.overall_status || "N/A"}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Court Details</h4>
                <div>
                  <p className="text-sm text-gray-500">Court Level</p>
                  <p className="font-medium">{selectedCase.court_level || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Court Name</p>
                  <p className="font-medium">{selectedCase.court_name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case Number</p>
                  <p className="font-medium">{selectedCase.case_number || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Case Status</p>
                  <p className="font-medium">{selectedCase.case_status || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Next Hearing Date</p>
                  <p className="font-medium">{formatDate(selectedCase.next_hearing_date)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Judgment Date</p>
                  <p className="font-medium">{formatDate(selectedCase.judgment_date)}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Multi-Jurisdiction Details</h4>
                <div>
                  <p className="text-sm text-gray-500">MJ Court Level</p>
                  <p className="font-medium">{selectedCase.mj_court_level || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">MJ Court Name</p>
                  <p className="font-medium">{selectedCase.mj_court_name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">MJ Case No</p>
                  <p className="font-medium">{selectedCase.mj_case_no || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">MJ Case Status</p>
                  <p className="font-medium">{selectedCase.mj_case_status || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">MJ Next Hearing</p>
                  <p className="font-medium">{formatDate(selectedCase.mj_next_hearing_date)}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Legal Information</h4>
                <div>
                  <p className="text-sm text-gray-500">Legal Case ID</p>
                  <p className="font-medium">{selectedCase.legal_case_id || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Legal Country</p>
                  <p className="font-medium">{selectedCase.legal_country || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Legal Law Domain</p>
                  <p className="font-medium">{selectedCase.legal_law_domain || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Legal Reference Title</p>
                  <p className="font-medium">{selectedCase.legal_law_reference_title || "N/A"}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Previous Order Summary</p>
                  <p className="font-medium">{selectedCase.previous_order_summary || "N/A"}</p>
                </div>
              </div>
            </div>
            <div className="flex justify-end p-4 border-t">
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
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10">
              <h3 className="text-xl font-semibold">Edit Case</h3>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Basic Information</h4>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case ID</label>
                  <input
                    type="text"
                    name="case_id"
                    value={formData.case_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    readOnly
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Client Name</label>
                  <input
                    type="text"
                    name="client_name"
                    value={formData.client_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Lawyer Name</label>
                  <input
                    type="text"
                    name="lawyer_name"
                    value={formData.lawyer_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Title</label>
                  <input
                    type="text"
                    name="case_title"
                    value={formData.case_title || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Overall Status</label>
                  <select
                    name="overall_status"
                    value={formData.overall_status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                    <option value="Dismissed">Dismissed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Court Details</h4>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Level</label>
                  <select
                    name="court_level"
                    value={formData.court_level || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="District Court">District Court</option>
                    <option value="High Court">High Court</option>
                    <option value="Supreme Court">Supreme Court</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Court Name</label>
                  <input
                    type="text"
                    name="court_name"
                    value={formData.court_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Number</label>
                  <input
                    type="text"
                    name="case_number"
                    value={formData.case_number || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Case Status</label>
                  <select
                    name="case_status"
                    value={formData.case_status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Filed">Filed</option>
                    <option value="Hearing">Hearing</option>
                    <option value="Judgment">Judgment</option>
                    <option value="Appeal">Appeal</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Next Hearing Date</label>
                  <input
                    type="date"
                    name="next_hearing_date"
                    value={formData.next_hearing_date ? formData.next_hearing_date.split('T')[0] : ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Multi-Jurisdiction Details</h4>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">MJ Court Level</label>
                  <select
                    name="mj_court_level"
                    value={formData.mj_court_level || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="District Court">District Court</option>
                    <option value="High Court">High Court</option>
                    <option value="Supreme Court">Supreme Court</option>
                    <option value="International Court">International Court</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">MJ Court Name</label>
                  <input
                    type="text"
                    name="mj_court_name"
                    value={formData.mj_court_name || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">MJ Case No</label>
                  <input
                    type="text"
                    name="mj_case_no"
                    value={formData.mj_case_no || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">MJ Case Status</label>
                  <select
                    name="mj_case_status"
                    value={formData.mj_case_status || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="Filed">Filed</option>
                    <option value="Hearing">Hearing</option>
                    <option value="Judgment">Judgment</option>
                    <option value="Appeal">Appeal</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-medium text-lg text-[#2B4B65] border-b pb-2">Legal Information</h4>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Legal Case ID</label>
                  <input
                    type="text"
                    name="legal_case_id"
                    value={formData.legal_case_id || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Legal Country</label>
                  <input
                    type="text"
                    name="legal_country"
                    value={formData.legal_country || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Legal Law Domain</label>
                  <input
                    type="text"
                    name="legal_law_domain"
                    value={formData.legal_law_domain || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm text-gray-500 mb-1">Previous Order Summary</label>
                  <textarea
                    name="previous_order_summary"
                    value={formData.previous_order_summary || ""}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded-md"
                    rows="3"
                  />
                </div>
              </div>
              
              <div className="md:col-span-2 flex justify-end space-x-4 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#2B4B65] text-white rounded-md hover:bg-[#39566d]"
                >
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

export default ManageMultiCourt;