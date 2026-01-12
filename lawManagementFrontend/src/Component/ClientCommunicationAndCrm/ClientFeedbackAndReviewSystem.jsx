/* eslint-disable no-unused-vars */
// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';

// const ClientFeedbackReviewSystem = () => {
//       const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(
//     "Client Feedback & Review System"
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
//             Client Feedback & Review System
//           </span>{" "}
//           &nbsp;❯&nbsp;
//           <div className="flex justify-end">
//             <span>
//               <button
//                 onClick={() => navigate("/manage-client-feedback")}
//                 className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//               >
//                 Manage Client Feedback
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
//                   Feedback ID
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
//                <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Lawyer ID
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Lawyer ID"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//                <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Lawyer Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Lawyer Name"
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
//                   Rating
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter Rating"
//                   className="w-3/4   border border-gray-300 rounded  bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
             

//               <div className="flex items-start">
//                 <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
//                    Review Text
//                 </label>
//                 <textarea
//                   rows="5"
//                   className="w-3/4 border  border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   placeholder="Enter  Review Text..........."
//                   required
//                 />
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

             

//                <div className="flex items-center">
//                 <label className="w-1/4 text-sm font-medium text-gray-700">
//                   Submitted On
//                 </label>
//                 <input
//                   type="datetime-local"
//                   className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
//                   required
//                 />
//               </div>
//               </div>

//             {/* Buttons */}
//             <div className="flex justify-center gap-4 mt-30">
//                <button
//                 type="button"
//                 className="border border-gray-400  px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
//                 onClick={() => navigate("/client-enquiry-ticket-system")}
//               >
//                 Back
//               </button>
//               <button
//                 type="submit"
//                 className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
//               >
//                 save
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//    </>
//   )
// }

// export default ClientFeedbackReviewSystem;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ClientFeedbackReviewSystem = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Client Feedback & Review System");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    feedback_id: "",
    client_id: "",
    client_name: "",
    lawyer_id: "",
    lawyer_name: "",
    case_id: "",
    rating: "",
    review_text: "",
    assign_to: "",
    submitted_on: "",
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
    setIsSubmitting(true);

    try {
      // Prepare payload according to API requirements
      const payload = {
        feedback_id: formData.feedback_id,
        client_id: formData.client_id,
        client_name: formData.client_name,
        lawyer_id: formData.lawyer_id,
        lawyer_name: formData.lawyer_name,
        case_id: formData.case_id,
        rating: formData.rating,
        review_text: formData.review_text,
        submitted_on: formatDateTime(formData.submitted_on),
      };

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client-communication-crm/create-client-feedbacks/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (response.ok) {
        const result = await response.json();
        toast.success("Client feedback submitted successfully!", {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        });

        // Reset form after successful submission
        setFormData({
          feedback_id: "",
          client_id: "",
          client_name: "",
          lawyer_id: "",
          lawyer_name: "",
          case_id: "",
          rating: "",
          review_text: "",
          submitted_on: "",
        });
      } else {
        const errorData = await response.json();
        toast.error(
          `Failed to submit feedback: ${errorData.message || "Unknown error"}`,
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
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error(
        "Network error: Unable to submit feedback. Please try again.",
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
      setIsSubmitting(false);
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
            Client Feedback & Review System
          </span>{" "}
          &nbsp;❯&nbsp;
          <div className="flex justify-end">
            <span>
              <button
                onClick={() => navigate("/manage-client-feedback")}
                className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
              >
                Manage Client Feedback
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
                  Feedback ID
                </label>
                <input
                  type="text"
                  name="feedback_id"
                  value={formData.feedback_id}
                  onChange={handleInputChange}
                  placeholder="Enter Feedback ID"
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
                  Lawyer ID
                </label>
                <input
                  type="text"
                  name="lawyer_id"
                  value={formData.lawyer_id}
                  onChange={handleInputChange}
                  placeholder="Enter Lawyer ID"
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Lawyer Name
                </label>
                <input
                  type="text"
                  name="lawyer_name"
                  value={formData.lawyer_name}
                  onChange={handleInputChange}
                  placeholder="Enter Lawyer Name"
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
                  Rating
                </label>
                <select
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded bg-white px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                >
                  <option value="">Select Rating</option>
                  <option value="1">1 - Poor</option>
                  <option value="2">2 - Fair</option>
                  <option value="3">3 - Good</option>
                  <option value="4">4 - Very Good</option>
                  <option value="5">5 - Excellent</option>
                </select>
              </div>

              <div className="flex items-start">
                <label className="w-1/4 text-sm font-medium text-gray-700 mt-2">
                  Review Text
                </label>
                <textarea
                  name="review_text"
                  value={formData.review_text}
                  onChange={handleInputChange}
                  rows="5"
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  placeholder="Enter Review Text..........."
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-1/4 text-sm font-medium text-gray-700">
                  Submitted On
                </label>
                <input
                  type="datetime-local"
                  name="submitted_on"
                  value={formData.submitted_on}
                  onChange={handleInputChange}
                  className="w-3/4 border border-gray-300 rounded px-3 bg-white py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#2B4B65]"
                  required
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-center gap-4 mt-30">
              <button
                type="button"
                className="border border-gray-400 px-8 py-2 rounded-md hover:bg-gray-200 transition text-gray-700"
                onClick={() => navigate("/client-enquiry-ticket-system")}
                disabled={isSubmitting}
              >
                Back
              </button>
              <button
                type="submit"
                className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#1d3648] transition disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default ClientFeedbackReviewSystem;