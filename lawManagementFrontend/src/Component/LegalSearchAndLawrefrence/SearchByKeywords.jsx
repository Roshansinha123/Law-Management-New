// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const SearchByKeywords = () => {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState("Search Case By Keywords");
//   const [isLoading, setIsLoading] = useState(false);

//   const tabs = [
//     "AI-Powered Case Law Suggestions",
//     "Web Scrapping For Latest Judgments",
//     "Search Case By Keywords",
//   ];

//   const courtNames = [
//     "Supreme Court of India",
//     "Delhi High Court",
//     "Bombay High Court",
//     "Calcutta High Court",
//     "Madras High Court",
//     "Karnataka High Court",
//     "Allahabad High Court",
//     "Rajasthan High Court",
//     "Gujarat High Court",
//     "Punjab and Haryana High Court",
//   ];

//   const initialFormData = {
//     court_name: "",
//     year_range: "2025-2028",
//     judge_name: "Smt. Mishra",
//     suggested_cases: "",
//     legal_summary:
//       "At vero eos et accusamus et iusto odio dignissimos ducimus...",
//     tags: ["Legal", "CaseLaw", "Court", "Sections"],
//   };

//   const [formData, setFormData] = useState(initialFormData);

//   const availableTags = [
//     "Legal",
//     "CaseLaw",
//     "Court",
//     "Sections",
//     "Criminal",
//     "Civil",
//     "Constitutional",
//     "Commercial",
//     "Property",
//     "Family",
//     "Labour",
//     "Tax",
//     "Corporate",
//     "Environmental",
//     "Human Rights",
//   ];

//   useEffect(() => {
//     const loadData = () => {
//       try {
//         const storedData = sessionStorage?.getItem("searchByKeywordsData");
//         if (storedData) {
//           const parsedData = JSON.parse(storedData);
//           setFormData((prev) => ({ ...prev, ...parsedData }));
//           toast.info("Loaded saved search criteria");
//         }
//       } catch (error) {
//         console.error("Error loading data:", error);
//         toast.error("Failed to load saved data");
//       }
//     };
//     loadData();
//   }, []);

//   useEffect(() => {
//     const path = window.location.pathname;
//     if (path.includes("legal-case-search")) {
//       setActiveTab("AI-Powered Case Law Suggestions");
//     } else if (path.includes("web-scraping-judgments")) {
//       setActiveTab("Web Scrapping For Latest Judgments");
//     } else {
//       setActiveTab("Search Case By Keywords");
//     }
//   }, []);

//   const handleTabClick = (tab) => {
//     setActiveTab(tab);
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
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleTagRemove = (tagToRemove) => {
//     setFormData((prev) => ({
//       ...prev,
//       tags: prev.tags.filter((tag) => tag !== tagToRemove),
//     }));
//   };

//   const handleTagAdd = (tagToAdd) => {
//     if (!formData.tags.includes(tagToAdd)) {
//       setFormData((prev) => ({
//         ...prev,
//         tags: [...prev.tags, tagToAdd],
//       }));
//     } else {
//       toast.info("Tag already added");
//     }
//   };

//   const handleAddCustomTag = (e) => {
//     if (e.key === "Enter" && e.target.value.trim()) {
//       const newTag = e.target.value.trim();
//       if (!availableTags.includes(newTag)) {
//         availableTags.push(newTag);
//       }
//       handleTagAdd(newTag);
//       e.target.value = "";
//     }
//   };

//   const handleSave = () => {
//     if (!formData.court_name) {
//       toast.error("Please select a court name");
//       return;
//     }
//     setIsLoading(true);
//     try {
//       sessionStorage.setItem(
//         "searchByKeywordsData",
//         JSON.stringify(formData)
//       );
//       setTimeout(() => {
//         setIsLoading(false);
//         toast.success("Search criteria saved successfully");
//       }, 1000);
//     } catch (error) {
//       setIsLoading(false);
//       console.error("Failed to save data:", error);
//       toast.error("Failed to save search criteria");
//     }
//   };

//   const handleNext = () => {
//     if (!formData.court_name) {
//       toast.error("Please select a court name");
//       return;
//     }

//     if (!formData.judge_name.trim()) {
//       toast.error("Please enter a judge name");
//       return;
//     }

//     navigate("/case-results", {
//       state: formData,
//     });
//   };

//   const handleReset = () => {
//     const confirmReset = window.confirm(
//       "Are you sure you want to reset all fields?"
//     );
//     if (confirmReset) {
//       setFormData(initialFormData);
//       toast.success("Form reset successfully");
//     }
//   };

//   return (
//     <div className="bg-gray-100 min-h-screen p-4 md:p-8">
//       {/* Breadcrumb */}
//       <div className="text-xl text-gray-800 mb-4">
//         <span
//           className="cursor-pointer hover:underline"
//           onClick={() => navigate("/legal-research")}
//         >
//           Legal Research
//         </span>
//         &nbsp;❯&nbsp;
//         <span
//           className="cursor-pointer hover:underline"
//           onClick={() => navigate("/case-search-module")}
//         >
//           Case Search Module
//         </span>
//         &nbsp;❯&nbsp;
//         <span className="font-semibold text-black">Search By Keywords</span>
//         <div className="flex justify-end">
//           <button
//             onClick={() => navigate("/search-management")}
//             className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
//           >
//             Search Management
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

//       {/* Main Form Content */}
//       <div className="bg-gray-100 rounded-lg p-6 shadow-sm space-y-6">
//         {/* Court Name */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Court Name*
//           </label>
//           <select
//             name="court_name"
//             value={formData.court_name}
//             onChange={handleChange}
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//             required
//           >
//             <option value="">Select a court</option>
//             {courtNames.map((court, i) => (
//               <option key={i} value={court}>
//                 {court}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Year Range */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Year Range
//           </label>
//           <div className="flex-1 flex items-center">
//             <input
//               type="text"
//               name="year_range"
//               value={formData.year_range}
//               onChange={handleChange}
//               className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               placeholder="YYYY-YYYY"
//               pattern="\d{4}-\d{4}"
//               title="Please use format YYYY-YYYY"
//             />
//             <button
//               className="ml-2 p-2 border border-gray-300 rounded hover:bg-gray-50"
//               onClick={() => toast.info("Year range format: YYYY-YYYY")}
//             >
//               📅
//             </button>
//           </div>
//         </div>

//         {/* Judge Name */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-4">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Judge Name*
//           </label>
//           <input
//             type="text"
//             name="judge_name"
//             value={formData.judge_name}
//             onChange={handleChange}
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//             placeholder="Enter judge name"
//             required
//           />
//         </div>

//         {/* Suggested Cases */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium">Suggested Cases</label>
//           <textarea
//             name="suggested_cases"
//             rows={6}
//             value={formData.suggested_cases}
//             onChange={handleChange}
//             className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
//             placeholder="Enter suggested cases..."
//           />
//         </div>

//         {/* Legal Summary */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium">Legal Summary</label>
//           <textarea
//             name="legal_summary"
//             rows={8}
//             value={formData.legal_summary}
//             onChange={handleChange}
//             className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
//             placeholder="Enter legal summary..."
//           />
//         </div>

//         {/* Tags */}
//         <div className="space-y-4">
//           <label className="block text-sm font-medium">Tags</label>

//           <div className="flex flex-wrap gap-2">
//             {formData.tags.map((tag, index) => (
//               <span
//                 key={index}
//                 className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border border-gray-300"
//               >
//                 {tag}
//                 <button
//                   onClick={() => handleTagRemove(tag)}
//                   className="ml-1 text-gray-500 hover:text-red-500 transition-colors"
//                   aria-label={`Remove ${tag}`}
//                 >
//                   ×
//                 </button>
//               </span>
//             ))}
//           </div>

//           <div className="space-y-2">
//             <p className="text-xs text-gray-600">Available tags:</p>
//             <div className="flex flex-wrap gap-2">
//               {availableTags
//                 .filter((tag) => !formData.tags.includes(tag))
//                 .map((tag, index) => (
//                   <button
//                     key={index}
//                     onClick={() => handleTagAdd(tag)}
//                     className="inline-flex items-center bg-white text-gray-600 px-3 py-1 rounded-full text-sm border border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors"
//                   >
//                     + {tag}
//                   </button>
//                 ))}
//             </div>
//           </div>

//           <div className="mt-2">
//             <input
//               type="text"
//               onKeyDown={handleAddCustomTag}
//               placeholder="Add custom tag (press Enter)"
//               className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full md:w-1/2"
//             />
//             <p className="text-xs text-gray-500 mt-1">
//               Type a custom tag and press Enter to add
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="mt-8 flex justify-center gap-4">
//         <button
//           onClick={handleSave}
//           disabled={isLoading}
//           className="bg-[#2B4B65] text-white px-8 py-2 rounded text-sm hover:bg-[#334c61] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//         >
//           {isLoading ? "Saving..." : "Save"}
//         </button>
//         <button
//           onClick={handleNext}
//           className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50 transition-colors"
//         >
//           Next
//         </button>
//         <button
//           onClick={handleReset}
//           className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50 transition-colors"
//         >
//           Reset
//         </button>
//       </div>
//     </div>
//   );
// };

// export default SearchByKeywords;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const SearchByKeywords = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Search Case By Keywords");
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const tabs = [
    "AI-Powered Case Law Suggestions",
    "Web Scrapping For Latest Judgments",
    "Search Case By Keywords",
  ];

  const courtNames = [
    "Supreme Court of India",
    "Delhi High Court",
    "Bombay High Court",
    "Calcutta High Court",
    "Madras High Court",
    "Karnataka High Court",
    "Allahabad High Court",
    "Rajasthan High Court",
    "Gujarat High Court",
    "Punjab and Haryana High Court",
    "Supreme Court",
  ];

  const initialFormData = {
    court_name: "",
    year_range: "2025-2028",
    judge_name: "",
    legal_issue: "",
    suggested_cases: "",
    legal_commentary: "",
    tags: [],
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
  ];

  useEffect(() => {
    const loadData = () => {
      try {
        const storedData = sessionStorage?.getItem("searchByKeywordsData");
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          setFormData((prev) => ({ ...prev, ...parsedData }));
          toast.info("Loaded saved search criteria");
        }
      } catch (error) {
        console.error("Error loading data:", error);
        toast.error("Failed to load saved data");
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes("legal-case-search")) {
      setActiveTab("AI-Powered Case Law Suggestions");
    } else if (path.includes("web-scraping-judgments")) {
      setActiveTab("Web Scrapping For Latest Judgments");
    } else {
      setActiveTab("Search Case By Keywords");
    }
  }, []);

  const handleTabClick = (tab) => {
    setActiveTab(tab);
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
    setFormData((prev) => ({ ...prev, [name]: value }));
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

  const handleSearchByKeywords = async () => {
    // Validate required fields
    if (
      !formData.court_name ||
      !formData.year_range ||
      !formData.judge_name ||
      !formData.legal_issue
    ) {
      toast.error(
        "Please fill in all required fields: Court Name, Year Range, Judge Name, and Legal Issue."
      );
      return;
    }

    setIsSearching(true);

    try {
      // Prepare payload for POST API
      const payload = {
        court_name: formData.court_name,
        year_range: formData.year_range,
        judge_name: formData.judge_name,
        legal_issue: formData.legal_issue,
      };

      // POST request to create search case keyword
      const createResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/create-search-case-keyword/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!createResponse.ok) {
        throw new Error(`HTTP error! status: ${createResponse.status}`);
      }

      const createResult = await createResponse.json();
      const keywordSearchId = createResult.id;

      // Store the ID in localStorage
      localStorage.setItem("keywordSearchId", keywordSearchId.toString());

      toast.success("Keyword search created successfully! Fetching results...");

      // GET request to fetch the keyword search details
      const getResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/get-keyword-search/${keywordSearchId}/`
      );

      if (!getResponse.ok) {
        throw new Error(`HTTP error! status: ${getResponse.status}`);
      }

      const keywordData = await getResponse.json();

      // Parse tags from the response (comma-separated string to array)
      const tagsArray = keywordData.tags
        ? keywordData.tags.split(", ").map((tag) => tag.trim())
        : [];

      // Auto-fill the form with the fetched data
      setFormData((prev) => ({
        ...prev,
        suggested_cases: keywordData.suggested_cases || "",
        legal_commentary: keywordData.legal_commentary || "",
        tags: tagsArray,
      }));

      setHasSearched(true);
      toast.success(
        "Keyword search data retrieved and populated successfully!"
      );
    } catch (error) {
      console.error("Error during keyword search:", error);
      toast.error(`Failed to fetch keyword search data: ${error.message}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSave = () => {
    if (!formData.court_name) {
      toast.error("Please select a court name");
      return;
    }
    setIsLoading(true);
    try {
      sessionStorage.setItem("searchByKeywordsData", JSON.stringify(formData));
      setTimeout(() => {
        setIsLoading(false);
        toast.success("Search criteria saved successfully");
      }, 1000);
    } catch (error) {
      setIsLoading(false);
      console.error("Failed to save data:", error);
      toast.error("Failed to save search criteria");
    }
  };

  const handleNext = () => {
    if (!formData.court_name) {
      toast.error("Please select a court name");
      return;
    }

    if (!formData.judge_name.trim()) {
      toast.error("Please enter a judge name");
      return;
    }

    navigate("/case-results", {
      state: formData,
    });
  };

  const handleReset = () => {
    const confirmReset = window.confirm(
      "Are you sure you want to reset all fields?"
    );
    if (confirmReset) {
      setFormData(initialFormData);
      setHasSearched(false);
      toast.success("Form reset successfully");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      {/* Breadcrumb */}
      <div className="text-xl text-gray-800 mb-4">
        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate("/legal-research")}
        >
          Legal Research
        </span>
        &nbsp;❯&nbsp;
        <span
          className="cursor-pointer hover:underline"
          onClick={() => navigate("/case-search-module")}
        >
          Case Search Module
        </span>
        &nbsp;❯&nbsp;
        <span className="font-semibold text-black">Search By Keywords</span>
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/search-management")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
          >
            Search Management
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

      {/* Main Form Content */}
      <div className="bg-gray-100 rounded-lg p-6 shadow-sm space-y-6">
        {/* Court Name */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="w-full sm:w-40 text-sm font-medium">
            Court Name *
          </label>
          <select
            name="court_name"
            value={formData.court_name}
            onChange={handleChange}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            required
          >
            <option value="">Select a court</option>
            {courtNames.map((court, i) => (
              <option key={i} value={court}>
                {court}
              </option>
            ))}
          </select>
        </div>

        {/* Year Range */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="w-full sm:w-40 text-sm font-medium">
            Year Range *
          </label>
          <div className="flex-1 flex items-center">
            <input
              type="text"
              name="year_range"
              value={formData.year_range}
              onChange={handleChange}
              className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
              placeholder="YYYY-YYYY"
              pattern="\d{4}-\d{4}"
              title="Please use format YYYY-YYYY"
              required
            />
            <button
              className="ml-2 p-2 border border-gray-300 rounded hover:bg-gray-50"
              onClick={() => toast.info("Year range format: YYYY-YYYY")}
            >
              📅
            </button>
          </div>
        </div>

        {/* Judge Name */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="w-full sm:w-40 text-sm font-medium">
            Judge Name *
          </label>
          <input
            type="text"
            name="judge_name"
            value={formData.judge_name}
            onChange={handleChange}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Enter judge name (e.g., N. V. Ramana)"
            required
          />
        </div>

        {/* Legal Issue */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="w-full sm:w-40 text-sm font-medium">
            Legal Issue *
          </label>
          <input
            type="text"
            name="legal_issue"
            value={formData.legal_issue}
            onChange={handleChange}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Enter legal issue (e.g., freedom of speech and expression under article 19)"
            required
          />
        </div>

        {/* Search Button */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleSearchByKeywords}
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
                Searching...
              </span>
            ) : (
              "Search by Keywords"
            )}
          </button>
        </div>

        {/* Results Section - Only show after search */}
        {hasSearched && (
          <>
            <hr className="border-gray-300" />

            {/* Suggested Cases */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">
                Suggested Cases
              </label>
              <textarea
                name="suggested_cases"
                rows={6}
                value={formData.suggested_cases}
                onChange={handleChange}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                placeholder="Suggested cases will be auto-populated..."
                readOnly
              />
            </div>

            {/* Legal Commentary */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">
                Legal Commentary
              </label>
              <textarea
                name="legal_commentary"
                rows={8}
                value={formData.legal_commentary}
                onChange={handleChange}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                placeholder="Legal commentary will be auto-populated..."
                readOnly
              />
            </div>

            {/* Tags */}
            <div className="space-y-4">
              <label className="block text-sm font-medium">Tags</label>

              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm border border-gray-300"
                  >
                    {tag}
                    <button
                      onClick={() => handleTagRemove(tag)}
                      className="ml-1 text-gray-500 hover:text-red-500 transition-colors"
                      aria-label={`Remove ${tag}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-xs text-gray-600">Available tags:</p>
                <div className="flex flex-wrap gap-2">
                  {availableTags
                    .filter((tag) => !formData.tags.includes(tag))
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
              </div>

              <div className="mt-2">
                <input
                  type="text"
                  onKeyDown={handleAddCustomTag}
                  placeholder="Add custom tag (press Enter)"
                  className="bg-white border border-gray-300 rounded px-3 py-2 text-sm w-full md:w-1/2"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Type a custom tag and press Enter to add
                </p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={handleSave}
          disabled={isLoading}
          className="bg-[#2B4B65] text-white px-8 py-2 rounded text-sm hover:bg-[#334c61] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Saving..." : "Save"}
        </button>
        <button
          onClick={handleNext}
          className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50 transition-colors"
        >
          Next
        </button>
        <button
          onClick={handleReset}
          className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default SearchByKeywords;