// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { ToastContainer } from "react-toastify";

// const SecureMessageAndChat = () => {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(
//     "Built-in Secure messaging & Chat"
//   );

//  const tabs = [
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
//     <>
//       <div className="bg-gray-100 min-h-screen p-4 md:p-8">
//         <ToastContainer position="top-right" />
//         <div className="text-xl text-gray-600 mb-4">
//           <span className="cursor-pointer hover:underline">
//             Client Communication And CRM
//           </span>{" "}
//           &nbsp;❯&nbsp;
//           <span className="cursor-pointer hover:underline">
//             Built-in Secure messaging & Chat
//           </span>{" "}
//           &nbsp;❯&nbsp;
//           <div className="flex justify-end">
//             <span>
//               <button
//                 onClick={() => navigate("/manage-secure-message")}
//                 className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//               >
//                 Manage Secure Message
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
//                   Message ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Message ID"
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
//                   Sender ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Sender ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Sender Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Sender Name"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Receiver Id
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Receiver ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Receiver Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Receiver Name"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Message Type
//                 </label>
//                 <select
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 >
//                   <option value="">Select</option>
//                   <option value="Case Management">Text</option>
//                   <option value="Case Management">Audio</option>
//                   <option value="Document Upload">Document</option>
//                   <option value="Case Management">Video</option>
//                   <option value="Case Management">Report</option>
//                   <option value="Case Management">Image</option>
//                 </select>
//               </div>

//               <div className="flex items-start">
//                 <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
//                   Message
//                 </label>
//                 <textarea
//                   rows="5"
//                   className="w-3/4 border  border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   placeholder="Enter Message..."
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

//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Date & Time
//                 </label>
//                 <input
//                   type="datetime-local"
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>

//               <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Access ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Access ID"
//                   className="w-3/4 border  border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 mt-30">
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
//     </>
//   );
// };

// export default SecureMessageAndChat;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SecureMessageAndChat = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(
    "Built-in Secure messaging & Chat"
  );
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    message_id: "",
    case_id: "",
    sender_id: "",
    sender_name: "",
    receiver_id: "",
    receiver_name: "",
    message_type: "",
    message: "",
    attachment_url: "",
    date_time: "",
    access_id: "",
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

  // Format datetime for API
  const formatDateTime = (datetimeLocal) => {
    if (!datetimeLocal) return "";
    const date = new Date(datetimeLocal);
    return date
      .toLocaleString("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
      .replace(",", "");
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Prepare payload with formatted datetime
      const payload = {
        ...formData,
        date_time: formatDateTime(formData.date_time),
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client-communication-crm/create-client-messages/`,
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
        toast.success("Message saved successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        // Reset form after successful submission
        setFormData({
          message_id: "",
          case_id: "",
          sender_id: "",
          sender_name: "",
          receiver_id: "",
          receiver_name: "",
          message_type: "",
          message: "",
          attachment_url: "",
          date_time: "",
          access_id: "",
        });
      } else {
        const errorData = await response.json();
        toast.error(`Error: ${errorData.message || "Failed to save message"}`, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });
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
            Built-in Secure messaging & Chat
          </span>{" "}
          &nbsp;❯&nbsp;
          <div className="flex justify-end">
            <span>
              <button
                onClick={() => navigate("/manage-secure-message")}
                className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
              >
                Manage Secure Message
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
                  Message ID
                </label>
                <input
                  type="text"
                  name="message_id"
                  value={formData.message_id}
                  onChange={handleInputChange}
                  placeholder="Enter Message ID"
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
                  Sender ID
                </label>
                <input
                  type="text"
                  name="sender_id"
                  value={formData.sender_id}
                  onChange={handleInputChange}
                  placeholder="Enter Sender ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Sender Name
                </label>
                <input
                  type="text"
                  name="sender_name"
                  value={formData.sender_name}
                  onChange={handleInputChange}
                  placeholder="Enter Sender Name"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Receiver Id
                </label>
                <input
                  type="text"
                  name="receiver_id"
                  value={formData.receiver_id}
                  onChange={handleInputChange}
                  placeholder="Enter Receiver ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Receiver Name
                </label>
                <input
                  type="text"
                  name="receiver_name"
                  value={formData.receiver_name}
                  onChange={handleInputChange}
                  placeholder="Enter Receiver Name"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Message Type
                </label>
                <select
                  name="message_type"
                  value={formData.message_type}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select</option>
                  <option value="Text">Text</option>
                  <option value="Audio">Audio</option>
                  <option value="Document">Document</option>
                  <option value="Video">Video</option>
                  <option value="Report">Report</option>
                  <option value="Image">Image</option>
                </select>
              </div>

              <div className="flex items-start">
                <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  placeholder="Enter Message..."
                  required
                />
              </div>
              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Attachment URL
                </label>
                <input
                  type="text"
                  name="attachment_url"
                  value={formData.attachment_url}
                  onChange={handleInputChange}
                  placeholder="Enter Attachment URL"
                  className="w-3/4 border border-gray-300 rounded text-blue-800 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Date & Time
                </label>
                <input
                  type="datetime-local"
                  name="date_time"
                  value={formData.date_time}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Access ID
                </label>
                <input
                  type="text"
                  name="access_id"
                  value={formData.access_id}
                  onChange={handleInputChange}
                  placeholder="Enter Access ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-30">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
                onClick={() => navigate("/client-enquiry-ticket-system")}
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

export default SecureMessageAndChat;