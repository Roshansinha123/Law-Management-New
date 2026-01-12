// import React, { useState, useEffect } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import axios from "axios";

// const DigitalEvidenceStorage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const [activeTab, setActiveTab] = useState("DigitalEvidenceStorage");

//   const [formData, setFormData] = useState({
//     evidence_id: "",
//     case_id: "",
//     case_number: "",
//     evidence_title: "",
//     evidence_type: "",
//     description: "",
//     uploaded_by: "",
//     uploaded_on: new Date().toISOString().slice(0, 16),
//   });

//   const [file, setFile] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);
//   const [evidenceData, setEvidenceData] = useState([]);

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

//   const formatDateForDisplay = (dateString) => {
//     if (!dateString) return "";

//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return "";

//       const options = {
//         year: 'numeric',
//         month: '2-digit',
//         day: '2-digit',
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: true
//       };
      
//       return date.toLocaleString('en-US', options).replace(',', '');
//     } catch (error) {
//       console.error("Error formatting date for display:", error);
//       return "";
//     }
//   };

//   // Fetch data on component mount
//   useEffect(() => {
//     fetchEvidenceData();
//   }, []);

//   const fetchEvidenceData = async () => {
//     try {
//       const response = await axios.get(
//         `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/digital-evidence-list/`
//       );
//       setEvidenceData(response.data);
//     } catch (error) {
//       console.error("Error fetching evidence data:", error);
      
//     }
//   };

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
//     switch (tab) {
//       case "DigitalEvidenceStorage":
//         navigate("/digital-evidence-storage");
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

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const formatDateForAPI = (dateString) => {
//     if (!dateString) return "";
    
//     try {
//       const date = new Date(dateString);
//       if (isNaN(date.getTime())) return "";
      
//       return date.toISOString();
//     } catch (error) {
//       console.error("Error formatting date for API:", error);
//       return "";
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !formData.evidence_id ||
//       !formData.case_id ||
//       !formData.evidence_title ||
//       !formData.evidence_type
//     ) {
//       toast.error("Please fill all required fields");
//       return;
//     }

//     try {
//       setIsLoading(true);

//       const submitData = new FormData();
//       const formattedData = {
//         ...formData,
//         uploaded_on: formatDateForAPI(formData.uploaded_on),
//       };

//       Object.keys(formattedData).forEach((key) => {
//         submitData.append(key, formattedData[key]);
//       });

//       if (file) {
//         submitData.append("evidence_file", file);
//       }

//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/digital-evidence-create/`,
//         submitData,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//           timeout: 15000,
//         }
//       );

//       if (response.status === 201 || response.status === 200) {
//         toast.success("Evidence saved successfully!");
//         setFormData({
//           evidence_id: "",
//           case_id: "",
//           case_number: "",
//           evidence_title: "",
//           evidence_type: "",
//           description: "",
//           uploaded_by: "",
//           uploaded_on: new Date().toISOString().slice(0, 16),
//         });
//         setFile(null);
//         fetchEvidenceData();
//       }
//       setIsLoading(false);
//     } catch (error) {
//       console.error("Error saving evidence:", error);

//       if (error.response?.data) {
//         const errorData = error.response.data;
//         if (typeof errorData === "object") {
//           Object.keys(errorData).forEach((field) => {
//             const messages = errorData[field];
//             if (Array.isArray(messages)) {
//               messages.forEach((message) => {
//                 toast.error(`${field}: ${message}`);
//               });
//             } else if (typeof messages === "string") {
//               toast.error(`${field}: ${messages}`);
//             }
//           });
//         } else if (typeof errorData === "string") {
//           toast.error(errorData);
//         }
//       } else if (error.code === "ECONNABORTED") {
//         toast.error("Request timed out. Please try again.");
//       } else {
//         toast.error("Failed to save evidence");
//       }

//       setIsLoading(false);
//     }
//   };

//   const handleBack = () => {
//     navigate(-1);
//   };

//   return (
//     <div className="p-6 bg-gray-100 space-y-6 mt-0">
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* Breadcrumb */}
//       <div className="text-xl text-gray-600 mb-8 mt-0">
//         <span className="cursor-pointer hover:underline">
//           Evidence And Witness Management
//         </span>{" "}
//         &nbsp;❯&nbsp;
//         <span className="cursor-pointer hover:underline">
//           DigitalEvidenceStorage
//         </span>{" "}
//       </div>
//       <div className="flex justify-end mb-8">
//         <span>
//           <button
//             onClick={() => navigate("/manage-evidence-digital")}
//             className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//           >
//             Manage Evidence Digital
//           </button>
//         </span>
//       </div>
      
//       {/* Tabs */}
//       <div className="flex justify-between gap-2 overflow-x-auto mb-10">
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
//       <form onSubmit={handleSubmit} className="p-6 rounded space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div>
//             <label className="block text-gray-700">Evidence ID*</label>
//             <input
//               name="evidence_id"
//               value={formData.evidence_id}
//               onChange={handleInputChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700">Case ID*</label>
//             <input
//               name="case_id"
//               value={formData.case_id}
//               onChange={handleInputChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-gray-700">Case Number</label>
//             <input
//               name="case_number"
//               value={formData.case_number}
//               onChange={handleInputChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             />
//           </div>
//         </div>

//         <div>
//           <label className="block text-gray-700">Evidence Title*</label>
//           <input
//             name="evidence_title"
//             value={formData.evidence_title}
//             onChange={handleInputChange}
//             className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-gray-700">Evidence Type*</label>
//           <select
//             name="evidence_type"
//             value={formData.evidence_type}
//             onChange={handleInputChange}
//             className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             required
//           >
//             <option value="">Select</option>
//             <option value="Document">Document</option>
//             <option value="Image">Image</option>
//             <option value="Video">Video</option>
//             <option value="Photo">Photo</option>
//             <option value="Audio">Audio</option>
//             <option value="Other">Other</option>
//           </select>
//         </div>

//         <div>
//           <label className="block text-gray-700">Evidence Description</label>
//           <textarea
//             name="description"
//             value={formData.description}
//             onChange={handleInputChange}
//             rows="4"
//             className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//             placeholder="Enter detailed description..."
//           ></textarea>
//         </div>

//         <div className="flex items-center space-x-4 mt-5 mb-10">
//           <label className="text-gray-800 whitespace-nowrap">Upload Evidence File</label>
//           <input type="file" onChange={handleFileChange} className="w-full max-w-xs" />
//           <span className="text-sm text-gray-500 bg-white whitespace-nowrap">
//             (pdf, jpg, docx or any other format)
//           </span>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-gray-700">Uploaded By*</label>
//             <input
//               name="uploaded_by"
//               value={formData.uploaded_by}
//               onChange={handleInputChange}
//               className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//               required
//             />
//           </div>
//           <div>
//   <label className="block text-gray-700">Uploaded On</label>
//   <input
//     name="uploaded_on"
//     type="datetime-local"
//     value={formData.uploaded_on}
//     onChange={handleInputChange}
//     className="w-full border bg-white border-gray-300 rounded px-3 py-2"
//   />
// </div>

//         </div>
        
//         <div className="flex justify-center gap-4 mt-15">
//           <button
//             onClick={handleBack}
//             className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
//           >
//             Back
//           </button>
//           <button
//             type="submit"
//             className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
//             disabled={isLoading}
//           >
//             {isLoading ? "Saving..." : "Save"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default DigitalEvidenceStorage;

import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const DigitalEvidenceStorage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState("DigitalEvidenceStorage");

  const [formData, setFormData] = useState({
    evidence_id: "",
    case_id: "",
    case_number: "",
    evidence_title: "",
    evidence_type: "",
    description: "",
    uploaded_by: "",
    uploaded_on: new Date().toISOString().slice(0, 16),
  });

  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [evidenceData, setEvidenceData] = useState([]);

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

  const fetchEvidenceData = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/digital-evidence-list/`
      );
      setEvidenceData(response.data);
    } catch (error) {
      console.error("Error fetching evidence data:", error);
    }
  };

  useEffect(() => {
    fetchEvidenceData();
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    switch (tab) {
      case "DigitalEvidenceStorage":
        navigate("/digital-evidence-storage");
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const formatDateForAPI = (dateString) => {
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? "" : date.toISOString();
    } catch {
      return "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.evidence_id || !formData.case_id || !formData.evidence_title || !formData.evidence_type) {
      toast.error("Please fill all required fields");
      return;
    }

    try {
      setIsLoading(true);
      const submitData = new FormData();
      const formattedData = { ...formData, uploaded_on: formatDateForAPI(formData.uploaded_on) };
      Object.keys(formattedData).forEach((key) => submitData.append(key, formattedData[key]));
      if (file) submitData.append("evidence_file", file);

      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/evidence-witness-management/digital-evidence-create/`,
        submitData,
        { headers: { "Content-Type": "multipart/form-data" }, timeout: 15000 }
      );

      if ([200, 201].includes(response.status)) {
        toast.success("Evidence saved successfully!");
        setFormData({
          evidence_id: "", case_id: "", case_number: "", evidence_title: "",
          evidence_type: "", description: "", uploaded_by: "",
          uploaded_on: new Date().toISOString().slice(0, 16),
        });
        setFile(null);
        fetchEvidenceData();
      }
    } catch (error) {
      console.error("Error saving evidence:", error);
      const errorData = error.response?.data;

      if (errorData) {
        if (typeof errorData === "object") {
          Object.entries(errorData).forEach(([field, messages]) => {
            (Array.isArray(messages) ? messages : [messages]).forEach((msg) =>
              toast.error(`${field}: ${msg}`)
            );
          });
        } else {
          toast.error(errorData);
        }
      } else if (error.code === "ECONNABORTED") {
        toast.error("Request timed out. Please try again.");
      } else {
        toast.error("Failed to save evidence");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => navigate(-1);

  return (
    <div className="p-6 bg-gray-100 space-y-6 mt-0">
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="text-xl text-gray-600 mb-8 mt-0">
        <span className="cursor-pointer hover:underline">Evidence And Witness Management</span>
        &nbsp;❯&nbsp;
        <span className="cursor-pointer hover:underline">DigitalEvidenceStorage</span>
      </div>

      <div className="flex justify-end mb-8">
        <button
          onClick={() => navigate("/manage-evidence-digital")}
          className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded text-sm"
        >
          Manage Evidence Digital
        </button>
      </div>

      <div className="flex justify-between gap-2 overflow-x-auto mb-10">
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

      <form onSubmit={handleSubmit} className="mt-15 space-y-6 ">
        {/* Horizontal Fields */}
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  {["evidence_id", "case_id", "case_number"].map((field) => (
    <div className="flex items-center gap-2" key={field}>
      <label className="text-gray-700 min-w-[120px]">
        {field === "evidence_id"
          ? "Evidence ID*"
          : field === "case_id"
          ? "Case ID*"
          : "Case Number"}
      </label>
      <input
        name={field}
        value={formData[field]}
        onChange={handleInputChange}
        className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
        required={["evidence_id", "case_id"].includes(field)}
        placeholder={
          field === "evidence_id"
            ? "Enter Evidence ID"
            : field === "case_id"
            ? "Enter Case ID"
            : "Enter Case Number"
        }
      />
    </div>
  ))}
</div>


        {/* Title */}
        <div className="flex items-center gap-4">
          <label className="text-gray-700 min-w-[120px]">Evidence Title*</label>
          <input
            name="evidence_title"
            value={formData.evidence_title}
            placeholder="Enter Evidence Title"
            onChange={handleInputChange}
            className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
            required
          />
        </div>

        {/* Type */}
        <div className="flex items-center gap-4">
          <label className="text-gray-700 min-w-[120px]">Evidence Type*</label>
          <select
            name="evidence_type"
            value={formData.evidence_type}
            onChange={handleInputChange}
            className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
            required
          >
            <option value="">Select</option>
            <option value="Document">Document</option>
            <option value="Image">Image</option>
            <option value="Video">Video</option>
            <option value="Photo">Photo</option>
            <option value="Audio">Audio</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Description */}
        <div className="flex items-start gap-4">
          <label className="text-gray-700 min-w-[120px] pt-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            rows="4"
            className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
            placeholder="Enter detailed description..."
          ></textarea>
        </div>

        {/* File Upload */}
        <div className="flex items-center gap-4">
          <label className="text-gray-800  min-w-[120px]">Upload File</label>
          <input type="file" onChange={handleFileChange} className="max-w-xs bg-white p-2" />
          <span className="text-sm text-gray-500">(pdf, jpg, docx, etc.)</span>
        </div>

        {/* Uploaded By & On */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-4">
            <label className="text-gray-700 min-w-[120px]">Uploaded By*</label>
            <input
              name="uploaded_by"
              value={formData.uploaded_by}
              onChange={handleInputChange}
              className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-gray-700 min-w-[120px]">Uploaded On</label>
            <input
              name="uploaded_on"
              type="datetime-local"
              value={formData.uploaded_on}
              onChange={handleInputChange}
              className="flex-1 border bg-white border-gray-300 rounded px-3 py-2"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-25">
          <button
            onClick={handleBack}
            type="button"
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
          >
            {isLoading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DigitalEvidenceStorage;
