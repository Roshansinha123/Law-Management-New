// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';

// const ClientEnquiryTicketSystem = () => {
//       const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(
//     "Client Enquiry Ticket System"
//   );

//   const tabs = [
//     "Built-in Secure messaging & Chat",
//     "Client Enquiry Ticket System",
//     "Client Feedback & Review System",
//   ];

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);

//     switch (tab) {
//       case "Built-in Secure messaging & Chat":
//         navigate("/secure-message-and-chat");
//         break;
//       case "Client Enquiry Ticket System":
//         navigate("/client-enquiry-ticket-system");
//         break;
//       case "Client Feedback & Review System":
//         navigate("/client-feedback-and-review-system");
//         break;
//       default:
//         break;
//     }
//   };
//   return (
//    <>
//    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
//         <ToastContainer position="top-right" />
//         <div className="text-xl text-gray-600 mb-4">
//           <span className="cursor-pointer hover:underline">
//             Client Communication And CRM
//           </span>{" "}
//           &nbsp;❯&nbsp;
//           <span className="cursor-pointer hover:underline">
//             Client Enquiry Ticket System
//           </span>{" "}
//           &nbsp;❯&nbsp;
//           <div className="flex justify-end">
//             <span>
//               <button
//                 onClick={() => navigate("/manage-client-enquiry")}
//                 className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//               >
//                 Manage Client Enquiry
//               </button>
//             </span>
//           </div>
//         </div>
//         {/* Tabs */}
//         <div className="flex justify-between gap-2 overflow-x-auto mb-6">
//           {tabs.map((tab) => (
//             <button
//               key={tab}
//               onClick={() => handleTabClick(tab)}
//               className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
//                 activeTab === tab
//                   ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
//                   : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         <form className="bg-gray-100 mt-8">
//           <div className="space-y-6">
//             <div className="grid grid-cols-1 gap-6">
//               {/* Form fields with horizontal layout */}
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Ticket ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Ticket ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Client ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Client ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Cliet Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Client Name"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Case ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Case ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Subject
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Receiver ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>

//               <div className="flex items-start">
//                 <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
//                   Description
//                 </label>
//                 <textarea
//                   rows="5"
//                   className="w-3/4 border  border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   placeholder="Enter Description..."
//                   required
//                 />
//               </div>
             
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Categary
//                 </label>
//                 <select
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 >
//                   <option value="">Select</option>
//                   <option value="Case Management">A</option>
//                   <option value="Case Management">B</option>
//                   <option value="Document Upload">C</option>
//                   <option value="Case Management">D</option>
//                   <option value="Case Management">R</option>
//                   <option value="Case Management">I</option>
//                 </select>
//               </div>
          
//              <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Assign To
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Lawyer And Staff Name With ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>

//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Status
//                 </label>
//                 <select
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 >
//                   <option value="">Select</option>
//                   <option value="Case Management">A</option>
//                   <option value="Case Management">B</option>
//                   <option value="Document Upload">C</option>
//                   <option value="Case Management">D</option>
//                   <option value="Case Management">R</option>
//                   <option value="Case Management">I</option>
//                 </select>
//               </div>

//                <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Create At
//                 </label>
//                 <input
//                   type="datetime-local"
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
              
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Attachment URL
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="EnterAttachment URL"
//                   className="w-3/4   border border-gray-300 rounded  text-blue-800 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>

             

//               </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 mt-30">
//                <button
//                 type="button"
//                 className="border border-gray-400  px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
//                 onClick={() => navigate("/secure-message-and-chat")}
//               >
//                 Back
//               </button>
//               <button
//                 type="submit"
//                 className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
//               >
//                 save
//               </button>
//               <button
//                 type="button"
//                 className="border border-gray-400  px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
//                 onClick={() => navigate("/client-enquiry-ticket-system")}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//    </>
//   )
// }

// export default ClientEnquiryTicketSystem


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientEnquiryTicketSystem = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Client Enquiry Ticket System");
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    ticket_id: "",
    client_id: "",
    client_name: "",
    case_id: "",
    subject: "",
    description: "",
    category: "",
    assigned_to: "",
    status: "",
    created_at: "",
    attachment_url: "",
  });

  const tabs = [
    "Built-in Secure messaging & Chat",
    "Client Enquiry Ticket System",
    "Client Feedback & Review System",
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);

    switch (tab) {
      case "Built-in Secure messaging & Chat":
        navigate("/secure-message-and-chat");
        break;
      case "Client Enquiry Ticket System":
        navigate("/client-enquiry-ticket-system");
        break;
      case "Client Feedback & Review System":
        navigate("/client-feedback-and-review-system");
        break;
      default:
        break;
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Function to convert datetime-local format to MM/DD/YYYY HH:MM AM/PM
  const formatDateTime = (datetimeLocalValue) => {
    if (!datetimeLocalValue) return "";

    const date = new Date(datetimeLocalValue);

    // Format date as MM/DD/YYYY
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();

    // Format time as HH:MM AM/PM
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours ? hours : 12; // 0 should be 12
    const formattedHours = String(hours).padStart(2, "0");

    return `${month}/${day}/${year} ${formattedHours}:${minutes} ${ampm}`;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Create payload matching the API requirements
    const payload = {
      ticket_id: formData.ticket_id,
      client_id: formData.client_id,
      client_name: formData.client_name,
      case_id: formData.case_id,
      subject: formData.subject,
      description: formData.description,
      category: formData.category,
      assigned_to: formData.assigned_to,
      status: formData.status,
      attachment_url: formData.attachment_url,
      created_at: formatDateTime(formData.created_at), 
    };

    try {
      const response = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/client-communication-crm/create-client-tickets/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        // eslint-disable-next-line no-unused-vars
        const result = await response.json();
        toast.success("Client ticket created successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        // Reset form after successful submission
        setFormData({
          ticket_id: "",
          client_id: "",
          client_name: "",
          case_id: "",
          subject: "",
          description: "",
          category: "",
          assigned_to: "",
          status: "",
          created_at: "",
          attachment_url: "",
        });
      } else {
        const errorData = await response.json();
        console.log("API Error Response:", errorData);

        // Handle validation errors
        if (errorData && typeof errorData === "object") {
          const errorMessages = [];
          Object.keys(errorData).forEach((field) => {
            if (Array.isArray(errorData[field])) {
              errorMessages.push(`${field}: ${errorData[field].join(", ")}`);
            }
          });

          toast.error(`Validation Error: ${errorMessages.join("; ")}`, {
            position: "top-right",
            autoClose: 7000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
          });
        } else {
          toast.error(
            `Error: ${errorData.message || "Failed to create ticket"}`,
            {
              position: "top-right",
              autoClose: 5000,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              draggable: true,
            }
          );
        }
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error(
        "Network error. Please check your connection and try again.",
        {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        }
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-100 min-h-screen p-4 md:p-8">
        <ToastContainer position="top-right" />
        <div className="text-xl text-gray-600 mb-4">
          <span className="cursor-pointer hover:underline">
            Client Communication And CRM
          </span>{" "}
          &nbsp;❯&nbsp;
          <span className="cursor-pointer hover:underline">
            Client Enquiry Ticket System
          </span>{" "}
          &nbsp;❯&nbsp;
          <div className="flex justify-end">
            <span>
              <button
                onClick={() => navigate("/manage-client-enquiry")}
                className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
              >
                Manage Client Enquiry
              </button>
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-between gap-2 overflow-x-auto mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
                activeTab === tab
                  ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                  : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <form className="bg-gray-100 mt-8" onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              {/* Form fields with horizontal layout */}
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Ticket ID
                </label>
                <input
                  type="text"
                  name="ticket_id"
                  value={formData.ticket_id}
                  onChange={handleInputChange}
                  placeholder="Enter Ticket ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Client ID
                </label>
                <input
                  type="text"
                  name="client_id"
                  value={formData.client_id}
                  onChange={handleInputChange}
                  placeholder="Enter Client ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Client Name
                </label>
                <input
                  type="text"
                  name="client_name"
                  value={formData.client_name}
                  onChange={handleInputChange}
                  placeholder="Enter Client Name"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Case ID
                </label>
                <input
                  type="text"
                  name="case_id"
                  value={formData.case_id}
                  onChange={handleInputChange}
                  placeholder="Enter Case ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="Enter Subject"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-start">
                <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  placeholder="Enter Description..."
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Legal Inquiry">Legal Inquiry</option>
                  <option value="Case Management">Case Management</option>
                  <option value="Document Upload">Document Upload</option>
                  <option value="Billing">Billing</option>
                  <option value="General">General</option>
                  <option value="Technical Support">Technical Support</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Assign To
                </label>
                <input
                  type="text"
                  name="assigned_to"
                  value={formData.assigned_to}
                  onChange={handleInputChange}
                  placeholder="Enter Lawyer And Staff Name With ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Pending">Pending</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Created At
                </label>
                <input
                  type="datetime-local"
                  name="created_at"
                  value={formData.created_at}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Attachment URL
                </label>
                <input
                  type="url"
                  name="attachment_url"
                  value={formData.attachment_url}
                  onChange={handleInputChange}
                  placeholder="Enter Attachment URL"
                  className="w-3/4 border border-gray-300 rounded text-blue-800 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-30">
              <button
                type="button"
                className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
                onClick={() => navigate("/secure-message-and-chat")}
                disabled={isLoading}
              >
                Back
              </button>
              <button
                type="submit"
                className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
                disabled={isLoading}
              >
                {isLoading ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
                onClick={() => navigate("/client-enquiry-ticket-system")}
                disabled={isLoading}
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default ClientEnquiryTicketSystem;