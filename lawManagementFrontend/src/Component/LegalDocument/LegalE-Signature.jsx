/* eslint-disable no-unused-vars */
// import React, { useState } from "react";


// const LegalE_Signature = ({ onPrevious }) => {
//   const [selectedOption, setSelectedOption] = useState("");
//   const [forgeryAlert, setForgeryAlert] = useState("");
//   const [notifyLawyer, setNotifyLawyer] = useState("");

//   return (
//     <div className="border-[#2B4B65] min-h-screen bg-gray-100 p-4">
//       <p className="text-2xl font-semibold mb-4">
//         E-Signature Verification & Fraud Detection
//       </p>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Document ID
//           </label>
//           <input
//             type="text"
//             placeholder="12345"
//             className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Case Number
//           </label>
//           <select className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m">
//             <option>Case2345</option>
//             <option>Case5678</option>
//             <option>Case7890</option>
//           </select>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Signer Name
//           </label>
//           <input
//             type="text"
//             placeholder="Abcdefg"
//             className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Signer E-mail/Phone
//           </label>
//           <input
//             type="email"
//             placeholder="0987654332"
//             className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m"
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Signature Type
//           </label>
//           <select className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m">
//             <option>Digital</option>
//             <option>Handwritten</option>
//             <option>Adhar e-sign</option>
//             <option>DSC</option>
//           </select>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <label className="w-32 text-m font-medium text-black">
//             Signature Date & Time
//           </label>
//           <input
//             type="datetime-local"
//             className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m"
//           />
//         </div>

//         <div className="md:col-span-2">
//           <label className="block mb-2 font-medium">Signature Hash Value</label>
//           <textarea
//             className="w-1/2 border border-[#BABABA] p-2 rounded h-38"
//             defaultValue="Lorem ipsum..."
//           />
//         </div>

//         <div className="flex flex-wrap items-center gap-10 md:col-span-2">
//           <label className="w-full md:w-48 font-medium ">
//             Document Integrity Check
//           </label>
//           <div className="flex gap-20 flex-wrap">
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={selectedOption === "yes"}
//                 onChange={() => setSelectedOption("yes")}
//               />
//               Pass
//             </label>
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={selectedOption === "no"}
//                 onChange={() => setSelectedOption("no")}
//               />
//               Fail
//             </label>
//           </div>
//         </div>

//         <div className="flex flex-wrap items-center gap-2 md:col-span-2 mt-2">
//           <label className="w-32 text-m font-medium text-black">
//             Forgery Detection Alert
//           </label>
//           <div className="flex gap-20 flex-wrap">
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={forgeryAlert === "yes"}
//                 onChange={() => setForgeryAlert("yes")}
//               />
//               Yes
//             </label>
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={forgeryAlert === "no"}
//                 onChange={() => setForgeryAlert("no")}
//               />
//               No
//             </label>
//           </div>
//         </div>

//         <div className="flex mt-4  flex-wrap items-center gap-4">
//           <label className="w-32 text-m font-medium text-black">
//             Validation Source
//           </label>
//           <select className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m">
//             <option>Adhar</option>
//             <option>DSC</option>
//             <option>Manual</option>
//           </select>
//         </div>

//         <div className="flex mt-4  flex-wrap items-center gap-4">
//           <label className="w-32 text-m font-medium text-black">
//             Verification Status
//           </label>
//           <select className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m">
//             <option>Pending</option>
//             <option>Verified</option>
//             <option>Fraudulent</option>
//           </select>
//         </div>

//         <div className="flex flex-wrap items-center gap-2 mt-4  md:col-span-2">
//           <label className="w-32 text-m font-medium text-black">
//             Auto-Notify Lawyer
//           </label>
//           <div className="flex gap-20 flex-wrap">
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={notifyLawyer === "yes"}
//                 onChange={() => setNotifyLawyer("yes")}
//               />
//               Yes
//             </label>
//             <label className="flex items-center gap-4">
//               <input
//                 type="checkbox"
//                 checked={notifyLawyer === "no"}
//                 onChange={() => setNotifyLawyer("no")}
//               />
//               No
//             </label>
//           </div>
//         </div>

//         <div className="flex mt-4 flex-wrap items-center gap-4">
//           <label className="w-32 text-m font-medium text-black">
//             File Compliance Status
//           </label>
//           <select className="border border-[#BABABA] px-2 py-2 rounded bg-white w-1/2 text-m">
//             <option>Pending</option>
//             <option>Approved</option>
//             <option>Rejected</option>
//           </select>
//         </div>
//       </div>

//       <div className="mt-30 overflow-x-auto">
//         <table className="w-full border border-[#BABABA] text-sm">
//           <thead className="bg-gray-200">
//             <tr>
//               <th className="border p-2">Document ID</th>
//               <th className="border p-2">Case Number</th>
//               <th className="border p-2">Signer Name</th>
//               <th className="border p-2">Signer E-mail/Phone</th>
//               <th className="border p-2">Signature Hash Value</th>
//               <th className="border p-2">Document Integrity Check</th>
//               <th className="border p-2">Forgery Detection Alert</th>
//               <th className="border p-2">Validation Source</th>
//               <th className="border p-2">Auto Notify Lawyer</th>
//               <th className="border p-2">Final Compliance Status</th>
//               <th className="border p-2">Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr className="text-center">
//               <td className="border p-2">0123</td>
//               <td className="border p-2">09876</td>
//               <td className="border p-2">R Sharma</td>
//               <td className="border p-2">Affidavit</td>
//               <td className="border p-2">xyz</td>
//               <td className="border p-2">1. Dummy</td>
//               <td className="border p-2">Yes</td>
//               <td className="border p-2">Sub text</td>
//               <td className="border p-2">Yes</td>
//               <td className="border p-2">Approved</td>
//               <td className="border p-2">View</td>
//             </tr>
//           </tbody>
//         </table>
//       </div>

//       <div className="mt-40 flex flex-wrap justify-center gap-7">
//         <button
//           className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
//           onClick={onPrevious}
//         >
//           Previous
//         </button>
//         <button className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-[#1f3a4d] transition">
//           Save
//         </button>
//         {/* <button className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition">
//           Next
//         </button> */}
//       </div>
//     </div>
//   );
// };

// export default LegalE_Signature;

import React, { useState, useEffect } from "react";

const LegalE_Signature = ({ onPrevious, onNext }) => {
  // Form state
  const [formData, setFormData] = useState({
    signature_documentid: "",
    case_id: "",
    signer_name: "",
    signer_contact: "",
    signature_type: "Digital",
    signature_datetime: "",
    signature_hash_value: "",
    integrity_check: true,
    forgery_detection_alert: false,
    validation_source: "eSign Portal",
    verification_status: "Pending",
    auto_notify_lawyer: false,
    file_compliance_status: "Pending",
  });

  // Table data state
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  useEffect(() => {
    fetchESignatureData();
  }, []);

  // Function to show toast notification
  const showToast = (message, type = "success") => {
    setToast({
      show: true,
      message,
      type,
    });

    // Auto hide toast after 3 seconds
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  // Fetch E-Signature data from API
  const fetchESignatureData = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-legal-document/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Filter for e-signature data and remove duplicates
      const uniqueESignatures = data.filter(
        (doc, index, self) =>
          doc.signature_documentid &&
          index ===
            self.findIndex(
              (d) => d.signature_documentid === doc.signature_documentid
            )
      );

      setTableData(uniqueESignatures);
    } catch (error) {
      console.error("Error fetching e-signature data:", error);
      showToast("Error fetching e-signature data: " + error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // Format datetime for input
  const formatDateTimeForInput = (dateTimeString) => {
    if (!dateTimeString) return "";

    try {
      const date = new Date(dateTimeString);
      // Format as YYYY-MM-DDThh:mm for datetime-local input
      return date.toISOString().slice(0, 16);
    } catch (error) {
      console.error("Date formatting error:", error);
      return dateTimeString;
    }
  };

  // Format datetime for API
  // Updated formatDateTimeForAPI function
  const formatDateTimeForAPI = (dateTimeString) => {
    if (!dateTimeString) return "";

    try {
      const date = new Date(dateTimeString);

      // Check if date is valid
      if (isNaN(date.getTime())) {
        console.error("Invalid date:", dateTimeString);
        return dateTimeString;
      }

      // Format as YYYY-MM-DDThh:mm:ss (without milliseconds and timezone)
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");

      return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    } catch (error) {
      console.error("Date formatting error:", error);
      return dateTimeString;
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle boolean changes for radio buttons
  const handleBooleanChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle save button click
  const handleSave = async () => {
    try {
      setLoading(true);

      // Get document ID (for demo purposes, using a placeholder)
      const documentId = 1; // Replace with actual document ID logic

      // Prepare payload for API
      const payload = {
        signature_documentid: formData.signature_documentid,
        case_id: formData.case_id,
        signer_name: formData.signer_name,
        signer_contact: formData.signer_contact,
        signature_type: formData.signature_type,
        signature_datetime: formatDateTimeForAPI(formData.signature_datetime),
        signature_hash_value: formData.signature_hash_value,
        integrity_check: formData.integrity_check,
        forgery_detection_alert: formData.forgery_detection_alert,
        validation_source: formData.validation_source,
        verification_status: formData.verification_status,
        auto_notify_lawyer: formData.auto_notify_lawyer,
        file_compliance_status: formData.file_compliance_status,
      };

      // Post to API
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/update/${documentId}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          `HTTP error! status: ${response.status}, details: ${JSON.stringify(
            errorData
          )}`
        );
      }

      const updatedData = await response.json();

      // Update the table data with the new data
      setTableData((prev) =>
        prev.map((doc) =>
          doc.signature_documentid === updatedData.signature_documentid
            ? updatedData
            : doc
        )
      );

      showToast("E-Signature data saved successfully!", "success");

      // Refresh the data list
      await fetchESignatureData();
    } catch (error) {
      console.error("Error saving data:", error);
      showToast("Error saving e-signature data: " + error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  // View item details
  const handleView = (item) => {
    setFormData({
      ...item,
      signature_datetime: formatDateTimeForInput(item.signature_datetime),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 p-4 sm:p-6 relative">
      {/* Toast Notification */}
      {toast.show && (
        <div
          className={`fixed top-4 right-4 p-4 rounded-md shadow-md text-white z-50 ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          } transition-opacity duration-300`}
        >
          <div className="flex items-center">
            <span className="mr-2">{toast.type === "success" ? "✓" : "✗"}</span>
            {toast.message}
          </div>
        </div>
      )}

      <h1 className="text-2xl font-semibold mb-4">
        E-Signature Verification & Fraud Detection
      </h1>

      <div className="flex flex-col space-y-4 w-full max-w-xl text-start ms-10 mt-10">
        {/* First row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">Document ID</label>
            <input
              type="text"
              name="signature_documentid"
              value={formData.signature_documentid}
              onChange={handleChange}
              placeholder="SIG123"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            />
          </div>

          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">Case Number</label>
            <input
              type="text"
              name="case_id"
              value={formData.case_id}
              onChange={handleChange}
              placeholder="CASE001"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            />
          </div>
        </div>

        {/* Second row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">Signer Name</label>
            <input
              type="text"
              name="signer_name"
              value={formData.signer_name}
              onChange={handleChange}
              placeholder="John Signer"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            />
          </div>

          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">
              Signer E-mail/Phone
            </label>
            <input
              type="text"
              name="signer_contact"
              value={formData.signer_contact}
              onChange={handleChange}
              placeholder="9998887776"
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            />
          </div>
        </div>

        {/* Third row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">Signature Type</label>
            <select
              name="signature_type"
              value={formData.signature_type}
              onChange={handleChange}
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            >
              <option value="Digital">Digital</option>
              <option value="Handwritten">Handwritten</option>
              <option value="Aadhaar e-sign">Aadhaar e-sign</option>
              <option value="DSC">DSC</option>
            </select>
          </div>

          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">
              Signature Date & Time
            </label>
            <input
              type="datetime-local"
              name="signature_datetime"
              value={formData.signature_datetime}
              onChange={handleChange}
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            />
          </div>
        </div>

        {/* Signature Hash Value */}
        <div className="flex items-start gap-4">
          <label className="w-40 text-md font-medium">
            Signature Hash Value
          </label>
          <textarea
            name="signature_hash_value"
            value={formData.signature_hash_value}
            onChange={handleChange}
            className="w-full border p-2 rounded h-24 bg-white text-sm resize-none"
            placeholder="abcd1234hashvalue"
          />
        </div>

        {/* Document Integrity Check */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium">
            Document Integrity Check
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.integrity_check === true}
                onChange={() => handleBooleanChange("integrity_check", true)}
              />
              <span className="text-sm">Pass</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.integrity_check === false}
                onChange={() => handleBooleanChange("integrity_check", false)}
              />
              <span className="text-sm">Fail</span>
            </div>
          </div>
        </div>

        {/* Forgery Detection Alert */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium">
            Forgery Detection Alert
          </label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.forgery_detection_alert === true}
                onChange={() =>
                  handleBooleanChange("forgery_detection_alert", true)
                }
              />
              <span className="text-sm">Yes</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.forgery_detection_alert === false}
                onChange={() =>
                  handleBooleanChange("forgery_detection_alert", false)
                }
              />
              <span className="text-sm">No</span>
            </div>
          </div>
        </div>

        {/* Fourth row - Two columns */}
        <div className="flex gap-6">
          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">
              Validation Source
            </label>
            <select
              name="validation_source"
              value={formData.validation_source}
              onChange={handleChange}
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            >
              <option value="Aadhaar">Aadhaar</option>
              <option value="DSC">DSC</option>
              <option value="Manual">Manual</option>
              <option value="eSign Portal">eSign Portal</option>
            </select>
          </div>

          <div className="flex items-center gap-4 w-1/2">
            <label className="w-40 text-md font-medium">
              Verification Status
            </label>
            <select
              name="verification_status"
              value={formData.verification_status}
              onChange={handleChange}
              className="h-10 w-full border rounded px-3 bg-white text-sm"
            >
              <option value="Pending">Pending</option>
              <option value="Verified">Verified</option>
              <option value="Fraudulent">Fraudulent</option>
            </select>
          </div>
        </div>

        {/* Auto-Notify Lawyer */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium">Auto-Notify Lawyer</label>
          <div className="flex gap-6">
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.auto_notify_lawyer === true}
                onChange={() => handleBooleanChange("auto_notify_lawyer", true)}
              />
              <span className="text-sm">Yes</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="mr-2"
                checked={formData.auto_notify_lawyer === false}
                onChange={() =>
                  handleBooleanChange("auto_notify_lawyer", false)
                }
              />
              <span className="text-sm">No</span>
            </div>
          </div>
        </div>

        {/* File Compliance Status */}
        <div className="flex items-center gap-4">
          <label className="w-40 text-md font-medium">
            File Compliance Status
          </label>
          <select
            name="file_compliance_status"
            value={formData.file_compliance_status}
            onChange={handleChange}
            className="h-10 w-full border rounded px-3 bg-white text-sm"
          >
            <option value="Pending">Pending</option>
            <option value="Compliant">Compliant</option>
            <option value="Not Compliant">Not Compliant</option>
          </select>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-10">
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
          onClick={onPrevious}
        >
          Previous
        </button>
        <button
          className="bg-[#2B4B65] text-white px-6 py-2 rounded-md hover:bg-[#1f3a4d] disabled:opacity-50"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          className="border border-gray-400 text-black px-6 py-2 rounded-md hover:bg-gray-300"
          onClick={onNext}
        >
          Next
        </button>
      </div>
      
    </div>
  );
};

export default LegalE_Signature;