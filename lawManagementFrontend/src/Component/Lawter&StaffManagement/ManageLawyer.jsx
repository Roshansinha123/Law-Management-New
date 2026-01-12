// import React, { useState, useRef, useEffect } from "react";
// import {
//   Search,
//   Eye,
//   Pencil,
//   Trash2,
//   PlusCircle,
//   CheckCircle2,
// } from "lucide-react";

// const ManageLawyer = () => {
//   const [search, setSearch] = useState("");
//   const [dropdownOpen, setDropdownOpen] = useState(null);
//   const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
//   const dropdownRef = useRef(null);

//   const clients = []; 

//   const tableHeaders = [
//     "Role ID",
//     "Role Name",
//     "Task ID",
//     "Case ID",
//     "Create At",
//     "Assigned By",
//     "Form ID",
//     "Access Type",
//     "Action",
//   ];

//   const filteredClients = clients; 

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

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <div className="text-md mb-6 font-medium text-gray-600">
//         Lawyer And Staff Management {" "}
//         <span className="text-gray-600"> / Manage Lawyer & Staff</span>
//       </div>

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
//         <h2 className="text-xl font-semibold text-gray-600">Manage Lawyer</h2>
//         <div className="relative w-full md:w-1/3 max-w-md">
//           <input
//             type="text"
//             placeholder="Search clients..."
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
//             {filteredClients.length > 0 ? (
//               filteredClients.map((client, index) => (
//                 <tr
//                   key={index}
//                   className="border-b hover:bg-gray-100 text-gray-700"
//                 >
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
//                   <td className="py-2 px-2 sm:px-4">N/A</td>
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
//                   No clients found.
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
//               <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-blue-100 cursor-default">
//                 <Eye size={16} className="text-green-500" />
//                 <span>View</span>
//               </li>
//               <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-default">
//                 <Pencil size={16} className="text-blue-500" />
//                 <span>Edit</span>
//               </li>
//               <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-default">
//                 <Trash2 size={16} className="text-red-500" />
//                 <span>Delete</span>
//               </li>
//               <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-purple-100 cursor-default">
//                 <PlusCircle size={16} className="text-green-500" />
//                 <span>Add Case</span>
//               </li>
//               <li className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-green-100 cursor-default">
//                 <CheckCircle2 size={16} className="text-green-500" />
//                 <span>Approve Case</span>
//               </li>
//             </ul>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ManageLawyer;


import React, { useState, useRef, useEffect } from "react";
import { Search, Eye, Pencil, Trash2, Loader2 } from "lucide-react";
import axios from "axios";

const ManageLawyer = () => {
  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editData, setEditData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [error, setError] = useState(null);
  const dropdownRef = useRef(null);

  const tableHeaders = [
    "Role ID",
    "Role Name",
    "User Name",
    "User Role",
    "Task Title",
    "Created At",
    "Assigned By",
    "Access Type",
    "Action",
  ];

  // Fetch all staff members
  useEffect(() => {
    const fetchStaffList = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/staff-management-list/`
        );
        
        console.log("API Response:", response.data); // Debug log
        
        // Transform API data to match our frontend structure
        const transformedStaff = Array.isArray(response.data) 
          ? response.data.map(staff => ({
              role_id: staff.role_id || '',
              role_name: staff.role_name || 'Unknown',
              user_name: staff.user_name || 'No name',
              user_role: staff.user_role || 'Not provided',
              task_title: staff.task_title || 'Not assigned',
              created_at: staff.created_at || 'Unknown',
              assigned_by: staff.assigned_by || 'Unknown',
              access_type: staff.access_type || 'Not specified',
              // Include all original fields for view modal
              ...staff
            }))
          : [];
        
        setStaffList(transformedStaff);
      } catch (err) {
        console.error("Error fetching staff list:", err);
        setError("Failed to load staff data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchStaffList();
  }, []);

  const safeString = (value) => {
    return value ? value.toString().toLowerCase() : '';
  };

  const filteredStaff = staffList.filter((staff) => {
    const searchTerm = search.toLowerCase();
    return (
      safeString(staff.role_name).includes(searchTerm) ||
      safeString(staff.user_name).includes(searchTerm) ||
      safeString(staff.user_role).includes(searchTerm) ||
      safeString(staff.task_title).includes(searchTerm)
    );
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

  const handleView = async (roleId) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/get-by-staff-management/${roleId}/`
      );
      setViewData(response.data);
      setShowViewModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching staff details:", error);
      setError("Failed to load staff details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (roleId) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/get-by-staff-management/${roleId}/`
      );
      setEditData(response.data);
      setShowEditModal(true);
      setDropdownOpen(null);
    } catch (error) {
      console.error("Error fetching staff details:", error);
      setError("Failed to load staff details for editing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (roleId) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      try {
        await axios.delete(
          `${import.meta.env.VITE_APP_BASE_URL}/client/delete-staff-management/${roleId}/`
        );
        setStaffList(staffList.filter(staff => staff.role_id !== roleId));
        setDropdownOpen(null);
      } catch (error) {
        console.error("Error deleting staff:", error);
        alert("Failed to delete staff. Please try again.");
      }
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_APP_BASE_URL}/client/update-staff-management/${editData.role_id}/`,
        editData
      );
      
      setStaffList(staffList.map(staff => 
        staff.role_id === editData.role_id ? response.data : staff
      ));
      setShowEditModal(false);
      alert("Staff updated successfully");
    } catch (error) {
      console.error("Error updating staff:", error);
      alert("Failed to update staff. Please try again.");
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData({
      ...editData,
      [name]: type === "checkbox" ? checked : value,
    });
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
        Lawyer And Staff Management{" "}
        <span className="text-gray-600"> / Manage Lawyer & Staff</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        <h2 className="text-xl font-semibold text-gray-600">Manage Lawyer</h2>
        <div className="relative w-full md:w-1/3 max-w-md">
          <input
            type="text"
            placeholder="Search staff..."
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
        <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-md">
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
                    <Loader2 className="animate-spin h-6 w-6 text-blue-500" />
                    <span>Loading staff members...</span>
                  </div>
                </td>
              </tr>
            ) : filteredStaff.length > 0 ? (
              filteredStaff.map((staff, index) => (
                <tr
                  key={staff.role_id || index}
                  className="border-b hover:bg-gray-100 text-gray-700"
                >
                  <td className="py-3 px-4">{staff.role_id || "N/A"}</td>
                  <td className="py-3 px-4">{staff.role_name || "N/A"}</td>
                  <td className="py-3 px-4">{staff.user_name || "N/A"}</td>
                  <td className="py-3 px-4">{staff.user_role || "N/A"}</td>
                  <td className="py-3 px-4">{staff.task_title || "N/A"}</td>
                  <td className="py-3 px-4">{staff.created_at || "N/A"}</td>
                  <td className="py-3 px-4">{staff.assigned_by || "N/A"}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        staff.access_type === "Read/Write"
                          ? "bg-green-100 text-green-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {staff.access_type || "N/A"}
                    </span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex justify-start">
                      <button
                        onClick={(e) => toggleDropdown(index, e)}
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
                  {staffList.length === 0
                    ? "No staff members found. Please add some staff members."
                    : "No staff members match your search criteria."}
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
                onClick={() => handleView(filteredStaff[dropdownOpen].role_id)}
              >
                <Eye size={16} className="text-green-500" />
                <span>View</span>
              </li>
              <li
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-yellow-100 cursor-pointer"
                onClick={() => handleEdit(filteredStaff[dropdownOpen].role_id)}
              >
                <Pencil size={16} className="text-blue-500" />
                <span>Edit</span>
              </li>
              <li
                className="px-4 py-2 flex items-center gap-2 text-gray-700 hover:bg-red-100 cursor-pointer"
                onClick={() => handleDelete(filteredStaff[dropdownOpen].role_id)}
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Staff Details</h3>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Role Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Role ID</p>
                    <p className="font-medium">{viewData.role_id || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Role Name</p>
                    <p className="font-medium">{viewData.role_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Description</p>
                    <p className="font-medium">{viewData.description || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Created At</p>
                    <p className="font-medium">{viewData.created_at || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Access Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Access ID</p>
                    <p className="font-medium">{viewData.access_id || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Feature Name</p>
                    <p className="font-medium">{viewData.feature_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Access Type</p>
                    <p className="font-medium">{viewData.access_type || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Assigned By</p>
                    <p className="font-medium">{viewData.assigned_by || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Assigned On</p>
                    <p className="font-medium">{viewData.assigned_on || '-'}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">User Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">User ID</p>
                    <p className="font-medium">{viewData.user_id || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">User Name</p>
                    <p className="font-medium">{viewData.user_name || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">User Role</p>
                    <p className="font-medium">{viewData.user_role || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Active Status</p>
                    <p className="font-medium">{viewData.active_status ? "Active" : "Inactive"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Can Chat</p>
                    <p className="font-medium">{viewData.can_chat ? "Yes" : "No"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Can Assign Task</p>
                    <p className="font-medium">{viewData.can_assign_task ? "Yes" : "No"}</p>
                  </div>
                </div>
              </div>

              <div className="col-span-2 bg-gray-100 p-4 rounded-md">
                <h4 className="font-medium text-lg mb-2">Task Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Task ID</p>
                    <p className="font-medium">{viewData.task_id || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Task Title</p>
                    <p className="font-medium">{viewData.task_title || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Task Description</p>
                    <p className="font-medium">{viewData.task_description || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Priority</p>
                    <p className="font-medium">{viewData.priority || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Assignment Date</p>
                    <p className="font-medium">{viewData.assignment_date || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Deadline</p>
                    <p className="font-medium">{viewData.deadline || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Progress Status</p>
                    <p className="font-medium">{viewData.progress_status || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Completion Rate</p>
                    <p className="font-medium">{viewData.task_completion_rate || '0'}%</p>
                  </div>
                </div>
              </div>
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Edit Staff Member</h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="space-y-6">
                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">Role Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Role Name</label>
                      <input
                        type="text"
                        name="role_name"
                        value={editData.role_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Description</label>
                      <textarea
                        name="description"
                        value={editData.description || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">Access Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Access Type</label>
                      <select
                        name="access_type"
                        value={editData.access_type || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                      >
                        <option value="Read">Read</option>
                        <option value="Write">Write</option>
                        <option value="Read/Write">Read/Write</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Feature Name</label>
                      <input
                        type="text"
                        name="feature_name"
                        value={editData.feature_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">User Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">User Name</label>
                      <input
                        type="text"
                        name="user_name"
                        value={editData.user_name || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">User Role</label>
                      <input
                        type="text"
                        name="user_role"
                        value={editData.user_role || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="active_status"
                        checked={editData.active_status || false}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-gray-500">Active Status</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="can_chat"
                        checked={editData.can_chat || false}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-gray-500">Can Chat</label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        name="can_assign_task"
                        checked={editData.can_assign_task || false}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <label className="text-sm text-gray-500">Can Assign Task</label>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-100 p-4 rounded-md">
                  <h4 className="font-medium text-lg mb-4">Task Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Task Title</label>
                      <input
                        type="text"
                        name="task_title"
                        value={editData.task_title || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Task Description</label>
                      <textarea
                        name="task_description"
                        value={editData.task_description || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Priority</label>
                      <select
                        name="priority"
                        value={editData.priority || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Progress Status</label>
                      <select
                        name="progress_status"
                        value={editData.progress_status || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                      >
                        <option value="Not Started">Not Started</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-500 mb-1">Completion Rate (%)</label>
                      <input
                        type="number"
                        name="task_completion_rate"
                        value={editData.task_completion_rate || ''}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded-md"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>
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
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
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

export default ManageLawyer;