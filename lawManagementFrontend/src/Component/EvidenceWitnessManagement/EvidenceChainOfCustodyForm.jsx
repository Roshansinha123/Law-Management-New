// import axios from "axios";
// import React, { useState, useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const EvidenceChainOfCustodyForm = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [activeTab, setActiveTab] = useState("EvidenceChainOfCustodyForm");

//   const tabs = [
//     "DigitalEvidenceStorage",
//     "WitnessSchedulingForm",
//     "EvidenceChainOfCustodyForm",
//   ];

//   // Update active tab based on current route
//   useEffect(() => {
//     const path = location.pathname;
//     if (path.includes("witness-scheduling")) {
//       setActiveTab("WitnessSchedulingForm");
//     } else if (path.includes("evidence-chain-of-custody")) {
//       setActiveTab("EvidenceChainOfCustodyForm");
//     } else {
//       setActiveTab("DigitalEvidenceStorage");
//     }
//   }, [location.pathname]);

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
//     switch (tab) {
//       case "DigitalEvidenceStorage":
//         navigate("/");
//         break;
//       case "WitnessSchedulingForm":
//         navigate("/witness-scheduling");
//         break;
//       case "EvidenceChainOfCustodyForm":
//         navigate("/evidence-chain-of-custody");
//         break;
//       default:
//         break;
//     }
//   };

//   // State for form fields
//   const [formData, setFormData] = useState({
//     custody_id: "",
//     evidence_id: "",
//     from_person: "",
//     to_person: "",
//     transfer_date: "",
//     location: "",
//     mode_of_transfer: "",
//     reason_for_transfer: "",
//     confirmation_received: "",
//     remarks: "",
//   });

//   // State for table data
//   const [custodyRecords, setCustodyRecords] = useState([]);
//   // Loading states
//   const [isLoading, setIsLoading] = useState(false);
//   const [isTableLoading, setIsTableLoading] = useState(false);

//   // Fetch custody records on component mount
//   useEffect(() => {
//     fetchCustodyRecords();
//   }, []);

//   // Function to fetch custody records
//   const fetchCustodyRecords = async () => {
//     setIsTableLoading(true);
//     try {
//       const response = await axios.get(
//         `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/list-evidence-custody/`
//       );
//       console.log("API Response:", response.data);

//       // Handle different response structures
//       if (Array.isArray(response.data)) {
//         // If the response is already an array
//         setCustodyRecords(response.data);
//       } else if (response.data.data && Array.isArray(response.data.data)) {
//         // If the response has a data property that is an array
//         setCustodyRecords(response.data.data);
//       } else {
//         // If neither structure is present, set an empty array
//         console.error("Unexpected response structure:", response.data);
//         setCustodyRecords([]);
//         toast.error("Unexpected data format from server");
//       }
//     } catch (error) {
//       console.error("Error fetching custody records:", error);
//       toast.error("Failed to load custody records");
//       setCustodyRecords([]);
//     } finally {
//       setIsTableLoading(false);
//     }
//   };

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // Handle radio button change
//   const handleRadioChange = (value) => {
//     setFormData({ ...formData, confirmation_received: value });
//   };
//   const handleBack = () => {
//     navigate(-1);
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     // Format date to MM/DD/YYYY hh:mm AM|PM format
//     const formattedData = {
//       ...formData,
//     };

//     // Format the date if it exists
//     if (formData.transfer_date) {
//       const date = new Date(formData.transfer_date);

//       // Check if date is valid
//       if (!isNaN(date.getTime())) {
//         // Format: MM/DD/YYYY hh:mm AM|PM
//         const month = (date.getMonth() + 1).toString().padStart(2, "0");
//         const day = date.getDate().toString().padStart(2, "0");
//         const year = date.getFullYear();

//         let hours = date.getHours();
//         const minutes = date.getMinutes().toString().padStart(2, "0");
//         const ampm = hours >= 12 ? "PM" : "AM";

//         // Convert hours to 12-hour format
//         hours = hours % 12;
//         hours = hours ? hours : 12; // the hour '0' should be '12'
//         const formattedHours = hours.toString().padStart(2, "0");

//         formattedData.transfer_date = `${month}/${day}/${year} ${formattedHours}:${minutes} ${ampm}`;
//       }
//     }

//     try {
//       // eslint-disable-next-line no-unused-vars
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/evidence-custody-create/`,
//         formattedData
//       );

//       toast.success("Custody record created successfully");
//       // Reset form
//       setFormData({
//         custody_id: "",
//         evidence_id: "",
//         from_person: "",
//         to_person: "",
//         transfer_date: "",
//         location: "",
//         mode_of_transfer: "",
//         reason_for_transfer: "",
//         confirmation_received: "",
//         remarks: "",
//       });

//       // Refresh table data
//       fetchCustodyRecords();
//     } catch (error) {
//       console.error("Error creating custody record:", error);
//       if (error.response && error.response.data) {
//         // Display validation errors from API
//         const errorData = error.response.data;
//         if (typeof errorData === "object") {
//           Object.keys(errorData).forEach((key) => {
//             if (Array.isArray(errorData[key])) {
//               toast.error(`${key}: ${errorData[key][0]}`);
//             } else {
//               toast.error(`${key}: ${errorData[key]}`);
//             }
//           });
//         } else {
//           toast.error("Failed to create custody record");
//         }
//       } else {
//         toast.error("Failed to create custody record");
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Format date for display in table
//   const formatDate = (dateString) => {
//     if (!dateString) return "---";
//     return dateString;
//   };

//   return (
//     <div className="p-6 space-y-6 mt-0 bg-gray-100">
//       <ToastContainer position="top-right" autoClose={3000} />
//       {/* Breadcrumb */}
//       <div className="text-xl text-gray-600 mb-10">
//         <span className="cursor-pointer hover:underline">
//           Evidence & Witness Management
//         </span>{" "}
//         &nbsp;❯&nbsp;
//         <span className="cursor-pointer hover:underline">
//            Evidence Chain of customer
//         </span>{" "}
//       </div>
//       <div className="flex justify-end mb-8">
//         <span>
//           <button
//             onClick={() => navigate("/manage-evidence")}
//             className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//           >
//             Manage Evidence chain 
//           </button>
//         </span>
//       </div>
//       {/* Tabs */}
//       <div className="flex justify-between gap-2 overflow-x-auto mb-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => handleTabClick(tab)}
//             className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
//               activeTab === tab
//                 ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
//                 : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>
//       {/* Form */}
//       <form
//         onSubmit={handleSubmit}
//         className="bg-gray-100 p-6 rounded  space-y-4"
//       >
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-gray-700">Custody ID</label>
//             <input
//               name="custody_id"
//               value={formData.custody_id}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700">Evidence ID</label>
//             <input
//               name="evidence_id"
//               value={formData.evidence_id}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700">From Person</label>
//             <input
//               name="from_person"
//               value={formData.from_person}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-gray-700">To Person</label>
//             <input
//               name="to_person"
//               value={formData.to_person}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700">Transfer Date</label>
//             <div>
//               <input
//                 name="transfer_date"
//                 value={formData.transfer_date}
//                 onChange={handleChange}
//                 type="datetime-local"
//                 className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//               />
//               <p className="text-xs text-gray-500 mt-1">
//                 Format: MM/DD/YYYY hh:mm AM|PM
//               </p>
//             </div>
//           </div>
//           <div>
//             <label className="block text-gray-700">Location</label>
//             <input
//               name="location"
//               value={formData.location}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-gray-700">Mode of Transfer</label>
//             <select
//               name="mode_of_transfer"
//               value={formData.mode_of_transfer}
//               onChange={handleChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             >
//               <option value="">Select</option>
//               <option value="Physical">Physical</option>
//               <option value="Digital">Digital</option>
//               <option value="Court Submission">Court Submission</option>
//               <option value="Hand-to-hand">Hand-to-hand</option>
//             </select>
//           </div>
//           <div></div>
//         </div>

//         <div>
//           <label className="block text-gray-700">Reason for Transfer</label>
//           <textarea
//             name="reason_for_transfer"
//             value={formData.reason_for_transfer}
//             onChange={handleChange}
//             rows="4"
//             className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//           />
//         </div>

//         <div>
//           <label className="block text-gray-700">Confirmation Received</label>
//           <div className="flex items-center space-x-4 mt-1">
//             <label className="flex items-center space-x-2">
//               <input
//                 type="radio"
//                 name="confirmation_received"
//                 className="form-radio"
//                 checked={formData.confirmation_received === "Yes"}
//                 onChange={() => handleRadioChange("Yes")}
//               />
//               <span>Yes</span>
//             </label>
//             <label className="flex items-center space-x-2">
//               <input
//                 type="radio"
//                 name="confirmation_received"
//                 className="form-radio"
//                 checked={formData.confirmation_received === "No"}
//                 onChange={() => handleRadioChange("No")}
//               />
//               <span>No</span>
//             </label>
//           </div>
//         </div>

//         <div>
//           <label className="block text-gray-700">Remarks</label>
//           <textarea
//             name="remarks"
//             value={formData.remarks}
//             onChange={handleChange}
//             rows="4"
//             className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//           />
//         </div>

//       </form>    
      
//         <div className="flex justify-center gap-4 mt-15">
//              <button
//         onClick={handleBack}
//        className="border  border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
//       >
//         Back
//       </button>
//         <button
//           type="submit"
//            className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
//           disabled={isLoading}
//         >
//           {isLoading ? "Saving..." : "Save"}
//         </button>
//         </div>
//     </div>
//   );
// };

// export default EvidenceChainOfCustodyForm;

import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const EvidenceChainOfCustodyForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("EvidenceChainOfCustodyForm");

  const tabs = [
    "DigitalEvidenceStorage",
    "WitnessSchedulingForm",
    "EvidenceChainOfCustodyForm",
  ];

  useEffect(() => {
    const path = location.pathname;
    if (path.includes("witness-scheduling")) {
      setActiveTab("WitnessSchedulingForm");
    } else if (path.includes("evidence-chain-of-custody")) {
      setActiveTab("EvidenceChainOfCustodyForm");
    } else {
      setActiveTab("DigitalEvidenceStorage");
    }
  }, [location.pathname]);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "DigitalEvidenceStorage":
        navigate("/");
        break;
      case "WitnessSchedulingForm":
        navigate("/witness-scheduling");
        break;
      case "EvidenceChainOfCustodyForm":
        navigate("/evidence-chain-of-custody");
        break;
      default:
        break;
    }
  };

  const [formData, setFormData] = useState({
    custody_id: "",
    evidence_id: "",
    from_person: "",
    to_person: "",
    transfer_date: "",
    location: "",
    mode_of_transfer: "",
    reason_for_transfer: "",
    confirmation_received: "",
    remarks: "",
  });

  const [custodyRecords, setCustodyRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTableLoading, setIsTableLoading] = useState(false);

  useEffect(() => {
    fetchCustodyRecords();
  }, []);

  const fetchCustodyRecords = async () => {
    setIsTableLoading(true);
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/list-evidence-custody/`
      );

      if (Array.isArray(response.data)) {
        setCustodyRecords(response.data);
      } else if (response.data.data && Array.isArray(response.data.data)) {
        setCustodyRecords(response.data.data);
      } else {
        setCustodyRecords([]);
        toast.error("Unexpected data format from server");
      }
    } catch (error) {
      toast.error("Failed to load custody records");
      setCustodyRecords([]);
    } finally {
      setIsTableLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRadioChange = (value) => {
    setFormData({ ...formData, confirmation_received: value });
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formattedData = { ...formData };

    if (formData.transfer_date) {
      const date = new Date(formData.transfer_date);
      if (!isNaN(date.getTime())) {
        const month = (date.getMonth() + 1).toString().padStart(2, "0");
        const day = date.getDate().toString().padStart(2, "0");
        const year = date.getFullYear();

        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, "0");
        const ampm = hours >= 12 ? "PM" : "AM";

        hours = hours % 12;
        hours = hours ? hours : 12;
        const formattedHours = hours.toString().padStart(2, "0");

        formattedData.transfer_date = `${month}/${day}/${year} ${formattedHours}:${minutes} ${ampm}`;
      }
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/evidence-custody-create/`,
        formattedData
      );

      toast.success("Custody record created successfully");
      setFormData({
        custody_id: "",
        evidence_id: "",
        from_person: "",
        to_person: "",
        transfer_date: "",
        location: "",
        mode_of_transfer: "",
        reason_for_transfer: "",
        confirmation_received: "",
        remarks: "",
      });
      fetchCustodyRecords();
    } catch (error) {
      if (error.response && error.response.data) {
        const errorData = error.response.data;
        if (typeof errorData === "object") {
          Object.keys(errorData).forEach((key) => {
            if (Array.isArray(errorData[key])) {
              toast.error(`${key}: ${errorData[key][0]}`);
            } else {
              toast.error(`${key}: ${errorData[key]}`);
            }
          });
        } else {
          toast.error("Failed to create custody record");
        }
      } else {
        toast.error("Failed to create custody record");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 mt-0 bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Evidence & Witness Management
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">
          Evidence Chain of custody
        </span>{" "}
      </div>
      <div className="flex justify-end mb-8">
        <button
          onClick={() => navigate("/manage-evidence")}
          className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
        >
          Manage Evidence chain
        </button>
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
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-gray-100 mt-15 space-y-6"
      >
        {/* Custody ID */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Custody ID</label>
          <input
            name="custody_id"
            value={formData.custody_id}
            onChange={handleChange}
            placeholder="Enter Custody ID"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Evidence ID */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Evidence ID</label>
          <input
            name="evidence_id"
            value={formData.evidence_id}
            onChange={handleChange}
            placeholder="Enter Evidence ID"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* From Person */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">From Person</label>
          <input
            name="from_person"
            value={formData.from_person}
            onChange={handleChange}
            placeholder="Enter From Person"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* To Person */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">To Person</label>
          <input
            name="to_person"
            value={formData.to_person}
            onChange={handleChange}
            placeholder="Enter To Person"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Transfer Date */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Transfer Date</label>
          <div className="flex-grow">
            <input
              name="transfer_date"
              value={formData.transfer_date}
              onChange={handleChange}
              type="datetime-local"
              placeholder="Select Transfer Date & Time"
              className="w-full border bg-white border-gray-300 rounded px-3 py-2"
            />
            <p className="text-xs text-gray-500 mt-1">
              Format: MM/DD/YYYY hh:mm AM|PM
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Location</label>
          <input
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Enter Location"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          />
        </div>

        {/* Mode of Transfer */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Mode of Transfer</label>
          <select
            name="mode_of_transfer"
            value={formData.mode_of_transfer}
            onChange={handleChange}
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2"
          >
            <option value="" disabled>
              Select Mode of Transfer
            </option>
            <option value="Physical">Physical</option>
            <option value="Digital">Digital</option>
            <option value="Court Submission">Court Submission</option>
            <option value="Hand-to-hand">Hand-to-hand</option>
          </select>
        </div>

        {/* Reason for Transfer */}
        <div className="flex items-start space-x-4">
          <label className="w-48 pt-2 text-gray-700">Reason for Transfer</label>
          <textarea
            name="reason_for_transfer"
            value={formData.reason_for_transfer}
            onChange={handleChange}
            rows="4"
            placeholder="Enter Reason for Transfer"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2 resize-y"
          />
        </div>

        {/* Confirmation Received */}
        <div className="flex items-center space-x-4">
          <label className="w-48 text-gray-700">Confirmation Received</label>
          <div className="flex items-center space-x-6 mt-1">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="confirmation_received"
                className="form-radio"
                checked={formData.confirmation_received === "Yes"}
                onChange={() => handleRadioChange("Yes")}
              />
              <span>Yes</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                name="confirmation_received"
                className="form-radio"
                checked={formData.confirmation_received === "No"}
                onChange={() => handleRadioChange("No")}
              />
              <span>No</span>
            </label>
          </div>
        </div>

        {/* Remarks */}
        <div className="flex items-start space-x-4">
          <label className="w-48 pt-2 text-gray-700">Remarks</label>
          <textarea
            name="remarks"
            value={formData.remarks}
            onChange={handleChange}
            rows="4"
            placeholder="Enter Remarks"
            className="flex-grow border bg-white border-gray-300 rounded px-3 py-2 resize-y"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-25">
          <button
            type="button"
            onClick={handleBack}
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
          >
            Back
          </button>
          <button
            type="submit"
            className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EvidenceChainOfCustodyForm;
