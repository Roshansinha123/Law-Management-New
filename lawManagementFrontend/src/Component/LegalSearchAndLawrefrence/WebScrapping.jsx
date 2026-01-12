/* eslint-disable no-unused-vars */
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const WebScrapingJudgments = () => {
//   const navigate = useNavigate();

//   const [activeTab, setActiveTab] = useState("Web Scrapping For Latest Judgments");

//   const tabs = [
//     "AI-Powered Case Law Suggestions",
//     "Web Scrapping For Latest Judgments",
//     "Search Case By Keywords",
//   ];

//   const caseTypes = ["Civil Case", "Property", "Domestic", "Criminal Case", "Commercial", "Constitutional"];

//   const scrapingSources = [
//     "Supreme Court Website",
//     "High Court Websites",
//     "District Court Portals",
//     "Legal Database Sites",
//     "Bar Council Websites",
//     "Government Legal Portals",
//   ];

//   const jurisdictions = [
//     "Supreme Court",
//     "High Court",
//     "District Court",
//     "Family Court",
//     "Commercial Court",
//     "Sessions Court",
//   ];

//   const [formData, setFormData] = useState({
//     case_type: "",
//     keywords_for_scraping: "",
//     scraping_sources: "",
//     judgment:"",
//     judgment_summary: "",
//     judgment_date: "dd/mm/yyyy",
//     jurisdiction: "",
//     download_link: "",

//   });

//   useEffect(() => {
//     const storedData = sessionStorage.getItem("webScrapingData");
//     if (storedData) {
//       const parsedData = JSON.parse(storedData);
//       setFormData((prev) => ({ ...prev, ...parsedData }));
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

 
//   const handleSave = () => {
//     try {
//       sessionStorage.setItem("webScrapingData", JSON.stringify(formData));
//       toast.success("Web scraping data saved successfully");
//     } catch (error) {
//       toast.error("Failed to save web scraping data.");
//     }
//   };

//   const handleNext = () => {
//     if (!formData.case_type || !formData.keywords_for_scraping) {
//       toast.error("Please fill in all required fields.");
//       return;
//     }
//     navigate("/search-by-keywords", {
//       state: {
//         caseType: formData.case_type,
//         keywords: formData.keywords_for_scraping,
//       },
//     });
//   };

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

//   return (
//     <div className="bg-gray-100 min-h-screen p-4 md:p-8">
//       <ToastContainer />
//       <div className="text-xl text-gray-600 mb-4">
//         <span className="cursor-pointer hover:underline">Legal Research</span> ❯{" "}
//         <span className="cursor-pointer hover:underline">
//           Web Scraping Module
//         </span>{" "}
//         ❯ <span className="font-semibold text-black">Latest Judgments</span>
//         <div className="flex justify-end">
//           <button
//             onClick={() => navigate("/scraping-management")}
//             className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
//           >
//             Scraping Management
//           </button>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex justify-between gap-2 overflow-x-auto mb-6">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => handleTabClick(tab)}
//             className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap border transition ${
//               activeTab === tab
//                 ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
//                 : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
//             }`}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       <div className="bg-gray-100 rounded-lg p-6 shadow-sm space-y-6">
//         {/* Case Type */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Case Type
//           </label>
//           <select
//             name="case_type"
//             value={formData.case_type}
//             onChange={handleChange}
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select</option>
//             {caseTypes.map((type, i) => (
//               <option key={i} value={type}>
//                 {type}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Keywords */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Keywords For Scraping
//           </label>
//           <input
//             type="text"
//             name="keywords_for_scraping"
//             value={formData.keywords_for_scraping}
//             onChange={handleChange}
//             placeholder="Enter keywords"
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//           />
//         </div>

//         {/* Scraping Sources */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Scraping Sources
//           </label>
//           <select
//             name="scraping_sources"
//             value={formData.scraping_sources}
//             onChange={handleChange}
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select</option>
//             {scrapingSources.map((source, i) => (
//               <option key={i} value={source}>
//                 {source}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Judgment */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium">Judgment</label>
//           <textarea
//             name="judgment_summary"
//             rows={6}
//             value={formData.judgment}
//             onChange={handleChange}
//             className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
//           />
//         </div>

//         {/* Judgment Summary */}
//         <div className="space-y-2">
//           <label className="block text-sm font-medium">Judgment Summary</label>
//           <textarea
//             name="judgment_summary"
//             rows={6}
//             value={formData.judgment_summary}
//             onChange={handleChange}
//             className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
//           />
//         </div>

//         {/* Judgment Date */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Judgment Date
//           </label>
//           <div className="flex-1 flex items-center">
//             <input
//               type="text"
//               name="judgment_date"
//               value={formData.judgment_date}
//               onChange={handleChange}
//               className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//               placeholder="dd/mm/yyyy"
//             />
//             <button className="ml-2 p-2 border border-gray-300 rounded hover:bg-gray-50">
//               📅
//             </button>
//           </div>
//         </div>

//         {/* Jurisdiction */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Jurisdiction
//           </label>
//           <select
//             name="jurisdiction"
//             value={formData.jurisdiction}
//             onChange={handleChange}
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
//           >
//             <option value="">Select</option>
//             {jurisdictions.map((jurisdiction, i) => (
//               <option key={i} value={jurisdiction}>
//                 {jurisdiction}
//               </option>
//             ))}
//           </select>
//         </div>

//         {/* Download Link */}
//         <div className="flex flex-col sm:flex-row sm:items-center gap-2">
//           <label className="w-full sm:w-40 text-sm font-medium">
//             Download Link
//           </label>
//           <input
//             type="url"
//             name="download_link"
//             value={formData.download_link}
//             onChange={handleChange}
//             placeholder="download URL"
//             className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm text-blue-600 underline"
//           />
//         </div>
//       </div>

//       {/* Buttons */}
//       <div className="mt-8 flex justify-center gap-4">
//         <button
//           onClick={handleSave}
//           className="bg-[#2B4B65] text-white px-8 py-2 rounded text-sm hover:bg-[#334c61]"
//         >
//           Save
//         </button>
//         <button
//           onClick={handleNext}
//           className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50"
//         >
//           Next
//         </button>
//       </div>
//     </div>
//   );
// };

// export default WebScrapingJudgments;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const WebScrapingJudgments = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(
    "Web Scrapping For Latest Judgments"
  );
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const tabs = [
    "AI-Powered Case Law Suggestions",
    "Web Scrapping For Latest Judgments",
    "Search Case By Keywords",
  ];

  const caseTypes = [
    "Civil Case",
    "Property",
    "Domestic",
    "Criminal Case",
    "Commercial",
    "Constitutional",
  ];

  const scrapingSources = [
    "Supreme Court Website",
    "High Court Websites",
    "District Court Portals",
    "Legal Database Sites",
    "Bar Council Websites",
    "Government Legal Portals",
    "Indian Kanoon",
  ];

  const jurisdictions = [
    "Supreme Court",
    "High Court",
    "District Court",
    "Family Court",
    "Commercial Court",
    "Sessions Court",
    "Gujarat High Court",
  ];

  const [formData, setFormData] = useState({
    case_type: "",
    keywords_for_scraping: "",
    scraping_sources: "",
    judgment: "",
    judgment_summary: "",
    judgment_date: "dd/mm/yyyy",
    jurisdiction: "",
    download_link: "",
  });

  useEffect(() => {
    const storedData = sessionStorage.getItem("webScrapingData");
    if (storedData) {
      const parsedData = JSON.parse(storedData);
      setFormData((prev) => ({ ...prev, ...parsedData }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    try {
      sessionStorage.setItem("webScrapingData", JSON.stringify(formData));
      toast.success("Web scraping data saved successfully");
    } catch (error) {
      toast.error("Failed to save web scraping data.");
    }
  };

  const handleSearch = async () => {
    // Validate required fields
    if (
      !formData.case_type ||
      !formData.keywords_for_scraping ||
      !formData.scraping_sources
    ) {
      toast.error(
        "Please fill in Case Type, Keywords, and Scraping Sources before searching."
      );
      return;
    }

    setIsSearching(true);

    try {
      // Prepare payload for POST API
      const payload = {
        case_type: formData.case_type,
        keywords: formData.keywords_for_scraping,
        scraping_sources: [formData.scraping_sources],
      };

      // POST request to create scraped judgments
      const createResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/create-scraped-judgments/`,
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
      const scrapedJudgmentId = createResult.id;

      // Store the ID in localStorage
      localStorage.setItem("scrapedJudgmentId", scrapedJudgmentId.toString());

      toast.success(
        "Scraping request created successfully! Fetching results..."
      );

      // GET request to fetch the scraped judgment details
      const getResponse = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/legalresearch/get-scraped-judgment/${scrapedJudgmentId}/`
      );

      if (!getResponse.ok) {
        throw new Error(`HTTP error! status: ${getResponse.status}`);
      }

      const judgmentData = await getResponse.json();

      // Auto-fill the form with the fetched data
      setFormData((prev) => ({
        ...prev,
        judgment: judgmentData.judgments || "",
        judgment_summary: judgmentData.judgment_summary || "",
        judgment_date: judgmentData.judgment_date || "dd/mm/yyyy",
        jurisdiction: judgmentData.jurisdiction || "",
        download_link: judgmentData.download_link || "",
      }));

      setHasSearched(true);
      toast.success("Judgment data retrieved and populated successfully!");
    } catch (error) {
      console.error("Error during search:", error);
      toast.error(`Failed to fetch judgment data: ${error.message}`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleNext = () => {
    if (!formData.case_type || !formData.keywords_for_scraping) {
      toast.error("Please fill in all required fields.");
      return;
    }
    navigate("/search-by-keywords", {
      state: {
        caseType: formData.case_type,
        keywords: formData.keywords_for_scraping,
      },
    });
  };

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

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <ToastContainer />
      <div className="text-xl text-gray-600 mb-4">
        <span className="cursor-pointer hover:underline">Legal Research</span> ❯{" "}
        <span className="cursor-pointer hover:underline">
          Web Scraping Module
        </span>{" "}
        ❯ <span className="font-semibold text-black">Latest Judgments</span>
        <div className="flex justify-end">
          <button
            onClick={() => navigate("/scraping-management")}
            className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
          >
            Scraping Management
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap border transition ${
              activeTab === tab
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-[#FAFAFA] text-gray-700 hover:bg-gray-200 border-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-gray-100 rounded-lg p-6 shadow-sm space-y-6">
        {/* Case Type */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="w-full sm:w-40 text-sm font-medium">
            Case Type *
          </label>
          <select
            name="case_type"
            value={formData.case_type}
            onChange={handleChange}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            required
          >
            <option value="">Select</option>
            {caseTypes.map((type, i) => (
              <option key={i} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Keywords */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="w-full sm:w-40 text-sm font-medium">
            Keywords For Scraping *
          </label>
          <input
            type="text"
            name="keywords_for_scraping"
            value={formData.keywords_for_scraping}
            onChange={handleChange}
            placeholder="Enter keywords (e.g., IPC 420 Cheating)"
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            required
          />
        </div>

        {/* Scraping Sources */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label className="w-full sm:w-40 text-sm font-medium">
            Scraping Sources *
          </label>
          <select
            name="scraping_sources"
            value={formData.scraping_sources}
            onChange={handleChange}
            className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
            required
          >
            <option value="">Select</option>
            {scrapingSources.map((source, i) => (
              <option key={i} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleSearch}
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
              "Search Judgments"
            )}
          </button>
        </div>

        {/* Results Section - Only show after search */}
        {hasSearched && (
          <>
            <hr className="border-gray-300" />

            {/* Judgment */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">Judgment</label>
              <textarea
                name="judgment"
                rows={6}
                value={formData.judgment}
                onChange={handleChange}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                readOnly
              />
            </div>

            {/* Judgment Summary */}
            <div className="space-y-2">
              <label className="block text-sm font-medium">
                Judgment Summary
              </label>
              <textarea
                name="judgment_summary"
                rows={6}
                value={formData.judgment_summary}
                onChange={handleChange}
                className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm resize-none"
                readOnly
              />
            </div>

            {/* Judgment Date */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="w-full sm:w-40 text-sm font-medium">
                Judgment Date
              </label>
              <div className="flex-1 flex items-center">
                <input
                  type="text"
                  name="judgment_date"
                  value={formData.judgment_date}
                  onChange={handleChange}
                  className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                  placeholder="dd/mm/yyyy"
                  readOnly
                />
                <button className="ml-2 p-2 border border-gray-300 rounded hover:bg-gray-50">
                  📅
                </button>
              </div>
            </div>

            {/* Jurisdiction */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="w-full sm:w-40 text-sm font-medium">
                Jurisdiction
              </label>
              <input
                type="text"
                name="jurisdiction"
                value={formData.jurisdiction}
                onChange={handleChange}
                placeholder="Jurisdiction will be auto-filled"
                className="flex-1 bg-white border border-gray-300 rounded px-3 py-2 text-sm"
                readOnly
              />
            </div>

            {/* Download Link */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <label className="w-full sm:w-40 text-sm font-medium">
                Download Link
              </label>
              <div className="flex-1">
                {formData.download_link ? (
                  <a
                    href={formData.download_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm text-blue-600 underline hover:text-blue-800 cursor-pointer"
                  >
                    {formData.download_link}
                  </a>
                ) : (
                  <input
                    type="text"
                    placeholder="Download URL will be auto-generated"
                    className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm text-gray-500"
                    readOnly
                  />
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Buttons */}
      <div className="mt-8 flex justify-center gap-4">
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-8 py-2 rounded text-sm hover:bg-[#334c61]"
        >
          Save
        </button>
        <button
          onClick={handleNext}
          className="border border-gray-400 bg-white px-8 py-2 rounded text-sm hover:bg-gray-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default WebScrapingJudgments;