/* eslint-disable no-unused-vars */
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const LegalCaseSearch = () => {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("AI-Powered Case Law Suggestions");
//   const [file, setFile] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   const tabs = [
//     "AI-Powered Case Law Suggestions",
//     "Web Scrapping For Latest Judgments",
//     "Search Case By Keywords",
//   ];

//   const lawyers = [
//     "Shudhanshu Sharma",
//     "Aakruti Pandey",
//     "Divya Tripathi",
//     "Anuj Mishra",
//   ];

//   const caseTypes = ["Civil Case", "Property", "Domestic", "Criminal Case"];

//   const jurisdictions = [
//     "Supreme Court",
//     "High Court",
//     "District Court",
//     "Family Court",
//   ];

//   const caseStatuses = ["Active", "Pending", "Closed", "Under Review"];

//   const initialFormData = {
//     case_id: "0124",
//     client_name: "Jackson",
//     case_type: "",
//     lawyer_name: "",
//     legal_issue: "",
//     relevant_case_laws: "",
//     suggested_case_laws: "",
//     judgment_summary: "At vero eos et accusamus et iusto odio dignissimos ducimus...",
//     legal_precedents: "",
//     jurisdiction: "",
//     case_status: "",
//     date_of_research: "",
//     assigned_by: "",
//     researcher_notes: "",
//     tags: ["Legal", "CaseLaw", "Court", "Sections"],
//   };

//   const [formData, setFormData] = useState(initialFormData);

//   useEffect(() => {
//     const loadData = () => {
//       try {
//         const storedData = localStorage.getItem("legalCaseData");
//         if (storedData) {
//           const parsedData = JSON.parse(storedData);
//           setFormData(prev => ({
//             ...prev,
//             ...parsedData,
//           }));
//         }
//       } catch (error) {
//         console.error("Error loading data from localStorage:", error);
//         toast.error("Failed to load saved data");
//       }
//     };

//     loadData();
//   }, []);

//   // Set active tab based on current route
//   useEffect(() => {
//     const path = window.location.pathname;
//     if (path.includes("web-scraping-judgments")) {
//       setActiveTab("Web Scrapping For Latest Judgments");
//     } else if (path.includes("search-by-keywords")) {
//       setActiveTab("Search Case By Keywords");
//     } else {
//       setActiveTab("AI-Powered Case Law Suggestions");
//     }
//   }, []);

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
//     console.log(`Switched to tab: ${tab}`);

//     switch (tab) {
//       case "AI-Powered Case Law Suggestions":
//         navigate("/legal-case-search");
//         break;
//       case "Web Scrapping For Latest Judgments":
//         navigate("/web-scraping-judgments");
//         break;
//       case "Search Case By Keywords":
//         navigate("/search-by-keywords");
//         break;
//       default:
//         break;
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files[0];
//     if (selectedFile) {
//       if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
//         toast.error("File size should be less than 5MB");
//         return;
//       }
//       setFile(selectedFile);
//       toast.success(`${selectedFile.name} selected`);
//     }
//   };

//   const handleUpload = () => {
//     if (!file) {
//       toast.warning("Please select a file first");
//       return;
//     }

//     setIsLoading(true);
//     // Simulate upload
//     setTimeout(() => {
//       setIsLoading(false);
//       toast.success("File uploaded successfully");
//       setFile(null);
//     }, 2000);
//   };

//   const handleSave = () => {
//     if (!formData.case_id || !formData.client_name) {
//       toast.warning("Please fill in all required fields");
//       return;
//     }

//     try {
//       localStorage.setItem("legalCaseData", JSON.stringify(formData));
//       toast.success("Legal case data saved successfully");
//     } catch (error) {
//       console.error("Failed to save data:", error);
//       toast.error("Failed to save legal case data");
//     }
//   };

//   const handleNext = () => {
//     const requiredFields = ["case_id", "client_name", "case_type", "legal_issue"];
//     const missingFields = requiredFields.filter(field => !formData[field]);

//     if (missingFields.length > 0) {
//       toast.error(`Please fill in all required fields: ${missingFields.join(", ")}`);
//       return;
//     }

//     navigate("/ai-powered-suggestions", {
//       state: {
//         caseId: formData.case_id,
//         clientName: formData.client_name,
//       },
//     });
//   };

//   const removeTag = (tagToRemove) => {
//     setFormData(prev => ({
//       ...prev,
//       tags: prev.tags.filter(tag => tag !== tagToRemove),
//     }));
//   };

//   const addTag = (e) => {
//     if (e.key === "Enter" && e.target.value.trim()) {
//       const newTag = e.target.value.trim();
//       if (!formData.tags.includes(newTag)) {
//         setFormData(prev => ({
//           ...prev,
//           tags: [...prev.tags, newTag],
//         }));
//         e.target.value = "";
//       } else {
//         toast.warning("Tag already exists");
//       }
//     }
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen p-4 md:p-8">
//       <ToastContainer position="top-right" autoClose={3000} />

//       {/* Breadcrumb */}
//       <div className="text-xl text-gray-800 mb-4">
//         <span
//           className="cursor-pointer hover:underline"
//           onClick={() => navigate("/legal-research")}
//         >
//           Legal Research
//         </span>{" "}
//         &nbsp;❯&nbsp;
//         <span
//           className="cursor-pointer hover:underline"
//           onClick={() => navigate("/case-law-reference")}
//         >
//           Case Law Reference
//         </span>{" "}
//         &nbsp;❯&nbsp;
//         <span className="font-semibold text-black">Case Information</span>
//         <div className="flex justify-end">
//           <button
//             onClick={() => navigate("/case-management")}
//             className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
//           >
//             Legal Search Management
//           </button>
//         </div>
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
//                 : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       <div>
//         <h2 className="text-lg font-semibold mb-6">Case Information</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {/* Left Column */}
//           <div className="space-y-4">
//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Case ID*</label>
//               <input
//                 type="text"
//                 name="case_id"
//                 value={formData.case_id}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//                 required
//               />
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Client Name*</label>
//               <input
//                 type="text"
//                 name="client_name"
//                 placeholder="Enter client name"
//                 value={formData.client_name}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//                 required
//               />
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Case Type*</label>
//               <select
//                 name="case_type"
//                 value={formData.case_type}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//                 required
//               >
//                 <option value="">Select case type</option>
//                 {caseTypes.map((type, i) => (
//                   <option key={i} value={type}>
//                     {type}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Lawyer Name</label>
//               <select
//                 name="lawyer_name"
//                 value={formData.lawyer_name}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select lawyer</option>
//                 {lawyers.map((lawyer, i) => (
//                   <option key={i} value={lawyer}>
//                     {lawyer}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Legal Issue*</label>
//               <input
//                 type="text"
//                 name="legal_issue"
//                 placeholder="Enter legal issue"
//                 value={formData.legal_issue}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//                 required
//               />
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Jurisdiction</label>
//               <select
//                 name="jurisdiction"
//                 value={formData.jurisdiction}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select jurisdiction</option>
//                 {jurisdictions.map((jurisdiction, i) => (
//                   <option key={i} value={jurisdiction}>
//                     {jurisdiction}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex items-center">
//               <label className="w-40 text-sm font-medium">Case Status</label>
//               <select
//                 name="case_status"
//                 value={formData.case_status}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select status</option>
//                 {caseStatuses.map((status, i) => (
//                   <option key={i} value={status}>
//                     {status}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Right Column */}
//           <div className="space-y-4">
//             <div className="flex items-center">
//               <label className="w-48 text-sm font-medium">
//                 Relevant Case Laws
//               </label>
//               <select
//                 name="relevant_case_laws"
//                 value={formData.relevant_case_laws}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select relevant case law</option>
//                 <option value="Case Law 1">Case Law 1</option>
//                 <option value="Case Law 2">Case Law 2</option>
//                 <option value="Case Law 3">Case Law 3</option>
//               </select>
//             </div>

//             <div className="flex items-center">
//               <label className="w-48 text-sm font-medium">
//                 Suggested Case Laws
//               </label>
//               <select
//                 name="suggested_case_laws"
//                 value={formData.suggested_case_laws}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select suggested case law</option>
//                 <option value="Suggested Case 1">Suggested Case 1</option>
//                 <option value="Suggested Case 2">Suggested Case 2</option>
//                 <option value="Suggested Case 3">Suggested Case 3</option>
//               </select>
//             </div>

//             <div className="flex items-center">
//               <label className="w-48 text-sm font-medium">
//                 Legal Precedents
//               </label>
//               <input
//                 type="text"
//                 name="legal_precedents"
//                 placeholder="Enter legal precedents"
//                 value={formData.legal_precedents}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               />
//             </div>

//             <div className="flex items-center">
//               <label className="w-48 text-sm font-medium">
//                 Date of Research
//               </label>
//               <input
//                 type="date"
//                 name="date_of_research"
//                 value={formData.date_of_research}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               />
//             </div>

//             <div className="flex items-center">
//               <label className="w-48 text-sm font-medium">Assigned By</label>
//               <select
//                 name="assigned_by"
//                 value={formData.assigned_by}
//                 onChange={handleChange}
//                 className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               >
//                 <option value="">Select assignee</option>
//                 <option value="Senior Partner">Senior Partner</option>
//                 <option value="Case Manager">Case Manager</option>
//                 <option value="Lead Attorney">Lead Attorney</option>
//               </select>
//             </div>
//           </div>
//         </div>

//         {/* Full Width Fields */}
       
//         <div className="mt-6 space-y-6">

//   {/* Judgment Summary */}
//   <div className="flex items-start gap-6 flex-wrap">
//     <label className="w-34 text-sm font-medium pt-2">
//       Judgment Summary
//     </label>
//     <textarea
//       name="judgment_summary"
//       rows={4}
//       value={formData.judgment_summary}
//       onChange={handleChange}
//       placeholder="Enter judgment summary..."
//       className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full"
//     />
//   </div>

//   {/* Researcher Notes */}
//   <div className="flex items-start gap-6 flex-wrap">
//     <label className="w-34 text-sm font-medium  pt-2">
//       Researcher Notes
//     </label>
//     <textarea
//       name="researcher_notes"
//       rows={3}
//       value={formData.researcher_notes}
//       onChange={handleChange}
//       placeholder="Enter researcher notes..."
//       className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full"
//     />
//   </div>

//   {/* Tags */}
//   <div className="flex items-start gap-6 flex-wrap">
//     <label className="w-34 text-sm font-medium  pt-2">Tags</label>
//     <div className="flex-1">
//       <div className="flex flex-wrap gap-2 mb-2">
//         {formData.tags.map((tag, index) => (
//           <span
//             key={index}
//             className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md border border-gray-300 flex items-center gap-1"
//           >
//             {tag}
//             <button
//               onClick={() => removeTag(tag)}
//               className="text-gray-800 text-lg hover:text-red-600"
//               aria-label={`Remove ${tag}`}
//             >
//               ×
//             </button>
//           </span>
//         ))}
//       </div>
//       <input
//         type="text"
//         onKeyDown={addTag}
//         placeholder="Add new tag and press Enter"
//         className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full"
//       />
//     </div>
//   </div>

//   {/* Document Upload */}
//   <div className="flex items-start gap-6 flex-wrap">
//     <label className="w-34 text-sm font-medium  pt-2">
//       Document Upload
//     </label>
//     <div className="flex-1">
//       <div className="flex items-center gap-2">
//         <label className="flex items-center gap-2 border bg-white border-gray-300 px-3 py-2 rounded-md text-sm cursor-pointer w-full md:w-auto">
//           <span className="truncate w-40">
//             {file ? file.name : "Choose file..."}
//           </span>
//           <input
//             type="file"
//             className="hidden"
//             onChange={handleFileChange}
//             accept=".pdf,.doc,.docx,.txt"
//           />
//         </label>
//         <button
//           onClick={handleUpload}
//           disabled={isLoading}
//           className="bg-[#2B4B65] text-white px-4 py-2 rounded-md hover:bg-[#202f3d] transition flex items-center gap-1 disabled:opacity-50"
//         >
//           {isLoading ? "Uploading..." : (
//             <>
//               <span>⬆️</span> Upload
//             </>
//           )}
//         </button>
//       </div>
//       <p className="text-xs text-gray-500 mt-1">
//         Supported formats: PDF, DOC, DOCX, TXT (Max 5MB)
//       </p>
//     </div>
//   </div>
// </div>

//       </div>

//       {/* Buttons */}
//       <div className="mt-25 flex justify-center gap-4">
//         <button
//           onClick={handleSave}
//           className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61] transition"
//         >
//           Save
//         </button>
//         <button
//           type="button"
//           className="bg-gray-100 hover:bg-gray-200 border border-gray-400 px-4 py-2 rounded text-sm"
//           onClick={handleNext}
//         >
//          next
//         </button>
//         <button
//           onClick={() => {
//             const confirmReset = window.confirm("Are you sure you want to reset all fields?");
//             if (confirmReset) {
//               setFormData(initialFormData);
//               toast.success("Form reset successfully");
//             }
//           }}
//           className="border border-gray-400 bg-gray-100 px-6 py-2 rounded text-sm hover:bg-gray-200 transition"
//         >
//           Reset
//         </button>
//       </div>
//     </div>
//   );
// };

// export default LegalCaseSearch;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const LegalCaseSearch = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("AI-Powered Case Law Suggestions");
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const tabs = [
    "AI-Powered Case Law Suggestions",
    "Web Scrapping For Latest Judgments",
    "Search Case By Keywords",
  ];

  const lawyers = [
    "Shudhanshu Sharma",
    "Aakruti Pandey",
    "Divya Tripathi",
    "Anuj Mishra",
  ];

  const caseTypes = ["Civil Case", "Property", "Domestic", "Criminal Case"];

  const jurisdictions = [
    "Supreme Court",
    "High Court",
    "District Court",
    "Family Court",
  ];

  const caseStatuses = ["Active", "Pending", "Closed", "Under Review"];

  const initialFormData = {
    case_id: "",
    client_name: "",
    case_type: "",
    lawyer_name: "",
    legal_issue: "",
    jurisdiction: "",
    case_status: "",
    assigned_by: "",
    researcher_notes: "",
    tags: [],
    upload_document: null,
    // Fields that will be populated after API call
    relevant_acts: [],
    suggested_case_laws: [],
    judgment_summary: "",
    legal_precedents_used: "",
    date_of_research: "",
  };

  const [formData, setFormData] = useState(initialFormData);

  const availableTags = [
    "Legal",
    "CaseLaw",
    "Court",
    "Sections",
    "Criminal",
    "Civil",
    "Constitutional",
    "Commercial",
    "Property",
    "Family",
    "Labour",
    "Tax",
    "Corporate",
    "Environmental",
    "Human Rights",
    "Freedom",
    "Speech",
    "Expression",
    "Article",
    "false charge",
    "IPC 420",
    "warrantless arrest",
  ];

  useEffect(() => {
    const loadData = () => {
      try {
        const storedData = localStorage.getItem("legalCaseData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setFormData((prev) => ({
            ...prev,
            ...parsedData,
          }));
        }
      } catch (error) {
        console.error("Error loading data from localStorage:", error);
        toast.error("Failed to load saved data");
      }
    };

    loadData();
  }, []);

  // Set active tab based on current route
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes("web-scraping-judgments")) {
      setActiveTab("Web Scrapping For Latest Judgments");
    } else if (path.includes("search-by-keywords")) {
      setActiveTab("Search Case By Keywords");
    } else {
      setActiveTab("AI-Powered Case Law Suggestions");
    }
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    console.log(`Switched to tab: ${tab}`);

    switch (tab) {
      case "AI-Powered Case Law Suggestions":
        navigate("/legal-case-search");
        break;
      case "Web Scrapping For Latest Judgments":
        navigate("/web-scraping-judgments");
        break;
      case "Search Case By Keywords":
        navigate("/search-by-keywords");
        break;
      default:
        break;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) {
        // 5MB limit
        toast.error("File size should be less than 5MB");
        return;
      }
      setFile(selectedFile);
      toast.success(`${selectedFile.name} selected`);
    }
  };

  const handleUpload = () => {
    if (!file) {
      toast.warning("Please select a file first");
      return;
    }

    setIsLoading(true);
    // Simulate upload
    setTimeout(() => {
      setIsLoading(false);
      toast.success("File uploaded successfully");
      setFormData((prev) => ({
        ...prev,
        upload_document: file.name,
      }));
      // Don't clear the file here - we need it for the API call
      // setFile(null);
    }, 2000);
  };

  const handleTagRemove = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleTagAdd = (tagToAdd) => {
    if (!formData.tags.includes(tagToAdd)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagToAdd],
      }));
    } else {
      toast.info("Tag already added");
    }
  };

  const handleAddCustomTag = (e) => {
    if (e.key === "Enter" && e.target.value.trim()) {
      const newTag = e.target.value.trim();
      if (!availableTags.includes(newTag)) {
        availableTags.push(newTag);
      }
      handleTagAdd(newTag);
      e.target.value = "";
    }
  };

  const handleAIPoweredSearch = async () => {
    // Validate required fields
    if (
      !formData.case_id ||
      !formData.client_name ||
      !formData.case_type ||
      !formData.legal_issue
    ) {
      toast.error(
        "Please fill in all required fields: Case ID, Client Name, Case Type, and Legal Issue."
      );
      return;
    }

    if (!file) {
      toast.error("Please select and upload a document before proceeding.");
      return;
    }

    setIsSearching(true);

    try {
      // Create FormData for multipart/form-data request
      const formDataToSend = new FormData();

      // Add all form fields
      formDataToSend.append("case_id", formData.case_id);
      formDataToSend.append("client_name", formData.client_name);
      formDataToSend.append("case_type", formData.case_type);
      formDataToSend.append("lawyer_name", formData.lawyer_name);
      formDataToSend.append("legal_issue", formData.legal_issue);
      formDataToSend.append("jurisdiction", formData.jurisdiction);
      formDataToSend.append("case_status", formData.case_status);
      formDataToSend.append("assigned_by", formData.assigned_by);
      formDataToSend.append("researcher_notes", formData.researcher_notes);

      // Add tags as JSON string (or check with your backend how it expects tags)
      formDataToSend.append("tags", JSON.stringify(formData.tags));

      // Add the actual file object
      formDataToSend.append("upload_document", file);

      // POST request to create legal research with FormData
      const createResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/legal-research-create/`,
        {
          method: "POST",
          // Remove Content-Type header - let the browser set it automatically for FormData
          body: formDataToSend,
        }
      );

      if (!createResponse.ok) {
        const errorData = await createResponse.json();
        console.error("API Error:", errorData);
        throw new Error(`HTTP error! status: ${createResponse.status}`);
      }

      const createResult = await createResponse.json();

      // Store the case_id in localStorage
      localStorage.setItem("legalResearchCaseId", formData.case_id);

      toast.success(
        "Legal research created successfully! Fetching AI suggestions..."
      );

      // GET request to fetch the legal research details
      const getResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/get-legal-research/${formData.case_id}/`
      );

      if (!getResponse.ok) {
        throw new Error(`HTTP error! status: ${getResponse.status}`);
      }

      const researchData = await getResponse.json();

      // Auto-fill the form with the fetched data
      setFormData((prev) => ({
        ...prev,
        relevant_acts: researchData.relevant_acts || [],
        suggested_case_laws: researchData.suggested_case_laws || [],
        judgment_summary: researchData.judgment_summary || "",
        legal_precedents_used: researchData.legal_precedents_used || "",
        date_of_research: researchData.date_of_research || "",
      }));

      setHasSearched(true);
      toast.success(
        "AI-powered suggestions retrieved and populated successfully!"
      );
    } catch (error) {
      console.error("Error during AI-powered search:", error);
      toast.error(`Failed to fetch AI suggestions: ${error.message}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSave = () => {
    if (!formData.case_id || !formData.client_name) {
      toast.warning("Please fill in all required fields");
      return;
    }

    try {
      // Save form data without file object (since we can't serialize File objects to JSON)
      const dataToSave = {
        ...formData,
        upload_document: file ? file.name : formData.upload_document,
      };
      localStorage.setItem("legalCaseData", JSON.stringify(dataToSave));
      toast.success("Legal case data saved successfully");
    } catch (error) {
      console.error("Failed to save data:", error);
      toast.error("Failed to save legal case data");
    }
  };

  const handleNext = () => {
    const requiredFields = [
      "case_id",
      "client_name",
      "case_type",
      "legal_issue",
    ];
    const missingFields = requiredFields.filter((field) => !formData[field]);

    if (missingFields.length > 0) {
      toast.error(
        `Please fill in all required fields: ${missingFields.join(", ")}`
      );
      return;
    }

    navigate("/ai-powered-suggestions", {
      state: {
        caseId: formData.case_id,
        clientName: formData.client_name,
      },
    });
  };

  const handleReset = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to reset all fields?"
    );
    if (confirmReset) {
      setFormData(initialFormData);
      setHasSearched(false);
      setFile(null);
      toast.success("Form reset successfully");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Breadcrumb */}
      <div className="text-xl text-gray-800 mb-4">
        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate("/legal-research")}
        >
          Legal Research
        </span>{" "}
        &nbsp;❯&nbsp;
        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate("/case-law-reference")}
        >
          Case Law Reference
        </span>{" "}
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Case Information</span>
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/case-management")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
          >
            Legal Search Management
          </button>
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

      <div>
        <h2 className="text-lg font-semibold mb-6">Case Information</h2>

        {/* POST API Fields - Top Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h3 className="text-md font-medium mb-4 text-gray-800">
            Basic Case Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Case ID*</label>
                <input
                  type="text"
                  name="case_id"
                  value={formData.case_id}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  placeholder="Enter case ID"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Client Name*</label>
                <input
                  type="text"
                  name="client_name"
                  placeholder="Enter client name"
                  value={formData.client_name}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  required
                />
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Case Type*</label>
                <select
                  name="case_type"
                  value={formData.case_type}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  required
                >
                  <option value="">Select case type</option>
                  {caseTypes.map((type, i) => (
                    <option key={i} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Lawyer Name</label>
                <select
                  name="lawyer_name"
                  value={formData.lawyer_name}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Select lawyer</option>
                  {lawyers.map((lawyer, i) => (
                    <option key={i} value={lawyer}>
                      {lawyer}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Jurisdiction</label>
                <select
                  name="jurisdiction"
                  value={formData.jurisdiction}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Select jurisdiction</option>
                  {jurisdictions.map((jurisdiction, i) => (
                    <option key={i} value={jurisdiction}>
                      {jurisdiction}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Case Status</label>
                <select
                  name="case_status"
                  value={formData.case_status}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Select status</option>
                  {caseStatuses.map((status, i) => (
                    <option key={i} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">Assigned By</label>
                <select
                  name="assigned_by"
                  value={formData.assigned_by}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                >
                  <option value="">Select assignee</option>
                  <option value="Senior Partner">Senior Partner</option>
                  <option value="Case Manager">Case Manager</option>
                  <option value="Lead Attorney">Lead Attorney</option>
                </select>
              </div>
            </div>
          </div>

          {/* Full Width Fields for POST API */}
          <div className="mt-6 space-y-4">
            <div className="flex items-center">
              <label className="w-40 text-sm font-medium">Legal Issue*</label>
              <input
                type="text"
                name="legal_issue"
                placeholder="Enter legal issue"
                value={formData.legal_issue}
                onChange={handleChange}
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                required
              />
            </div>

            <div className="flex items-start">
              <label className="w-40 text-sm font-medium pt-2">
                Researcher Notes
              </label>
              <textarea
                name="researcher_notes"
                rows={3}
                value={formData.researcher_notes}
                onChange={handleChange}
                placeholder="Enter researcher notes..."
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>

            {/* Tags */}
            <div className="flex items-start">
              <label className="w-40 text-sm font-medium pt-2">Tags</label>
              <div className="flex-1">
                <div className="flex flex-wrap gap-2 mb-2">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md border border-gray-300 flex items-center gap-1"
                    >
                      {tag}
                      <button
                        onClick={() => handleTagRemove(tag)}
                        className="text-gray-800 text-lg hover:text-red-600"
                        aria-label={`Remove ${tag}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {availableTags
                      .filter((tag) => !formData.tags.includes(tag))
                      .slice(0, 10)
                      .map((tag, index) => (
                        <button
                          key={index}
                          onClick={() => handleTagAdd(tag)}
                          className="inline-flex items-center bg-white text-gray-600 px-3 py-1 rounded-full text-sm border border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                        >
                          + {tag}
                        </button>
                      ))}
                  </div>

                  <input
                    type="text"
                    onKeyDown={handleAddCustomTag}
                    placeholder="Add custom tag and press Enter"
                    className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full"
                  />
                </div>
              </div>
            </div>

            {/* Document Upload */}
            <div className="flex items-start">
              <label className="w-40 text-sm font-medium pt-2">
                Document Upload*
              </label>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-2 border bg-white border-gray-300 px-3 py-2 rounded-md text-sm cursor-pointer w-full md:w-auto">
                    <span className="truncate w-40">
                      {file
                        ? file.name
                        : formData.upload_document
                        ? formData.upload_document
                        : "Choose file..."}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.txt"
                    />
                  </label>
                  <button
                    onClick={handleUpload}
                    disabled={isLoading}
                    className="bg-[#2B4B65] text-white px-4 py-2 rounded-md hover:bg-[#202f3d] transition flex items-center gap-1 disabled:opacity-50"
                  >
                    {isLoading ? (
                      "Uploading..."
                    ) : (
                      <>
                        <span>⬆️</span> Upload
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Supported formats: PDF, DOC, DOCX, TXT (Max 5MB) - Required
                  field
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Search Button */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleAIPoweredSearch}
            disabled={isSearching}
            className={`px-8 py-3 rounded-md text-sm font-medium transition-colors ${
              isSearching
                ? "bg-gray-400 text-white cursor-not-allowed"
                : "bg-[#2B4B65] hover:bg-[#334c61] text-white"
            }`}
          >
            {isSearching ? (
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
                Getting AI Suggestions...
              </span>
            ) : (
              "Get AI-Powered Case Law Suggestions"
            )}
          </button>
        </div>

        {/* GET API Results - Bottom Section */}
        {hasSearched && (
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-md font-medium mb-4 text-gray-800">
              AI-Generated Research Results
            </h3>

            <div className="space-y-6">
              {/* Date of Research */}
              <div className="flex items-center">
                <label className="w-40 text-sm font-medium">
                  Date of Research
                </label>
                <input
                  type="text"
                  value={formData.date_of_research}
                  className="flex-1 bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm"
                  readOnly
                />
              </div>

              {/* Relevant Acts */}
              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Relevant Acts
                </label>
                <div className="flex-1">
                  <div className="bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm min-h-[80px]">
                    {formData.relevant_acts.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {formData.relevant_acts.map((act, index) => (
                          <span
                            key={index}
                            className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                          >
                            {act}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500">
                        Relevant acts will be populated automatically...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Suggested Case Laws */}
              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Suggested Case Laws
                </label>
                <div className="flex-1">
                  <div className="bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm min-h-[120px]">
                    {formData.suggested_case_laws.length > 0 ? (
                      <ul className="list-disc list-inside space-y-1">
                        {formData.suggested_case_laws.map((caselaw, index) => (
                          <li key={index} className="text-sm text-gray-700">
                            {caselaw}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-gray-500">
                        Suggested case laws will be populated automatically...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Judgment Summary */}
              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Judgment Summary
                </label>
                <textarea
                  value={formData.judgment_summary}
                  rows={8}
                  className="flex-1 bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                  placeholder="Judgment summary will be populated automatically..."
                  readOnly
                />
              </div>

              {/* Legal Precedents Used */}
              <div className="flex items-start">
                <label className="w-40 text-sm font-medium pt-2">
                  Legal Precedents
                </label>
                <textarea
                  value={formData.legal_precedents_used}
                  rows={6}
                  className="flex-1 bg-gray-50 border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                  placeholder="Legal precedents will be populated automatically..."
                  readOnly
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61] transition"
        >
          Save
        </button>
        <button
          type="button"
          className="bg-gray-100 hover:bg-gray-200 border border-gray-400 px-4 py-2 rounded text-sm"
          onClick={handleNext}
        >
          Next
        </button>
        <button
          onClick={handleReset}
          className="border border-gray-400 bg-gray-100 px-6 py-2 rounded text-sm hover:bg-gray-200 transition"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default LegalCaseSearch;