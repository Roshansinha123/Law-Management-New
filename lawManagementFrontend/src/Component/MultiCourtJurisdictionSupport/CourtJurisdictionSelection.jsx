// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { toast, ToastContainer } from "react-toastify";

// const CourtJurisdictionSelection = () => {
//   const steps = [
//     "Court & Jurisdiction Selection",
//     "Multi-Jurisdictional Filing Support",
//     "Country-Specific Legal System Customization",
//   ];
//   const [stepIndex, setStepIndex] = useState(0);
//   const currentStep = steps[stepIndex];
//   const navigate = useNavigate()

//   const [formData, setFormData] = useState({
//     // Step 1 - Court & Jurisdiction Selection
//     case_id: "",
//     client_id: "",
//     client_name: "",
//     lawyer_id: "",
//     lawyer_name: "",
//     case_title: "",
//     jurisdiction_country: "",
//     current_court_level: "",
//     overall_status: "",
//     created_at: "",
//     last_updated_at: "",
//     court_level: "",
//     court_name: "",
//     case_number: "",
//     case_status: "",
//     next_hearing_date: "",
//     judgment_date: "",
//     appeal_filed_to: "",
//     legal_representative: "",
//     previous_order_summary: "",
//     documents_attached: null,

//     // Step 2 - Multi-Jurisdictional Filing Support
//     mj_court_level: "",
//     mj_court_name: "",
//     mj_case_no: "",
//     mj_case_status: "",
//     mj_next_hearing_date: "",
//     mj_judgment_date: "",
//     mj_appeal_filed_to: "",
//     mj_legal_representative: "",

//     // Step 3 - Country-Specific Legal System Customization
//     legal_case_id: "",
//     legal_country: "",
//     legal_law_domain: "",
//     legal_law_reference_title: "",
//     legal_law_reference_detail: "",
//     legal_relevant_section: "",
//     legal_case_title: "",
//     legal_previous_summary: ""
//   });

//   const [documents, setDocuments] = useState(null);
//   const [saveStatus, setSaveStatus] = useState("");

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleFileChange = (e) => {
//     setDocuments(e.target.files[0]);
//   };

//   const showSaveStatus = (message) => {
//     setSaveStatus(message);
//     setTimeout(() => setSaveStatus(""), 2000);
//   };

//   const handleNext = () => {
//     showSaveStatus("Data saved successfully!");
//     setStepIndex(stepIndex + 1);
//   };

//   const handleSubmit = async () => {
//     try {
//       const submitData = new FormData();

//       // Add all form data as JSON
//       Object.keys(formData).forEach(key => {
//         if (formData[key]) {
//           submitData.append(key, formData[key]);
//         }
//       });

//       // Add document if exists
//       if (documents) {
//         submitData.append("documents_attached", documents);
//       }

//       const response = await fetch(`${import.meta.env.VITE_APP_BASE_URL}/client/multi-court-jurisdiction-create/`, {
//         method: "POST",
//         body: submitData
//       });
//       toast.success("Multi Court Jurisdiction submitted successfully!");
//       showSaveStatus("Form submitted successfully!");
//       Navigate("/multi-court-jurisdiction-support")
//     } catch (error) {
//       console.error("Submission failed:", error);
//       toast.error("Failed to submit form.");
//     }
//   };

//   const renderTabContent = () => {
//     switch (currentStep) {
//       case "Court & Jurisdiction Selection":
//         return (
//           <div className="space-y-4">
//             {[
//               ["case_id", "Case ID", "text"],
//               ["client_id", "Client ID", "text"],
//               ["client_name", "Client Name", "text"],
//               ["lawyer_id", "Lawyer ID", "text"],
//               ["lawyer_name", "Lawyer Name", "text"],
//               ["case_title", "Case Title", "text"],
//               ["jurisdiction_country", "Jurisdiction Country", "select", false, ["India", "USA", "UK"]],
//               ["current_court_level", "Current Court Level", "text"],
//               ["overall_status", "Overall Status", "text"],
//               ["created_at", "Created At", "date"],
//               ["last_updated_at", "Last Updated At", "datetime-local"],
//               ["court_level", "Court Level", "text"],
//               ["court_name", "Court Name", "text"],
//               ["case_number", "Case Number", "text"],
//               ["case_status", "Case Status", "text"],
//               ["next_hearing_date", "Next Hearing Date", "date"],
//               ["judgment_date", "Judgment Date", "date"],
//               ["appeal_filed_to", "Appeal Filed To", "text"],
//               ["legal_representative", "Legal Representative", "text"],
//             ].map(([name, label, type, disabled, options]) => (
//               <div key={name} className="flex items-center gap-1">
//                 <label className="w-1/3 font-medium">{label}</label>
//                 {type === "select" ? (
//                   <select
//                     name={name}
//                     value={formData[name] || ""}
//                     className="flex-1 max-w-md  bg-white border border-gray-100 rounded-md p-2"
//                     onChange={handleInputChange}
//                   >
//                     <option value="">Select</option>
//                     {options.map((opt) => (
//                       <option key={opt} value={opt}>
//                         {opt}
//                       </option>
//                     ))}
//                   </select>
//                 ) : (
//                   <input
//                     name={name}
//                     type={type}
//                     value={formData[name] || ""}
//                     disabled={disabled}
//                     placeholder={label === "Client Name" && disabled ? "Auto Fetch" : ""}
//                     className={`flex-1 max-w-md h-[50px] border  bg-white border-[#E5E5E5] rounded-[10px] px-[15px] py-[10px] ${disabled ? "bg-gray-100" : ""}`}
//                     onChange={handleInputChange}
//                   />
//                 )}
//               </div>
//             ))}

//             <div className="flex items-start gap-2">
//               <label className="w-1/3 font-medium pt-2">
//                 Previous Order Summary
//               </label>
//               <textarea
//                 name="previous_order_summary"
//                 value={formData.previous_order_summary || ""}
//                 placeholder="Enter previous order summary..."
//                 className="flex-1 max-w-md h-24 border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px]"
//                 onChange={handleInputChange}
//               />
//             </div>

//             <div className="flex items-center gap-2">
//               <label className="w-1/3 font-medium">Attached Documents</label>
//               <div className="flex-1 flex items-center space-x-4">
//                 <input
//                   type="file"
//                   onChange={handleFileChange}
//                   className="flex-1 max-w-md border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px]"
//                 />
//                 <button
//                   type="button"
//                   className="bg-[#2B4B65] hover:bg-[#3f5d77] text-white px-4 py-2 rounded-md"
//                 >
//                   Upload
//                 </button>
//               </div>
//             </div>
//           </div>
//         );

//       case "Multi-Jurisdictional Filing Support":
//         return (
//           <div className="space-y-4">
//             {[
//               ["mj_court_level", "Court Level"],
//               ["mj_court_name", "Court Name"],
//               ["mj_case_no", "Case Number"],
//               ["mj_case_status", "Case Status"],
//               ["mj_next_hearing_date", "Next Hearing Date", "date"],
//               ["mj_judgment_date", "Judgment Date", "date"],
//               ["mj_appeal_filed_to", "Appeal Filed To"],
//               ["mj_legal_representative", "Legal Representative"],
//             ].map(([name, label, type]) => (
//               <div key={name} className="flex items-center gap-1">
//                 <label className="w-1/3 font-medium">{label}</label>
//                 <input
//                   name={name}
//                   type={type === "date" ? "date" : "text"}
//                   value={formData[name] || ""}
//                   className="flex-1 max-w-md h-[50px] border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px]"
//                   onChange={handleInputChange}
//                 />
//               </div>
//             ))}
//           </div>
//         );

//       case "Country-Specific Legal System Customization":
//         return (
//           <div className="space-y-4">
//             {[
//               ["legal_case_id", "Legal Case ID"],
//               ["legal_country", "Country", "select", false, ["India", "USA", "UK"]],
//               ["legal_law_domain", "Law Domain"],
//               ["legal_law_reference_title", "Law Reference Title"],
//               ["legal_law_reference_detail", "Law Reference Details"],
//               ["legal_relevant_section", "Relevant Section"],
//               ["legal_case_title", "Legal Case Title"],
//             ].map(([name, label, type, disabled, options]) => (
//               <div key={name} className="flex items-center gap-1">
//                 <label className="w-1/3 font-medium">{label}</label>
//                 {type === "select" ? (
//                   <select
//                     name={name}
//                     value={formData[name] || ""}
//                     className="flex-1 max-w-md border-gray-100 border bg-white rounded-md p-2"
//                     onChange={handleInputChange}
//                   >
//                     <option value="">Select</option>
//                     {options.map((opt) => (
//                       <option key={opt} value={opt}>
//                         {opt}
//                       </option>
//                     ))}
//                   </select>
//                 ) : (
//                   <input
//                     name={name}
//                     type="text"
//                     value={formData[name] || ""}
//                     disabled={disabled}
//                     className={`flex-1 max-w-md h-[50px] border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px] ${disabled ? "bg-gray-100" : ""}`}
//                     onChange={handleInputChange}
//                   />
//                 )}
//               </div>
//             ))}

//             <div className="flex items-start gap-2">
//               <label className="w-1/3 font-medium pt-2">
//                 Legal Previous Summary
//               </label>
//               <textarea
//                 name="legal_previous_summary"
//                 value={formData.legal_previous_summary || ""}
//                 placeholder="Enter legal previous summary..."
//                 className="flex-1 max-w-md h-32 border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px]"
//                 onChange={handleInputChange}
//               />
//             </div>
//           </div>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 text-sm">
//       <ToastContainer position="top-right" />
//       {/* Breadcrumb */}
//       <div className="text-gray-600 mb-4 text-xl">
//         <span className="mr-2 cursor-pointer hover:underline">
//         Multi-Court & Jurisdiction Support
//         </span>{" "}
//         &nbsp;❯&nbsp; <span className="text-black font-semibold">{currentStep}</span>
//       </div>
//        <div className="flex justify-end mb-5">
//           <span>
//             <button
//               onClick={() => navigate("/manage-multi-court")}
//               className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white flex-1 px-4 py-2 rounded border text-sm truncate"
//             >
//               Manage Multi Court
//             </button>
//           </span>
//         </div>

//       {/* Tabs */}
//       <div className="grid grid-cols-3 gap-4 mb-10">
//         {steps.map((step, idx) => (
//           <button
//             key={step}
//             onClick={() => setStepIndex(idx)}
//             className={`w-full px-4 py-2 rounded-md text-center transition-colors ${idx === stepIndex
//               ? "bg-[#2B4B65] text-white"
//               : "border border-gray-300 bg-white text-black hover:bg-gray-50"
//               }`}
//           >
//             {step}
//           </button>
//         ))}
//       </div>

//       {renderTabContent()}

//       {saveStatus && (
//         <div className="mt-4 p-2 bg-green-100 text-green-700 rounded text-center">
//           {saveStatus}
//         </div>
//       )}

//       <div className="flex justify-center gap-4 mt-20">
//         {stepIndex > 0 && (
//           <button
//             type="button"
//             onClick={() => setStepIndex(stepIndex - 1)}
//             className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
//           >
//             Back
//           </button>
//         )}

//         <button
//           type="button"
//           onClick={() => showSaveStatus("Data saved successfully!")}
//           className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
//         >
//           Save
//         </button>

//         {stepIndex < steps.length - 1 ? (
//           <button
//             type="button"
//             onClick={handleNext}
//             className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
//           >
//           Next
//           </button>
//         ) : (
//           <button
//             type="button"
//             onClick={handleSubmit}
//             className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90 transition-colors"
//           >
//             Submit
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CourtJurisdictionSelection;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CourtJurisdictionSelection = () => {
  const steps = [
    "Court & Jurisdiction Selection",
    "Multi-Jurisdictional Filing Support",
    "Country-Specific Legal System Customization",
  ];
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = steps[stepIndex];
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    case_id: "",
    client_id: "",
    client_name: "",
    lawyer_id: "",
    lawyer_name: "",
    case_title: "",
    jurisdiction_country: "",
    current_court_level: "",
    overall_status: "",
    created_at: "",
    last_updated_at: "",
    court_level: "",
    court_name: "",
    case_number: "",
    case_status: "",
    next_hearing_date: "",
    judgment_date: "",
    appeal_filed_to: "",
    legal_representative: "",
    previous_order_summary: "",
    documents_attached: null,
    mj_court_level: "",
    mj_court_name: "",
    mj_case_no: "",
    mj_case_status: "",
    mj_next_hearing_date: "",
    mj_judgment_date: "",
    mj_appeal_filed_to: "",
    mj_legal_representative: "",
    legal_case_id: "",
    legal_country: "",
    legal_law_domain: "",
    legal_law_reference_title: "",
    legal_law_reference_detail: "",
    legal_relevant_section: "",
    legal_case_title: "",
    legal_previous_summary: ""
  });

  const [documents, setDocuments] = useState(null);
  const [saveStatus, setSaveStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setDocuments(e.target.files[0]);
  };

  const showSaveStatus = (message) => {
    setSaveStatus(message);
    setTimeout(() => setSaveStatus(""), 2000);
  };

  const handleNext = () => {
    showSaveStatus("Data saved successfully!");
    setStepIndex(stepIndex + 1);
  };

  const handleSubmit = async () => {
    try {
      const submitData = new FormData();

      Object.keys(formData).forEach(key => {
        if (formData[key]) {
          submitData.append(key, formData[key]);
        }
      });

      if (documents) {
        submitData.append("documents_attached", documents);
      }

      const response = await fetch(`${import.meta.env.VITE_APP_BASE_URL}/client/multi-court-jurisdiction-create/`, {
        method: "POST",
        body: submitData
      });

      toast.success("Multi Court Jurisdiction submitted successfully!");
      showSaveStatus("Form submitted successfully!");
      navigate("/multi-court-jurisdiction-support");

    } catch (error) {
      console.error("Submission failed:", error);
      toast.error("Failed to submit form.");
    }
  };

  const renderFields = (fields) =>
    fields.map(([name, label, type = "text", disabled = false, options = []]) => (
      <div key={name} className="flex w-full items-center gap-4">
        <label className="w-[25%] font-medium">{label}</label>
        {type === "select" ? (
          <select
            name={name}
            value={formData[name]}
            className="w-full bg-white border border-gray-300 rounded-md px-4 py-2"
            onChange={handleInputChange}
          >
            <option value="">Select {label}</option>
            {options.map(opt => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : (
          <input
            name={name}
            type={type}
            value={formData[name]}
            placeholder={`Enter ${label}`}
            disabled={disabled}
            onChange={handleInputChange}
            className={`w-full bg-white border border-gray-300 rounded-md px-4 py-2 ${disabled ? "bg-gray-100" : ""}`}
          />
        )}
      </div>
    ));

  const renderTabContent = () => {
    switch (currentStep) {
      case "Court & Jurisdiction Selection":
        return (
          <div className="space-y-4 w-full">
            {renderFields([
              ["case_id", "Case ID"],
              ["client_id", "Client ID"],
              ["client_name", "Client Name"],
              ["lawyer_id", "Lawyer ID"],
              ["lawyer_name", "Lawyer Name"],
              ["case_title", "Case Title"],
              ["jurisdiction_country", "Jurisdiction Country", "select", false, ["India", "USA", "UK"]],
              ["current_court_level", "Current Court Level"],
              ["overall_status", "Overall Status"],
              ["created_at", "Created At", "date"],
              ["last_updated_at", "Last Updated At", "datetime-local"],
              ["court_level", "Court Level"],
              ["court_name", "Court Name"],
              ["case_number", "Case Number"],
              ["case_status", "Case Status"],
              ["next_hearing_date", "Next Hearing Date", "date"],
              ["judgment_date", "Judgment Date", "date"],
              ["appeal_filed_to", "Appeal Filed To"],
              ["legal_representative", "Legal Representative"],
            ])}
            <div className="flex items-start gap-4">
              <label className="w-[25%] font-medium pt-2">Previous Order Summary</label>
              <textarea
                name="previous_order_summary"
                value={formData.previous_order_summary}
                onChange={handleInputChange}
                placeholder="Enter previous order summary..."
                className="w-full h-24 border bg-white border-gray-300 rounded-md px-4 py-2"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="w-[25%] font-medium">Attached Documents</label>
              <input
                type="file"
                onChange={handleFileChange}
                className="w-full border bg-white border-gray-300 rounded-md px-4 py-2"
              />
            </div>
          </div>
        );

      case "Multi-Jurisdictional Filing Support":
        return (
          <div className="space-y-4 w-full">
            {renderFields([
              ["mj_court_level", "Court Level"],
              ["mj_court_name", "Court Name"],
              ["mj_case_no", "Case Number"],
              ["mj_case_status", "Case Status"],
              ["mj_next_hearing_date", "Next Hearing Date", "date"],
              ["mj_judgment_date", "Judgment Date", "date"],
              ["mj_appeal_filed_to", "Appeal Filed To"],
              ["mj_legal_representative", "Legal Representative"]
            ])}
          </div>
        );

      case "Country-Specific Legal System Customization":
        return (
          <div className="space-y-4 w-full">
            {renderFields([
              ["legal_case_id", "Legal Case ID"],
              ["legal_country", "Country", "select", false, ["India", "USA", "UK"]],
              ["legal_law_domain", "Law Domain"],
              ["legal_law_reference_title", "Law Reference Title"],
              ["legal_law_reference_detail", "Law Reference Details"],
              ["legal_relevant_section", "Relevant Section"],
              ["legal_case_title", "Legal Case Title"]
            ])}
            <div className="flex items-start gap-4">
              <label className="w-[25%] font-medium pt-2">Legal Previous Summary</label>
              <textarea
                name="legal_previous_summary"
                value={formData.legal_previous_summary}
                onChange={handleInputChange}
                placeholder="Enter legal previous summary..."
                className="w-full h-32 border border-gray-300 rounded-md px-4 py-2"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6 bg-gray-100 w-full">
      <ToastContainer position="top-right" />
      <div className="text-gray-600 mb-4 text-xl">
        <span className="mr-2 cursor-pointer hover:underline">Multi-Court & Jurisdiction Support</span>
        &nbsp;❯&nbsp;
        <span className="text-black font-semibold">{currentStep}</span>
      </div>

      <div className="flex justify-end mb-5">
        <button
          onClick={() => navigate("/manage-multi-court")}
          className="bg-[#2B4B65] hover:bg-[#2b3e4d] text-white px-4 py-2 rounded border text-sm"
        >
          Manage Multi Court
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-10">
        {steps.map((step, idx) => (
          <button
            key={step}
            onClick={() => setStepIndex(idx)}
            className={`w-full px-4 py-2 rounded-md text-center transition-colors ${
              idx === stepIndex ? "bg-[#2B4B65] text-white" : "border border-gray-300 bg-white text-black hover:bg-gray-50"
            }`}
          >
            {step}
          </button>
        ))}
      </div>

      {renderTabContent()}

      {saveStatus && (
        <div className="mt-4 p-2 bg-green-100 text-green-700 rounded text-center">
          {saveStatus}
        </div>
      )}

      <div className="flex justify-center gap-4 mt-25">
        {stepIndex > 0 && (
          <button
            type="button"
            onClick={() => setStepIndex(stepIndex - 1)}
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
          >
            Back
          </button>
        )}
        <button
          type="button"
          onClick={() => showSaveStatus("Data saved successfully!")}
          className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90"
        >
          Save
        </button>
        {stepIndex < steps.length - 1 ? (
          <button
            type="button"
            onClick={handleNext}
            className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            className="border px-6 py-2 rounded-md bg-[#2B4B65] text-white hover:bg-[#2B4B65]/90"
          >
            Submit
          </button>
        )}
      </div>
    </div>
  );
};

export default CourtJurisdictionSelection;
