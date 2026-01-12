// /* eslint-disable no-unused-vars */
// /* eslint-disable no-dupe-keys */
// import React, { useState, useEffect } from "react";
// import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import InputField from "../InputField";
// import Dropdown from "../Dropdown";
// import BreadCrumb from "../BreadCrumb";
// import DataTable from "../Tablee";
// import InvoiceDetails from "./InvoicePreview";
// import InvoiceTable from "./InvoiceTable.JSX";
// import LedgerTable from "./LedgerTable.jsx";

// const BillingAndInvoice = () => {
//   const [activeTab, setActiveTab] = useState("Invoice Generation");
//   const navigate = useNavigate();

//   const tabs = [
//     "Invoice Generation",
//     "Invoice Tracking",
//     "Payment Reminders",
//     "Ledger Management",
//   ];

//   const [step, setStep] = useState(1);
//   const steps = [
//     "Billing Method",
//     "Invoice Generation & Tracking",
//     "Automated Payment Reminder",
//     "Online Payment Gateway Integration",
//   ];
//   const breadcrumbPaths = [
//     { label: "Billing & Invoice", link: true },
//     { label: steps[step - 1], link: false },
//   ];

//   // Search functionality states
//   const [searchText, setSearchText] = useState("");
//   const [clients, setClients] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [filteredClients, setFilteredClients] = useState([]);
//   const [showClientDropdown, setShowClientDropdown] = useState(false);
//   const [invoiceNumber, setInvoiceNumber] = useState("");
//   const [invoiceData, setInvoiceData] = useState(null); // Added to store processed invoice data

//   // Function to format date (yyyy-MM-dd)
//   const formatDate = (date) => {
//     const d = new Date(date);
//     const day = String(d.getDate()).padStart(2, "0");
//     const month = String(d.getMonth() + 1).padStart(2, "0");
//     const year = d.getFullYear();
//     return `${year}-${month}-${day}`;
//   };

//   // Function to generate sequential invoice number
//   const generateInvoiceNumber = () => {
//     // Get the last invoice number from localStorage
//     const lastInvoiceNumber =
//       localStorage.getItem("lastInvoiceNumber") || "000";

//     // Parse as integer and increment by 1
//     const nextNumberInt = parseInt(lastInvoiceNumber, 10) + 1;

//     // Format as 3-digit string with leading zeros
//     const nextNumber = String(nextNumberInt).padStart(3, "0");

//     return nextNumber;
//   };

//   // Initialize invoice number only once when component mounts
//   useEffect(() => {
//     const newInvoiceNumber = generateInvoiceNumber();
//     setInvoiceNumber(newInvoiceNumber);

//     // Update form data with the generated invoice number
//     setFormData((prevData) => ({
//       ...prevData,
//       invoice_no: newInvoiceNumber,
//     }));
//   }, []);

//   const [formData, setFormData] = useState({
//     invoice_no: "", // Will be set by useEffect
//     invoice_date: formatDate(new Date()),
//     due_date: formatDate(new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)), // 15 days from now
//     invoice_type: "Regular",
//     sales_ledger: "Sale of Service",

//     client_id: "",
//     client_name: "",
//     client_contact: "",
//     client_address: "",
//     client_state: "",
//     client_email: "",
//     case_id: "",
//     client_gstin: "",

//     lawyer_name: "",
//     firm_name: "Arpit Jain & Associate",
//     firm_gstin: "",
//     lawyer_contact: "",
//     lawyer_address: "",
//     lawyer_state: "",
//     place_of_supply: "",

//     billing_type: "Per Hearing Date",
//     hourly_rate: 0,
//     fixed_fee: 0,
//     contingency_fee: 0,
//     settlement_amount: 0,
//     subtotal: 0,

//     cgst: 9,
//     sgst: 9,
//     igst: 0,

//     // Added fields for invoice items
//     // items: [
//     //   {
//     //     srNo: 1,
//     //     description: "",
//     //     hsnCode: "",
//     //     billingType:  "",
//     //     service: "",
//     //     rate: "",
//     //     amount: "",
//     //   },
//     //   {
//     //     srNo: 2,
//     //     description: "Case Dispute Charges",
//     //     hsnCode: "8557",
//     //     billingType: "Hourly",
//     //     service: 5,
//     //     rate: 500,
//     //     amount: 2500,
//     //   },
//     // ],
//     subtotal: 0,
//     discount: 0,
//     netTotal: 0,
//   });

//   const gstData = [
//     { invoiceType: "Regular", taxType: "CGST", rate: "9%" },
//     { invoiceType: "Regular", taxType: "SGST", rate: "9%" },
//     { invoiceType: "Interstate", taxType: "IGST", rate: "18%" },
//   ];

//   const gstColumns = [
//     { key: "invoiceType", title: "Invoice Type" },
//     { key: "taxType", title: "Tax Type" },
//     { key: "rate", title: "Rate" },
//   ];

//   // Fetch client list on component mount
//   useEffect(() => {
//     const fetchClients = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(
//           `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
//         );
//         if (!response.ok) throw new Error("Failed to fetch clients.");
//         const responseData = await response.json();

//         // Handle both possible API response formats (direct array or data.results)
//         let clientsData;
//         if (Array.isArray(responseData)) {
//           clientsData = responseData;
//         } else if (responseData.data && Array.isArray(responseData.data)) {
//           clientsData = responseData.data;
//         } else if (
//           responseData.results &&
//           Array.isArray(responseData.results)
//         ) {
//           clientsData = responseData.results;
//         } else {
//           clientsData = [];
//           console.error("Unexpected API response format:", responseData);
//         }

//         console.log("Clients data fetched:", clientsData);
//         setClients(clientsData);
//       } catch (err) {
//         console.error("Error fetching clients:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchClients();
//   }, []);

//   // Filter clients based on search text
//   useEffect(() => {
//     if (searchText.trim()) {
//       const filtered = clients.filter((client) => {
//         const data = client.data || client;

//         return (
//           data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.created_at?.includes(searchText) ||
//           data.date_created?.includes(searchText)
//         );
//       });
//       setFilteredClients(filtered);
//       setShowClientDropdown(filtered.length > 0);
//     } else {
//       setFilteredClients([]);
//       setShowClientDropdown(false);
//     }
//   }, [searchText, clients]);

//   // Process invoice data for child components
//   useEffect(() => {
//     // Format the data for InvoiceDetails and InvoiceTable components
//     const processed = {
//       // Convert data format from formData to match the expected structure in child components
//       srNo: 1,
//       date: formData.invoice_date,
//       clientName: formData.client_name,
//       caseId: formData.case_id,
//       contact: formData.client_contact,
//       address: formData.client_address,
//       placeOfSupply: formData.place_of_supply,
//       invoiceAmount: `₹${formData.subtotal}`,
//       invoiceType: formData.invoice_type,
//       invoiceStatus: "Unpaid",
//       amountBalance: `₹${formData.netTotal || formData.subtotal}`,
//       sales_ledger: formData.sales_ledger,
//       client_gstin: formData.client_gstin,
//       // Additional fields for InvoiceDetails
//       invoiceId: formData.invoice_no,
//       dueDate: formData.due_date,
//       clientEmail: formData.client_email,
//       clientState: formData.client_state,

//       //lawyer info
//       firmName: formData.firm_name,
//       lawyerName: formData.lawyer_name,
//       firm_gstin: formData.firm_gstin,
//       lawyerContact: formData.lawyer_contact,
//       lawyer_address: formData.lawyer_address,
//       lawyer_state: formData.lawyer_address,
//       // Invoice items data (already in formData.items)
//       items: formData.items,

//       // Tax information
//       cgst: formData.cgst,
//       sgst: formData.sgst,
//       discount: formData.discount,
//       netTotal: formData.netTotal,
//     };

//     setInvoiceData(processed);
//   }, [formData]);

//   // Handle client selection and fetch details
//   const handleSelectClient = async (caseId) => {
//     try {
//       setLoading(true);
//       console.log(`Fetching case record with ID: ${caseId}`);

//       // Direct API call using fetch with exact case_id
//       const response = await fetch(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
//       );
//       console.log("response:", response);
//       if (!response.ok) {
//         throw new Error(
//           `Failed to fetch client details. Status: ${response.status}`
//         );
//       }

//       const responseData = await response.json();
//       console.log("Case record API response:", responseData);

//       // Extract client data from the response
//       // Check if we have records array with at least one item
//       if (responseData.records && responseData.records.length > 0) {
//         const clientRecord = responseData.records[0];

//         // Make sure to get phone number from all possible fields
//         const phoneNumber =
//           clientRecord.client_contact ||
//           clientRecord.contact ||
//           clientRecord.phone_number ||
//           clientRecord.mobile ||
//           "";

//         // Auto-fill form with client data
//         setFormData((prev) => ({
//           ...prev,
//           client_id: clientRecord.client_id || "",
//           client_name: clientRecord.client_name || "",
//           case_id: responseData.case_id || clientRecord.case_id || "",
//           client_contact: phoneNumber,
//           client_email: clientRecord.client_email || clientRecord.email || "",
//           client_address:
//             clientRecord.client_address || clientRecord.address || "",
//           client_state: clientRecord.client_state || clientRecord.state || "",
//           lawyer_name:
//             clientRecord.lawyer_name || clientRecord.assigned_advocate || "",
//           invoice_no: invoiceNumber,
//           due_date: formatDate(new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)),
//         }));
//       } else {
//         console.error("No records found in API response");
//         setError("No client records found for this case ID.");
//       }

//       setShowClientDropdown(false);
//     } catch (err) {
//       console.error("Error fetching client:", err);
//       setError(`Error fetching client data: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     // Special case: don't allow invoice_no to be changed
//     if (name === "invoice_no") {
//       return;
//     }

//     // Special handling for date fields to ensure correct format
//     if (name === "invoice_date" || name === "due_date") {
//       try {
//         const formattedDate = formatDate(new Date(value));
//         setFormData((prev) => ({
//           ...prev,
//           [name]: formattedDate,
//         }));
//       } catch (err) {
//         console.error("Invalid date format:", err);
//       }
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//       }));

//       // Calculate subtotal based on billing type
//       if (
//         name === "billing_type" ||
//         name === "hourly_rate" ||
//         name === "fixed_fee" ||
//         name === "contingency_fee" ||
//         name === "settlement_amount"
//       ) {
//         calculateSubtotal(name, value);
//       }
//     }
//   };

//   const calculateSubtotal = (changedField, changedValue) => {
//     const updatedFormData = { ...formData, [changedField]: changedValue };
//     let subtotal = 0;

//     // Parse values as floats
//     const hourlyRate = parseFloat(updatedFormData.hourly_rate) || 0;
//     const fixedFee = parseFloat(updatedFormData.fixed_fee) || 0;
//     const settlementAmount = parseFloat(updatedFormData.settlement_amount) || 0;
//     const contingencyRate = parseFloat(updatedFormData.contingency_fee) || 0;

//     // Calculate contingency fee
//     const contingencyFee = (settlementAmount * contingencyRate) / 100;

//     if (updatedFormData.billing_type === "Per Hearing Date") {
//       // Hourly rate + settlement amount + contingency fee
//       subtotal = hourlyRate;
//     } else if (updatedFormData.billing_type === "Fixed Fee") {
//       // Fixed fee + settlement amount + contingency fee
//       subtotal = fixedFee;
//     } else if (updatedFormData.billing_type === "Contingency Fee") {
//       // Only contingency fee
//       subtotal = contingencyFee;
//     }

//     // Calculate taxes
//     const cgstAmount = (subtotal * updatedFormData.cgst) / 100;
//     const sgstAmount = (subtotal * updatedFormData.sgst) / 100;
//     const netTotal =
//       subtotal + cgstAmount + sgstAmount - (updatedFormData.discount || 0);

//     setFormData((prev) => ({
//       ...prev,
//       subtotal: parseFloat(subtotal.toFixed(2)),
//       netTotal: parseFloat(netTotal.toFixed(2)),
//     }));
//   };

//   const handleSubmit = async () => {
//     try {
//       setLoading(true);

//       // Save the current invoice number to localStorage ONLY when the form is successfully submitted
//       localStorage.setItem("lastInvoiceNumber", invoiceNumber);

//       // Ensure dates are in DD-MM-YYYY format
//       const submitData = {
//         ...formData,
//         invoice_date: formData.invoice_date.split("-").reverse().join("-"),
//         due_date: formData.due_date.split("-").reverse().join("-"),
//       };

//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/create/`,
//         submitData
//       );
//       console.log("Invoice created successfully:", response.data);
//       alert("Invoice created successfully!");
//       // Move to next step after successful submission
//       setStep(2);
//     } catch (err) {
//       console.error("Error creating invoice:", err);
//       // More detailed error handling
//       if (err.response && err.response.data) {
//         const errorMessages = Object.entries(err.response.data)
//           .map(([key, messages]) => `${key}: ${messages.join(", ")}`)
//           .join("\n");
//         setError(`Failed to create invoice:\n${errorMessages}`);
//         alert(`Failed to create invoice:\n${errorMessages}`);
//       } else {
//         setError(`Failed to create invoice: ${err.message}`);
//         alert("Failed to create invoice. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Form fields configuration
//   const sections = [
//     {
//       title: "Invoice Details",
//       fields: [
//         {
//           label: "Invoice Number",
//           name: "invoice_no",
//           type: "text",
//           readOnly: true,
//         },
//         {
//           label: "Invoice Date",
//           name: "invoice_date",
//           type: "text",
//           placeholder: "DD-MM-YYYY",
//         },
//         {
//           label: "Due Date",
//           name: "due_date",
//           type: "text",
//           placeholder: "DD-MM-YYYY",
//         },
//         {
//           label: "Invoice Type",
//           name: "invoice_type",
//           type: "select",
//           options: ["Regular", "Proforma", "Credit Note", "Debit Note"],
//         },
//         { label: "Sales Ledger", name: "sales_ledger", type: "text" },
//       ],
//     },
//     {
//       title: "Client Details",
//       fields: [
//         { label: "Client ID", name: "client_id", type: "text" },
//         { label: "Client Name", name: "client_name", type: "text" },
//         { label: "Contact", name: "client_contact", type: "text" },
//         { label: "Address", name: "client_address", type: "text" },
//         { label: "State", name: "client_state", type: "text" },
//         { label: "Client Email", name: "client_email", type: "email" },
//         { label: "Case ID", name: "case_id", type: "text" },
//         { label: "GSTIN", name: "client_gstin", type: "text" },
//       ],
//     },
//     {
//       title: "Lawyer Details",
//       fields: [
//         { label: "Lawyer Name", name: "lawyer_name", type: "text" },
//         { label: "Firm Name", name: "firm_name", type: "text" },
//         { label: "Firm GSTIN", name: "firm_gstin", type: "text" },
//         { label: "Contact", name: "lawyer_contact", type: "text" },
//         { label: "Address", name: "lawyer_address", type: "text" },
//         { label: "State", name: "lawyer_state", type: "text" },
//         { label: "Place of Supply", name: "place_of_supply", type: "text" },
//       ],
//     },
//     {
//       title: "Billing Type",
//       fields: [
//         {
//           label: "Billing Type",
//           name: "billing_type",
//           type: "select",
//           options: ["Hearing Date", "Fixed Fee", "Contingency Fee"],
//         },
//         { label: "Hearing Date", name: "hourly_rate", type: "number" },
//         { label: "Fixed Fee", name: "fixed_fee", type: "number" },
//         {
//           label: "Contingency Fee (%)",
//           name: "contingency_fee",
//           type: "number",
//         },
//         {
//           label: "Settlement Amount",
//           name: "settlement_amount",
//           type: "number",
//         },
//         { label: "Subtotal", name: "subtotal", type: "number", readOnly: true },
//       ],
//     },
//   ];

//   const getFormTitle = () => {
//     return activeTab;
//   };

//   const renderActiveForm = () => {
//     switch (activeTab) {
//       case "Invoice Generation":
//         return (
//           <div>
//             {/* Search Bar */}
//             <div className="flex items-center mb-6 gap-2 max-w-md w-full">
//               <div className="relative w-full">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
//                 <input
//                   id="searchText"
//                   type="text"
//                   placeholder="Search by Client ID, Name, Case Number, or Date"
//                   value={searchText}
//                   onChange={(e) => setSearchText(e.target.value)}
//                   className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
//                 />
//                 <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

//                 {/* Client Dropdown */}
//                 {showClientDropdown && (
//                   <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
//                     {filteredClients.map((client) => {
//                       // Handle both direct data and nested data format
//                       const data = client.data || client;

//                       return (
//                         <div
//                           key={data.case_id || data.id}
//                           className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                           onClick={() => handleSelectClient(data.case_id)}
//                         >
//                           <div className="font-medium">{data.client_name}</div>
//                           <div className="text-sm text-gray-600">
//                             Client ID: {data.client_id} | Case ID:{" "}
//                             {data.case_id || "N/A"}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {loading && <div className="mb-4 text-blue-500">Loading...</div>}
//             {error && <div className="mb-4 text-red-500">{error}</div>}

//             {sections.map((section) => (
//               <div key={section.title} className="mb-8">
//                 <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//                   {section.title}
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {section.fields.map((field) =>
//                     field.type === "select" ? (
//                       <Dropdown
//                         key={field.name}
//                         label={field.label}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleInputChange}
//                         options={field.options || []}
//                       />
//                     ) : (
//                       <InputField
//                         key={field.name}
//                         label={field.label}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleInputChange}
//                         type={field.type}
//                         readOnly={field.readOnly}
//                       />
//                     )
//                   )}
//                 </div>
//               </div>
//             ))}

//             <div className="mb-8">
//               <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//                 GST Calculation
//               </h2>
//               <DataTable
//                 columns={gstColumns}
//                 data={gstData}
//                 NoDataPlaceholder="No GST data available"
//               />
//             </div>
//           </div>
//         );
//       case "Invoice Tracking":
//         return <InvoiceDetails />;
//       case "Payment Reminders":
//         return <InvoiceTable data={[invoiceData]} />;
//       case "Ledger Management":
//         return <LedgerTable />;
//       default:
//         return null;
//     }
//   };

//   const renderButtons = () => {
   
//       return (
//         <div className="flex justify-center space-x-4 mb-8">
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={handleSubmit}
//             disabled={loading}
//           >
//             {loading ? "Saving..." : "Save"}
//           </button>
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={() => setStep(2)}
//           >
//             Next
//           </button>
//         </div>
//       );
  
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Breadcrumb Header */}
//       <div className="text-[#080808] p-4">
//         <div className="container mx-auto flex text-[#080808] items-center">
//           <button className="flex items-center text-[#080808] mr-6 text-sm">
//             <ArrowLeft
//               className="cursor-pointer"
//               onClick={() => navigate(-1)}
//             />
//             <span className="ml-2">Billing & Invoice Management</span>
//           </button>
//           <span className="text-sm mx-2">➔</span>
//           <span className="text-sm font-medium">{getFormTitle()}</span>
//         </div>
//       </div>

//       {/* Tab Buttons */}
//       <div className="flex justify-between gap-2 overflow-x-auto mb-6 px-4">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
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

//       {/* Render Active Form */}
//       <div className="container p-4">
//         <div className="bg-white p-4">{renderActiveForm()}</div>
//       </div>

//       {renderButtons()}
//     </div>
//   );
// };

// export default BillingAndInvoice;


// import React, { useState } from "react";
// import InputField from "../InputField";
// import Dropdown from "../Dropdown";
// import BreadCrumb from "../BreadCrumb";
// import DataTable from "../Tablee";
// import InvoiceDetails from "./InvoicePreview";
// import InvoiceTable from "./InvoiceTable.jsx";
// const BillingAndInvoice = () => {
//   const [step, setStep] = useState(1);
//   const steps = [
//     "Billing Method",
//     "Invoice Generation & Tracking",
//     "Automated Payment Reminder",
//     "Online Payment Gateway Integration",
//   ];
//   const breadcrumbPaths = [
//     { label: "Billing & Invoice", link: true },
//     { label: steps[step - 1], link: false },
//   ];
//   const [activeTab, setActiveTab] = useState("Billing Method");
//   const [formData, setFormData] = useState({
//     invoiceNumber: "12345",
//     invoiceDate: "12345",
//     dueDate: "12345",
//     invoiceType: "Select",
//     salesLedger: "Sale of Service",
//     clientId: "012",
//     clientName: "Abc efg",
//     contact: "+91-12345678",
//     address: "VIP Road Indore",
//     state: "Madhya Pradesh",
//     clientMailId: "abce@gmail.com",
//     caseId: "01234",
//     gstin: "",
//     lawyerInfo: "",
//     billingType: "",
//   });

//   const gstData = [
//     { invoiceType: "0123", taxType: "CGST", rate: "18" },
//     { invoiceType: "01234", taxType: "SGST", rate: "" },
//     { invoiceType: "01123", taxType: "IGST", rate: "" },
//   ];

//   const gstColumns = [
//     { key: "invoiceType", title: "Invoice Type" },
//     { key: "taxType", title: "Tax Type" },
//     { key: "rate", title: "Rate" },
//   ];

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   // Form fields configuration
//   const sections = [
//     {
//       title: "Invoice Details",
//       fields: [
//         { label: "Invoice Number", name: "invoiceNumber", type: "text" },
//         { label: "Invoice Date", name: "invoiceDate", type: "text" },
//         { label: "Due Date", name: "dueDate", type: "text" },
//         {
//           label: "Invoice Type",
//           name: "invoiceType",
//           type: "select",
//           options: ["Select", "Standard", "Proforma", "Credit"],
//         },
//         { label: "Sales Ledger", name: "salesLedger", type: "text" },
//       ],
//     },
//     {
//       title: "Client Details",
//       fields: [
//         { label: "Client ID", name: "clientId", type: "text" },
//         { label: "Client Name", name: "clientName", type: "text" },
//         { label: "Contact", name: "contact", type: "text" },
//         { label: "Address", name: "address", type: "text" },
//         { label: "State", name: "state", type: "text" },
//         { label: "Client Mail ID", name: "clientMailId", type: "email" },
//         { label: "Case ID", name: "caseId", type: "text" },
//         { label: "GSTIN", name: "gstin", type: "text" },
//       ],
//     },
//     {
//       title: "Lawyer Details",
//       fields: [
//         { label: "Lawyer ID", name: "lawyerId", type: "text" },
//         { label: "Lawyer Name", name: "lawyerName", type: "text" },
//         { label: "Contact", name: "lawyerContact", type: "text" },
//         { label: "Email", name: "lawyerEmail", type: "email" },
//       ],
//     },
//     {
//       title: "Billing Type",
//       fields: [
//         {
//           label: "Billing Type",
//           name: "billingType",
//           type: "select",
//           options: ["Select", "Hourly Rate", "Fixed Fee", "Contingency Fee"],
//         },
//         { label: "Hourly Rate", name: "hourlyRate", type: "text" },
//         { label: "Fixed Fee", name: "fixedFee", type: "text" },
//         { label: "Contingency Fee", name: "contingencyFee", type: "email" },
//         { label: "Settlement Amount", name: "settlementAmount", type: "email" },
//         { label: "Subtotal", name: "subtotal", type: "email" },
//       ],
//     },
//   ];

//   const renderStepContent = () => {
//     if (step === 2) {
//       return <InvoiceDetails />;
//     }
//     if (step === 3) {
//       return <InvoiceTable />; // Show the table on step 3
//     }

//     return (
//       <>
//         {sections.map((section) => (
//           <div key={section.title} className="mb-8">
//             <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//               {section.title}
//             </h2>
//             <div className="grid grid-cols-1 gap-4">
//               {section.fields.map((field) =>
//                 field.type === "select" ? (
//                   <Dropdown
//                     key={field.name}
//                     label={field.label}
//                     name={field.name}
//                     value={formData[field.name]}
//                     onChange={handleInputChange}
//                     options={field.options || []}
//                   />
//                 ) : (
//                   <InputField
//                     key={field.name}
//                     label={field.label}
//                     name={field.name}
//                     value={formData[field.name]}
//                     onChange={handleInputChange}
//                     type={field.type}
//                   />
//                 )
//               )}
//             </div>
//           </div>
//         ))}

//         <div className="mb-8">
//           <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//             GST Calculation
//           </h2>
//           <DataTable
//             columns={gstColumns}
//             data={gstData}
//             NoDataPlaceholder="No GST data available"
//           />
//         </div>
//       </>
//     );
//   };

//   const renderButtons = () => {
//     if (step === 1) {
//       return (
//         <div className="flex justify-center space-x-4 mb-8">
//           <button className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300">
//             Save
//           </button>
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={() => setStep(2)}
//           >
//             Next
//           </button>
//         </div>
//       );
//     }

//     if (step === 2 || step === 3 || step === 4) {
//       return (
//         <div className="flex justify-center space-x-4 mb-8">
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={() => setStep(step - 1)}
//           >
//             Back
//           </button>
//           <button className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300">
//             Save
//           </button>
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={() => setStep(step + 1)}
//           >
//             Next
//           </button>
//         </div>
//       );
//     }

//     return null;
//   };

//   return (
//     <div className="bg-gray-50  p-4">
//       <BreadCrumb paths={breadcrumbPaths} />

//       <div className="flex mb-8 border-b border-gray-300">
//         {steps.map((label, index) => (
//           <button
//             key={index}
//             type="button"
//             className={`flex-1 text-center py-3 font-semibold transition-colors duration-300
//         ${
//           step === index + 1
//             ? "bg-[#214162] text-white"
//             : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//         }`}
//             onClick={() => setStep(index + 1)}
//           >
//             {label}
//           </button>
//         ))}
//       </div>

//       <div className="px-4">{renderStepContent()}</div>

//       {renderButtons()}
//     </div>
//   );
// };

// export default BillingAndInvoice;
/* eslint-disable no-unused-vars */
// /* eslint-disable no-dupe-keys */
// import React, { useState, useEffect } from "react";
// import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import InputField from "../InputField";
// import Dropdown from "../Dropdown";
// import BreadCrumb from "../BreadCrumb";
// import DataTable from "../Tablee";
// import InvoiceDetails from "./InvoicePreview";
// import InvoiceTable from "./InvoiceTable.JSX";
// import LedgerTable from "./LedgerTable.jsx";

// const BillingAndInvoice = () => {
//   const [activeTab, setActiveTab] = useState("Invoice Generation");
//   const navigate = useNavigate();

//   const tabs = [
//     "Invoice Generation",
//     "Invoice Tracking",
//     "Payment Reminders",
//     "Ledger Management",
//   ];

//   const [step, setStep] = useState(1);
//   const steps = [
//     "Billing Method",
//     "Invoice Generation & Tracking",
//     "Automated Payment Reminder",
//     "Online Payment Gateway Integration",
//   ];
//   const breadcrumbPaths = [
//     { label: "Billing & Invoice", link: true },
//     { label: steps[step - 1], link: false },
//   ];

//   // Search functionality states
//   const [searchText, setSearchText] = useState("");
//   const [clients, setClients] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [filteredClients, setFilteredClients] = useState([]);
//   const [showClientDropdown, setShowClientDropdown] = useState(false);
//   const [invoiceNumber, setInvoiceNumber] = useState("");
//   const [invoiceData, setInvoiceData] = useState(null); // Added to store processed invoice data

//   // Function to format date (yyyy-MM-dd)
//   const formatDate = (date) => {
//     const d = new Date(date);
//     const day = String(d.getDate()).padStart(2, "0");
//     const month = String(d.getMonth() + 1).padStart(2, "0");
//     const year = d.getFullYear();
//     return `${year}-${month}-${day}`;
//   };

//   // Function to generate sequential invoice number
//   const generateInvoiceNumber = () => {
//     // Get the last invoice number from localStorage
//     const lastInvoiceNumber =
//       localStorage.getItem("lastInvoiceNumber") || "000";

//     // Parse as integer and increment by 1
//     const nextNumberInt = parseInt(lastInvoiceNumber, 10) + 1;

//     // Format as 3-digit string with leading zeros
//     const nextNumber = String(nextNumberInt).padStart(3, "0");

//     return nextNumber;
//   };

//   // Initialize invoice number only once when component mounts
//   useEffect(() => {
//     const newInvoiceNumber = generateInvoiceNumber();
//     setInvoiceNumber(newInvoiceNumber);

//     // Update form data with the generated invoice number
//     setFormData((prevData) => ({
//       ...prevData,
//       invoice_no: newInvoiceNumber,
//     }));
//   }, []);

//   const [formData, setFormData] = useState({
//     invoice_no: "",
//     invoice_date: formatDate(new Date()),
//     due_date: "",
//     invoice_type: "Regular",
//     sales_ledger: "Sale of Service",

//     client_id: "",
//     client_name: "",
//     client_contact: "",
//     client_address: "",
//     client_state: "",
//     client_email: "",
//     case_id: "",
//     client_gstin: "",

//     lawyer_name: "",
//     firm_name: "",
//     firm_gstin: "",
//     lawyer_contact: "",
//     lawyer_address: "",
//     lawyer_state: "",
//     place_of_supply: "",

//     billing_type: "Per Hearing Date",
//     hourly_rate: 0,
//     fixed_fee: 0,
//     contingency_fee: 0,
//     settlement_amount: 0,
//     subtotal: 0,

//     cgst: 9,
//     sgst: 9,
//     igst: 0,

//     // Added fields for invoice items
//     // items: [
//     //   {
//     //     srNo: 1,
//     //     description: "",
//     //     hsnCode: "",
//     //     billingType:  "",
//     //     service: "",
//     //     rate: "",
//     //     amount: "",
//     //   },
//     //   {
//     //     srNo: 2,
//     //     description: "Case Dispute Charges",
//     //     hsnCode: "8557",
//     //     billingType: "Hourly",
//     //     service: 5,
//     //     rate: 500,
//     //     amount: 2500,
//     //   },
//     // ],
//     subtotal: 0,
//     discount: 0,
//     netTotal: 0,
//   });

//   const gstData = [
//     { invoiceType: "Regular", taxType: "CGST", rate: "9%" },
//     { invoiceType: "Regular", taxType: "SGST", rate: "9%" },
//     { invoiceType: "Interstate", taxType: "IGST", rate: "18%" },
//   ];

//   const gstColumns = [
//     { key: "invoiceType", title: "Invoice Type" },
//     { key: "taxType", title: "Tax Type" },
//     { key: "rate", title: "Rate" },
//   ];

//   // Fetch client list on component mount
//   useEffect(() => {
//     const fetchClients = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(
//           `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
//         );
//         if (!response.ok) throw new Error("Failed to fetch clients.");
//         const responseData = await response.json();

//         // Handle both possible API response formats (direct array or data.results)
//         let clientsData;
//         if (Array.isArray(responseData)) {
//           clientsData = responseData;
//         } else if (responseData.data && Array.isArray(responseData.data)) {
//           clientsData = responseData.data;
//         } else if (
//           responseData.results &&
//           Array.isArray(responseData.results)
//         ) {
//           clientsData = responseData.results;
//         } else {
//           clientsData = [];
//           console.error("Unexpected API response format:", responseData);
//         }

//         console.log("Clients data fetched:", clientsData);
//         setClients(clientsData);
//       } catch (err) {
//         console.error("Error fetching clients:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchClients();
//   }, []);

//   // Filter clients based on search text
//   useEffect(() => {
//     if (searchText.trim()) {
//       const filtered = clients.filter((client) => {
//         const data = client.data || client;

//         return (
//           data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
//           data.created_at?.includes(searchText) ||
//           data.date_created?.includes(searchText)
//         );
//       });
//       setFilteredClients(filtered);
//       setShowClientDropdown(filtered.length > 0);
//     } else {
//       setFilteredClients([]);
//       setShowClientDropdown(false);
//     }
//   }, [searchText, clients]);

//   // Process invoice data for child components
//   useEffect(() => {
//     // Format the data for InvoiceDetails and InvoiceTable components
//     const processed = {
//       // Convert data format from formData to match the expected structure in child components
//       srNo: 1,
//       date: formData.invoice_date,
//       clientName: formData.client_name,
//       caseId: formData.case_id,
//       contact: formData.client_contact,
//       address: formData.client_address,
//       placeOfSupply: formData.place_of_supply,
//       invoiceAmount: `₹${formData.subtotal}`,
//       invoiceType: formData.invoice_type,
//       invoiceStatus: "Unpaid",
//       amountBalance: `₹${formData.netTotal || formData.subtotal}`,
//       sales_ledger: formData.sales_ledger,
//       client_gstin: formData.client_gstin,
//       // Additional fields for InvoiceDetails
//       invoiceId: formData.invoice_no,
//       dueDate: formData.due_date,
//       clientEmail: formData.client_email,
//       clientState: formData.client_state,

//       //lawyer info
//       firmName: formData.firm_name,
//       lawyerName: formData.lawyer_name,
//       firm_gstin: formData.firm_gstin,
//       lawyerContact: formData.lawyer_contact,
//       lawyer_address: formData.lawyer_address,
//       lawyer_state: formData.lawyer_address,
//       // Invoice items data (already in formData.items)
//       items: formData.items,

//       // Tax information
//       cgst: formData.cgst,
//       sgst: formData.sgst,
//       discount: formData.discount,
//       netTotal: formData.netTotal,
//     };

//     setInvoiceData(processed);
//   }, [formData]);

//   // Handle client selection and fetch details
//   const handleSelectClient = async (caseId) => {
//     try {
//       setLoading(true);
//       console.log(`Fetching case record with ID: ${caseId}`);

//       // Direct API call using fetch with exact case_id
//       const response = await fetch(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
//       );
//       console.log("response:", response);
//       if (!response.ok) {
//         throw new Error(
//           `Failed to fetch client details. Status: ${response.status}`
//         );
//       }

//       const responseData = await response.json();
//       console.log("Case record API response:", responseData);

//       // Extract client data from the response
//       // Check if we have records array with at least one item
//       if (responseData.records && responseData.records.length > 0) {
//         const clientRecord = responseData.records[0];

//         // Make sure to get phone number from all possible fields
//         const phoneNumber =
//           clientRecord.client_contact ||
//           clientRecord.contact ||
//           clientRecord.phone_number ||
//           clientRecord.mobile ||
//           "";

//         // Auto-fill form with client data (removed due_date auto-fill)
//         setFormData((prev) => ({
//           ...prev,
//           client_id: clientRecord.client_id || "",
//           client_name: clientRecord.client_name || "",
//           case_id: responseData.case_id || clientRecord.case_id || "",
//           client_contact: phoneNumber,
//           client_email: clientRecord.client_email || clientRecord.email || "",
//           client_address:
//             clientRecord.client_address || clientRecord.address || "",
//           client_state: clientRecord.client_state || clientRecord.state || "",
//           lawyer_name:
//             clientRecord.lawyer_name || clientRecord.assigned_advocate || "",
//           invoice_no: invoiceNumber,
//           // Removed auto due_date fill - let user pick
//         }));
//       } else {
//         console.error("No records found in API response");
//         setError("No client records found for this case ID.");
//       }

//       setShowClientDropdown(false);
//     } catch (err) {
//       console.error("Error fetching client:", err);
//       setError(`Error fetching client data: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     // Special case: don't allow invoice_no to be changed
//     if (name === "invoice_no") {
//       return;
//     }

//     // Special handling for date fields to ensure correct format
//     if (name === "invoice_date" || name === "due_date") {
//       try {
//         const formattedDate = formatDate(new Date(value));
//         setFormData((prev) => ({
//           ...prev,
//           [name]: formattedDate,
//         }));
//       } catch (err) {
//         console.error("Invalid date format:", err);
//       }
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//       }));

//       // Calculate subtotal based on billing type
//       if (
//         name === "billing_type" ||
//         name === "hourly_rate" ||
//         name === "fixed_fee" ||
//         name === "contingency_fee" ||
//         name === "settlement_amount"
//       ) {
//         calculateSubtotal(name, value);
//       }
//     }
//   };

//   const calculateSubtotal = (changedField, changedValue) => {
//     const updatedFormData = { ...formData, [changedField]: changedValue };
//     let subtotal = 0;

//     // Parse values as floats
//     const hourlyRate = parseFloat(updatedFormData.hourly_rate) || 0;
//     const fixedFee = parseFloat(updatedFormData.fixed_fee) || 0;
//     const settlementAmount = parseFloat(updatedFormData.settlement_amount) || 0;
//     const contingencyRate = parseFloat(updatedFormData.contingency_fee) || 0;

//     // Calculate contingency fee
//     const contingencyFee = (settlementAmount * contingencyRate) / 100;

//     if (updatedFormData.billing_type === "Per Hearing Date") {
//       // Hourly rate + settlement amount + contingency fee
//       subtotal = hourlyRate;
//     } else if (updatedFormData.billing_type === "Fixed Fee") {
//       // Fixed fee + settlement amount + contingency fee
//       subtotal = fixedFee;
//     } else if (updatedFormData.billing_type === "Contingency Fee") {
//       // Only contingency fee
//       subtotal = contingencyFee;
//     }

//     // Calculate taxes
//     const cgstAmount = (subtotal * updatedFormData.cgst) / 100;
//     const sgstAmount = (subtotal * updatedFormData.sgst) / 100;
//     const netTotal =
//       subtotal + cgstAmount + sgstAmount - (updatedFormData.discount || 0);

//     setFormData((prev) => ({
//       ...prev,
//       subtotal: parseFloat(subtotal.toFixed(2)),
//       netTotal: parseFloat(netTotal.toFixed(2)),
//     }));
//   };

//   // Function to save data to localStorage
//   const saveToLocalStorage = (data) => {
//     try {
//       // Create a unique key for the invoice based on invoice number and timestamp
//       const invoiceKey = `invoice_${data.invoice_no}_${Date.now()}`;
      
//       // Get existing invoices from localStorage
//       const existingInvoices = JSON.parse(localStorage.getItem('invoices') || '[]');
      
//       // Add current invoice data
//       const invoiceRecord = {
//         id: invoiceKey,
//         ...data,
//         createdAt: new Date().toISOString(),
//         status: 'saved'
//       };
      
//       existingInvoices.push(invoiceRecord);
      
//       // Save updated invoices list
//       localStorage.setItem('invoices', JSON.stringify(existingInvoices));
      
//       // Also save the current invoice separately for quick access
//       localStorage.setItem('currentInvoice', JSON.stringify(invoiceRecord));
      
//       console.log('Invoice data saved to localStorage:', invoiceRecord);
//       return true;
//     } catch (error) {
//       console.error('Error saving to localStorage:', error);
//       return false;
//     }
//   };

//   const handleSubmit = async () => {
//     try {
//       setLoading(true);

//       // Ensure dates are in DD-MM-YYYY format for API
//       const submitData = {
//         ...formData,
//         invoice_date: formData.invoice_date.split("-").reverse().join("-"),
//         due_date: formData.due_date.split("-").reverse().join("-"),
//       };

//       // Save to localStorage first
//       const localStorageSaved = saveToLocalStorage(formData);
      
//       if (!localStorageSaved) {
//         alert('Warning: Failed to save data locally, but will continue with API submission.');
//       }

//       // Submit to API
//       const response = await axios.post(
//         `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/create/`,
//         submitData
//       );
      
//       console.log("Invoice created successfully:", response.data);
      
//       // Save the current invoice number to localStorage ONLY when the form is successfully submitted
//       localStorage.setItem("lastInvoiceNumber", invoiceNumber);
      
//       // Update the saved record with API response
//       if (localStorageSaved) {
//         const currentInvoice = JSON.parse(localStorage.getItem('currentInvoice'));
//         if (currentInvoice) {
//           currentInvoice.apiResponse = response.data;
//           currentInvoice.status = 'submitted';
//           localStorage.setItem('currentInvoice', JSON.stringify(currentInvoice));
//         }
//       }
      
//       alert("Invoice created and saved successfully!");
//       // Move to next step after successful submission
//       setStep(2);
//     } catch (err) {
//       console.error("Error creating invoice:", err);
//       // More detailed error handling
//       if (err.response && err.response.data) {
//         const errorMessages = Object.entries(err.response.data)
//           .map(([key, messages]) => `${key}: ${messages.join(", ")}`)
//           .join("\n");
//         setError(`Failed to create invoice:\n${errorMessages}`);
//         alert(`Failed to create invoice:\n${errorMessages}`);
//       } else {
//         setError(`Failed to create invoice: ${err.message}`);
//         alert("Failed to create invoice. Please try again.");
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Form fields configuration
//   const sections = [
//     {
//       title: "Invoice Details",
//       fields: [
//         {
//           label: "Invoice Number",
//           name: "invoice_no",
//           type: "text",
//           readOnly: true,
//         },
//         {
//           label: "Invoice Date",
//           name: "invoice_date",
//           type: "date",
//         },
//         {
//           label: "Due Date",
//           name: "due_date",
//           type: "date",
//         },
//         {
//           label: "Invoice Type",
//           name: "invoice_type",
//           type: "select",
//           options: ["Regular", "Proforma", "Credit Note", "Debit Note", "Interstate", "Intrastate"],
//         },
//         { label: "Sales Ledger", name: "sales_ledger", type: "text" },
//       ],
//     },
//     {
//       title: "Client Details",
//       fields: [
//         { label: "Client ID", name: "client_id", type: "text" },
//         { label: "Client Name", name: "client_name", type: "text" },
//         { label: "Contact", name: "client_contact", type: "text" },
//         { label: "Address", name: "client_address", type: "text" },
//         { label: "State", name: "client_state", type: "text" },
//         { label: "Client Email", name: "client_email", type: "email" },
//         { label: "Case ID", name: "case_id", type: "text" },
//         { label: "GSTIN", name: "client_gstin", type: "text" },
//       ],
//     },
//     {
//       title: "Lawyer Details",
//       fields: [
//         { label: "Lawyer Name", name: "lawyer_name", type: "text" },
//         { label: "Firm Name", name: "firm_name", type: "text" },
//         { label: "Firm GSTIN", name: "firm_gstin", type: "text" },
//         { label: "Contact", name: "lawyer_contact", type: "text" },
//         { label: "Address", name: "lawyer_address", type: "text" },
//         { label: "State", name: "lawyer_state", type: "text" },
//         { label: "Place of Supply", name: "place_of_supply", type: "text" },
//       ],
//     },
//     {
//       title: "Billing Type",
//       fields: [
//         {
//           label: "Billing Type",
//           name: "billing_type",
//           type: "select",
//           options: ["Hearing Date", "Fixed Fee", "Contingency Fee"],
//         },
//         { label: "Hearing Date", name: "hourly_rate", type: "number" },
//         { label: "Fixed Fee", name: "fixed_fee", type: "number" },
//         {
//           label: "Contingency Fee (%)",
//           name: "contingency_fee",
//           type: "number",
//         },
//         {
//           label: "Settlement Amount",
//           name: "settlement_amount",
//           type: "number",
//         },
//         { label: "Subtotal", name: "subtotal", type: "number", readOnly: true },
//       ],
//     },
//   ];

//   const getFormTitle = () => {
//     return activeTab;
//   };

//   const renderActiveForm = () => {
//     switch (activeTab) {
//       case "Invoice Generation":
//         return (
//           <div>
//             {/* Search Bar */}
//             <div className="flex items-center mb-6 gap-2 max-w-md w-full">
//               <div className="relative w-full">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
//                 <input
//                   id="searchText"
//                   type="text"
//                   placeholder="Search by Client ID, Name, Case Number, or Date"
//                   value={searchText}
//                   onChange={(e) => setSearchText(e.target.value)}
//                   className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
//                 />
//                 <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

//                 {/* Client Dropdown */}
//                 {showClientDropdown && (
//                   <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
//                     {filteredClients.map((client) => {
//                       // Handle both direct data and nested data format
//                       const data = client.data || client;

//                       return (
//                         <div
//                           key={data.case_id || data.id}
//                           className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
//                           onClick={() => handleSelectClient(data.case_id)}
//                         >
//                           <div className="font-medium">{data.client_name}</div>
//                           <div className="text-sm text-gray-600">
//                             Client ID: {data.client_id} | Case ID:{" "}
//                             {data.case_id || "N/A"}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 )}
//               </div>
//             </div>

//             {loading && <div className="mb-4 text-blue-500">Loading...</div>}
//             {error && <div className="mb-4 text-red-500">{error}</div>}

//             {sections.map((section) => (
//               <div key={section.title} className="mb-8">
//                 <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//                   {section.title}
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   {section.fields.map((field) =>
//                     field.type === "select" ? (
//                       <Dropdown
//                         key={field.name}
//                         label={field.label}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleInputChange}
//                         options={field.options || []}
//                       />
//                     ) : (
//                       <InputField
//                         key={field.name}
//                         label={field.label}
//                         name={field.name}
//                         value={formData[field.name]}
//                         onChange={handleInputChange}
//                         type={field.type}
//                         readOnly={field.readOnly}
//                       />
//                     )
//                   )}
//                 </div>
//               </div>
//             ))}

//             <div className="mb-8">
//               <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
//                 GST Calculation
//               </h2>
//               <DataTable
//                 columns={gstColumns}
//                 data={gstData}
//                 NoDataPlaceholder="No GST data available"
//               />
//             </div>
//           </div>
//         );
//       case "Invoice Tracking":
//         return <InvoiceDetails />;
//       case "Payment Reminders":
//         return <InvoiceTable data={[invoiceData]} />;
//       case "Ledger Management":
//         return <LedgerTable />;
//       default:
//         return null;
//     }
//   };

//   const renderButtons = () => {
   
//       return (
//         <div className="flex justify-center space-x-4 mb-8">
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={handleSubmit}
//             disabled={loading}
//           >
//             {loading ? "Saving..." : "Save"}
//           </button>
//           <button
//             className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
//             onClick={() => setStep(2)}
//           >
//             Next
//           </button>
//         </div>
//       );
  
//   };

//   return (
//     <div className="min-h-screen bg-white">
//       {/* Breadcrumb Header */}
//      <div className="text-gray-700 p-4">
//   <div className="container mx-auto flex items-center text-gray-700 mb-5">
//     <button
//       onClick={() => navigate(-1)}
//       className="text-xl mr-2 font-medium hover:underline"
//     >
//       Billing & Invoice Management
//     </button>
//     <span className="text-xl mx-2">❯</span>
//     <span className="text-xl font-medium">{getFormTitle()}</span>
//   </div>
// </div>

      
//       {/* Tab Buttons */}
//       <div className="flex justify-between gap-2 overflow-x-auto mb-6 px-4">
//         {tabs.map((tab) => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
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

//       {/* Render Active Form */}
//       <div className="container p-4">
//         <div className="bg-white p-4">{renderActiveForm()}</div>
//       </div>

//       {renderButtons()}
//     </div>
//   );
// };

// export default BillingAndInvoice;

import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import InputField from "../InputField";
import Dropdown from "../Dropdown";
import BreadCrumb from "../BreadCrumb";
import DataTable from "../Tablee";
import InvoiceDetails from "./InvoicePreview";//update Path
import InvoiceTable from "./InvoiceTable.jsx";
import LedgerTable from "./LedgerTable.jsx";

const BillingAndInvoice = () => {
  const [activeTab, setActiveTab] = useState("Invoice Generation");
  const navigate = useNavigate();

  const tabs = [
    "Invoice Generation",
    "Invoice Tracking",
    "Payment Reminders",
    "Ledger Management",
  ];

  const [step, setStep] = useState(1);
  const steps = [
    "Billing Method",
    "Invoice Generation & Tracking",
    "Automated Payment Reminder",
    "Online Payment Gateway Integration",
  ];
  const breadcrumbPaths = [
    { label: "Billing & Invoice", link: true },
    { label: steps[step - 1], link: false },
  ];

  // Search functionality states
  const [searchText, setSearchText] = useState("");
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filteredClients, setFilteredClients] = useState([]);
  const [showClientDropdown, setShowClientDropdown] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [invoiceData, setInvoiceData] = useState(null);
  const [apiSuccess, setApiSuccess] = useState(false);

  // Function to format date (yyyy-MM-dd)
  const formatDate = (date) => {
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${year}-${month}-${day}`;
  };

  // Function to generate sequential invoice number
  const generateInvoiceNumber = () => {
    const lastInvoiceNumber =
      localStorage.getItem("lastInvoiceNumber") || "000";
    const nextNumberInt = parseInt(lastInvoiceNumber, 10) + 1;
    const nextNumber = String(nextNumberInt).padStart(3, "0");
    return nextNumber;
  };

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedFormData = localStorage.getItem("billingFormData");
    if (savedFormData) {
      try {
        const parsedData = JSON.parse(savedFormData);
        setFormData(parsedData);
        setInvoiceNumber(parsedData.invoice_no || generateInvoiceNumber());
      } catch (error) {
        console.error("Error parsing saved form data:", error);
        const newInvoiceNumber = generateInvoiceNumber();
        setInvoiceNumber(newInvoiceNumber);
        setFormData((prev) => ({
          ...prev,
          invoice_no: newInvoiceNumber,
        }));
      }
    } else {
      const newInvoiceNumber = generateInvoiceNumber();
      setInvoiceNumber(newInvoiceNumber);
      setFormData((prev) => ({
        ...prev,
        invoice_no: newInvoiceNumber,
      }));
    }
  }, []);

  const [formData, setFormData] = useState({
    invoice_no: "",
    invoice_date: formatDate(new Date()),
    due_date: "",
    invoice_type: "Regular",
    sales_ledger: "",

    client_id: "",
    client_name: "",
    client_contact: "",
    client_address: "",
    client_state: "",
    client_email: "",
    case_id: "",
    client_gstin: "",

    lawyer_name: "",
    firm_name: "",
    firm_gstin: "",
    lawyer_contact: "",
    lawyer_address: "",
    lawyer_state: "",
    place_of_supply: "",

    billing_type: "Per Hearing Date",
    hourly_rate: 0,
    fixed_fee: 0,
    contingency_fee: 0,
    settlement_amount: 0,
    subtotal: 0,

    cgst: 0,
    sgst: 0,
    igst: 0,

    discount: 0,
    netTotal: 0,
  });

  // Update GST rates based on client and lawyer state comparison
  useEffect(() => {
    if (formData.client_state && formData.lawyer_state) {
      const isSameState = formData.client_state === formData.lawyer_state;

      setFormData((prev) => ({
        ...prev,
        cgst: isSameState ? 9 : 0,
        sgst: isSameState ? 9 : 0,
        igst: isSameState ? 0 : 18,
        invoice_type: isSameState ? "Regular" : "Interstate",
      }));
    }
  }, [formData.client_state, formData.lawyer_state]);

  const gstData = [
    { invoiceType: "Regular", taxType: "CGST", rate: "9%" },
    { invoiceType: "Regular", taxType: "SGST", rate: "9%" },
    { invoiceType: "Interstate", taxType: "IGST", rate: "18%" },
  ];

  const gstColumns = [
    { key: "invoiceType", title: "Invoice Type" },
    { key: "taxType", title: "Tax Type" },
    { key: "rate", title: "Rate" },
  ];

  // Fetch client list on component mount
  useEffect(() => {
    const fetchClients = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
        );
        if (!response.ok) throw new Error("Failed to fetch clients.");
        const responseData = await response.json();

        let clientsData;
        if (Array.isArray(responseData)) {
          clientsData = responseData;
        } else if (responseData.data && Array.isArray(responseData.data)) {
          clientsData = responseData.data;
        } else if (
          responseData.results &&
          Array.isArray(responseData.results)
        ) {
          clientsData = responseData.results;
        } else {
          clientsData = [];
          console.error("Unexpected API response format:", responseData);
        }

        console.log("Clients data fetched:", clientsData);
        setClients(clientsData);
      } catch (err) {
        console.error("Error fetching clients:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchClients();
  }, []);

  // Filter clients based on search text
  useEffect(() => {
    if (searchText.trim()) {
      const filtered = clients.filter((client) => {
        const data = client.data || client;
        return (
          data.client_name?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.client_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_number?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.case_id?.toLowerCase().includes(searchText.toLowerCase()) ||
          data.created_at?.includes(searchText) ||
          data.date_created?.includes(searchText)
        );
      });
      setFilteredClients(filtered);
      setShowClientDropdown(filtered.length > 0);
    } else {
      setFilteredClients([]);
      setShowClientDropdown(false);
    }
  }, [searchText, clients]);

  // Process invoice data for child components
  useEffect(() => {
    const processed = {
      srNo: 1,
      date: formData.invoice_date,
      clientName: formData.client_name,
      caseId: formData.case_id,
      contact: formData.client_contact,
      address: formData.client_address,
      placeOfSupply: formData.place_of_supply,
      invoiceAmount: `₹${formData.subtotal}`,
      invoiceType: formData.invoice_type,
      invoiceStatus: "Unpaid",
      amountBalance: `₹${formData.netTotal || formData.subtotal}`,
      sales_ledger: formData.sales_ledger,
      client_gstin: formData.client_gstin,
      invoiceId: formData.invoice_no,
      dueDate: formData.due_date,
      clientEmail: formData.client_email,
      clientState: formData.client_state,
      firmName: formData.firm_name,
      lawyerName: formData.lawyer_name,
      firm_gstin: formData.firm_gstin,
      lawyerContact: formData.lawyer_contact,
      lawyer_address: formData.lawyer_address,
      lawyer_state: formData.lawyer_address,
      items: formData.items,
      cgst: formData.cgst,
      sgst: formData.sgst,
      discount: formData.discount,
      netTotal: formData.netTotal,
    };

    setInvoiceData(processed);
  }, [formData]);

  // Function to fetch lawyer details by lawyer name
  const fetchLawyerDetails = async (lawyerName) => {
    try {
      console.log(`Fetching lawyer details for: ${lawyerName}`);
      const response = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/client/get-by-lawyer-business-form/${encodeURIComponent(lawyerName)}/`
      );

      if (!response.ok) {
        throw new Error(
          `Failed to fetch lawyer details. Status: ${response.status}`
        );
      }

      const lawyerData = await response.json();
      console.log("Lawyer details API response:", lawyerData);

      if (Array.isArray(lawyerData) && lawyerData.length > 0) {
        const lawyer = lawyerData[0];
        return {
          firm_name: lawyer.company_firm_name || "",
          lawyer_contact: lawyer.mobile || "",
          firm_gstin: lawyer.gstin || "",
          lawyer_address: lawyer.address_line1 || "",
          lawyer_state: lawyer.state || "",
          place_of_supply: lawyer.invoice_bill_place_form || "",
        };
      } else {
        console.warn("No lawyer data found in API response");
        return null;
      }
    } catch (err) {
      console.error("Error fetching lawyer details:", err);
      setError(`Error fetching lawyer data: ${err.message}`);
      return null;
    }
  };

  // Handle client selection and fetch details
  const handleSelectClient = async (caseId) => {
    try {
      setLoading(true);
      console.log(`Fetching case record with ID: ${caseId}`);

      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`
      );
      console.log("response:", response);
      if (!response.ok) {
        throw new Error(
          `Failed to fetch client details. Status: ${response.status}`
        );
      }

      const responseData = await response.json();
      console.log("Case record API response:", responseData);

      if (responseData.records && responseData.records.length > 0) {
        const clientRecord = responseData.records[0];
        const phoneNumber =
          clientRecord.client_contact ||
          clientRecord.contact ||
          clientRecord.phone_number ||
          clientRecord.mobile ||
          "";

        const lawyerName = clientRecord.lawyer_assigned || "";

        let updatedFormData = {
          ...formData,
          client_id: clientRecord.client_id || "",
          client_name: clientRecord.client_name || "",
          case_id: responseData.case_id || clientRecord.case_id || "",
          client_contact: phoneNumber,
          client_email: clientRecord.client_email || clientRecord.email || "",
          client_address:
            clientRecord.client_address || clientRecord.address || "",
          client_state: clientRecord.client_state || clientRecord.state || "",
          lawyer_name: lawyerName,
          invoice_no: invoiceNumber,
        };

        if (lawyerName) {
          console.log("Fetching lawyer details for:", lawyerName);
          const lawyerDetails = await fetchLawyerDetails(lawyerName);

          if (lawyerDetails) {
            updatedFormData = {
              ...updatedFormData,
              ...lawyerDetails,
            };
            console.log("Lawyer details auto-filled:", lawyerDetails);
          }
        }

        setFormData(updatedFormData);
        localStorage.setItem(
          "billingFormData",
          JSON.stringify(updatedFormData)
        );
      } else {
        console.error("No records found in API response");
        setError("No client records found for this case ID.");
      }

      setShowClientDropdown(false);
    } catch (err) {
      console.error("Error fetching client:", err);
      setError(`Error fetching client data: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    if (name === "invoice_no") {
      return;
    }

    let updatedFormData;

    if (name === "invoice_date" || name === "due_date") {
      try {
        const formattedDate = formatDate(new Date(value));
        updatedFormData = {
          ...formData,
          [name]: formattedDate,
        };
      } catch (err) {
        console.error("Invalid date format:", err);
        updatedFormData = {
          ...formData,
          [name]: value,
        };
      }
    } else {
      updatedFormData = {
        ...formData,
        [name]: value,
      };

      if (
        name === "billing_type" ||
        name === "hourly_rate" ||
        name === "fixed_fee" ||
        name === "contingency_fee" ||
        name === "settlement_amount"
      ) {
        updatedFormData = calculateSubtotal(name, value, updatedFormData);
      }
    }

    setFormData(updatedFormData);
    localStorage.setItem("billingFormData", JSON.stringify(updatedFormData));
  };

  const calculateSubtotal = (changedField, changedValue, currentFormData) => {
    const updatedFormData = {
      ...currentFormData,
      [changedField]: changedValue,
    };
    let subtotal = 0;

    const hourlyRate = parseFloat(updatedFormData.hourly_rate) || 0;
    const fixedFee = parseFloat(updatedFormData.fixed_fee) || 0;
    const settlementAmount = parseFloat(updatedFormData.settlement_amount) || 0;
    const contingencyRate = parseFloat(updatedFormData.contingency_fee) || 0;
    const contingencyFee = (settlementAmount * contingencyRate) / 100;

    // Only show amount in subtotal for Fixed Fee billing type
    if (updatedFormData.billing_type === "Fixed Fee") {
      subtotal = fixedFee;
    } else if (updatedFormData.billing_type === "Per Hearing Date") {
      subtotal = hourlyRate;
    } else if (updatedFormData.billing_type === "Contingency Fee") {
      subtotal = contingencyFee;
    }

    // Calculate taxes based on current GST rates
    const cgstAmount = (subtotal * updatedFormData.cgst) / 100;
    const sgstAmount = (subtotal * updatedFormData.sgst) / 100;
    const igstAmount = (subtotal * updatedFormData.igst) / 100;

    // Use the appropriate tax (IGST if interstate, CGST+SGST if intrastate)
    const totalTax =
      updatedFormData.igst > 0 ? igstAmount : cgstAmount + sgstAmount;

    const netTotal = subtotal + totalTax - (updatedFormData.discount || 0);

    return {
      ...updatedFormData,
      subtotal: parseFloat(subtotal.toFixed(2)),
      netTotal: parseFloat(netTotal.toFixed(2)),
    };
  };

  const saveToLocalStorage = (data) => {
    try {
      localStorage.setItem("billingFormData", JSON.stringify(data));
      const metadata = {
        lastSaved: new Date().toISOString(),
        status: "saved",
        invoiceNumber: data.invoice_no,
      };
      localStorage.setItem("billingMetadata", JSON.stringify(metadata));
      console.log("Form data saved to localStorage:", data);
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      return false;
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const localStorageSaved = saveToLocalStorage(formData);

      if (localStorageSaved) {
        localStorage.setItem("lastInvoiceNumber", invoiceNumber);
        alert("Invoice saved successfully ");
        console.log("Invoice saved successfully:", formData);
        setStep(2);
      } else {
        alert("Failed to save data to local storage. Please try again.");
      }
    } catch (err) {
      console.error("Error saving invoice:", err);
      alert("Failed to save invoice. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Function to handle save in second form (Invoice Tracking)
  const handleSaveInvoice = async () => {
    try {
      setLoading(true);

      // Prepare the data for API submission
      const submissionData = {
        ...formData,
        // Add any additional fields needed by the API
      };

      // Make POST request to the API endpoint
      const response = await axios.post(
        "http://127.0.0.1:8000/client/invoice/create/",
        submissionData
      );

      if (response.status === 200 || response.status === 201) {
        setApiSuccess(true);
        alert("Invoice saved successfully!");
        clearLocalStorage();
      } else {
        throw new Error(`API returned status ${response.status}`);
      }
    } catch (error) {
      console.error("Error saving invoice:", error);
      alert("Failed to save invoice. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Function to clear localStorage data
  const clearLocalStorage = () => {
    try {
      localStorage.removeItem("billingFormData");
      localStorage.removeItem("billingMetadata");

      const newInvoiceNumber = generateInvoiceNumber();
      const initialFormData = {
        invoice_no: newInvoiceNumber,
        invoice_date: formatDate(new Date()),
        due_date: "",
        invoice_type: "Regular",
        sales_ledger: "Sale of Service",
        client_id: "",
        client_name: "",
        client_contact: "",
        client_address: "",
        client_state: "",
        client_email: "",
        case_id: "",
        client_gstin: "",
        lawyer_name: "",
        firm_name: "",
        firm_gstin: "",
        lawyer_contact: "",
        lawyer_address: "",
        lawyer_state: "",
        place_of_supply: "",
        billing_type: "Per Hearing Date",
        hourly_rate: 0,
        fixed_fee: 0,
        contingency_fee: 0,
        settlement_amount: 0,
        subtotal: 0,
        cgst: 9,
        sgst: 9,
        igst: 0,
        discount: 0,
        netTotal: 0,
      };

      setFormData(initialFormData);
      setInvoiceNumber(newInvoiceNumber);
      setApiSuccess(false);
    } catch (error) {
      console.error("Error clearing localStorage:", error);
      alert("Failed to clear form data.");
    }
  };

  const sections = [
    {
      title: "Invoice Details",
      fields: [
        {
          label: "Invoice Number",
          name: "invoice_no",
          type: "text",
          readOnly: true,
        },
        {
          label: "Invoice Date",
          name: "invoice_date",
          type: "date",
        },
        {
          label: "Due Date",
          name: "due_date",
          type: "date",
        },
        {
          label: "Invoice Type",
          name: "invoice_type",
          type: "select",
          options: ["Regular", "Proforma", "Interstate", "Intrastate"],
        },
        { label: "Sales Ledger", name: "sales_ledger", type: "text" },
      ],
    },
    {
      title: "Client Details",
      fields: [
        { label: "Client ID", name: "client_id", type: "text" },
        { label: "Client Name", name: "client_name", type: "text" },
        { label: "Contact", name: "client_contact", type: "text" },
        { label: "Address", name: "client_address", type: "text" },
        { label: "State", name: "client_state", type: "text" },
        { label: "Client Email", name: "client_email", type: "email" },
        { label: "Case ID", name: "case_id", type: "text" },
        { label: "GSTIN", name: "client_gstin", type: "text" },
      ],
    },
    {
      title: "Lawyer Details",
      fields: [
        { label: "Lawyer Name", name: "lawyer_name", type: "text" },
        { label: "Firm Name", name: "firm_name", type: "text" },
        { label: "Firm GSTIN", name: "firm_gstin", type: "text" },
        { label: "Contact", name: "lawyer_contact", type: "text" },
        { label: "Address", name: "lawyer_address", type: "text" },
        { label: "State", name: "lawyer_state", type: "text" },
        { label: "Place of Supply", name: "place_of_supply", type: "text" },
      ],
    },
    {
      title: "Billing Type",
      fields: [
        {
          label: "Billing Type",
          name: "billing_type",
          type: "select",
          options: ["Per Hearing Date", "Fixed Fee", "Contingency Fee"],
        },
        {
          label: "Hearing Date",
          name: "hourly_rate",
          type: "number",
          hidden: formData.billing_type !== "Per Hearing Date",
        },
        {
          label: "Fixed Fee",
          name: "fixed_fee",
          type: "number",
          hidden: formData.billing_type !== "Fixed Fee",
        },
        {
          label: "Contingency Fee (%)",
          name: "contingency_fee",
          type: "number",
          hidden: formData.billing_type !== "Contingency Fee",
        },
        {
          label: "Settlement Amount",
          name: "settlement_amount",
          type: "number",
          hidden: formData.billing_type !== "Contingency Fee",
        },
        { label: "Subtotal", name: "subtotal", type: "number", readOnly: true },
      ],
    },
  ];

  const getFormTitle = () => {
    return activeTab;
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case "Invoice Generation":
        return (
          <div>
            <div className="flex items-center mb-6 gap-2 max-w-md w-full">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
                <input
                  id="searchText"
                  type="text"
                  placeholder="Search by Client ID, Name, Case Number, or Date"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
                <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500" />

                {showClientDropdown && (
                  <div className="absolute z-10 left-0 right-0 mt-1 bg-white border rounded-md shadow-lg max-h-60 overflow-y-auto">
                    {filteredClients.map((client) => {
                      const data = client.data || client;
                      return (
                        <div
                          key={data.case_id || data.id}
                          className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => handleSelectClient(data.case_id)}
                        >
                          <div className="font-medium">{data.client_name}</div>
                          <div className="text-sm text-gray-600">
                            Client ID: {data.client_id} | Case ID:{" "}
                            {data.case_id || "N/A"}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {loading && <div className="mb-4 text-blue-500">Loading...</div>}
            {error && <div className="mb-4 text-red-500">{error}</div>}

            {sections.map((section) => (
              <div key={section.title} className="mb-8">
                <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
                  {section.title}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {section.fields.map((field) => {
                    if (field.hidden) return null;
                    return field.type === "select" ? (
                      <Dropdown
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleInputChange}
                        options={field.options || []}
                      />
                    ) : (
                      <InputField
                        key={field.name}
                        label={field.label}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleInputChange}
                        type={field.type}
                        readOnly={field.readOnly}
                      />
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="mb-8">
              <h2 className="text-lg font-semibold text-center border-b border-gray-300 pb-2 mb-4">
                GST Calculation
              </h2>
              <DataTable
                columns={gstColumns}
                data={gstData}
                NoDataPlaceholder="No GST data available"
              />
            </div>
          </div>
        );
      case "Invoice Tracking":
        return <InvoiceDetails />;
      case "Payment Reminders":
        return <InvoiceTable data={[invoiceData]} />;
      case "Ledger Management":
        return <LedgerTable />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="text-gray-700 p-4">
        <div className="container mx-auto flex items-center text-gray-700 mb-5">
          <button
            onClick={() => navigate(-1)}
            className="text-xl mr-2 font-medium hover:underline"
          >
            Billing & Invoice Management
          </button>
          <span className="text-xl mx-2">❯</span>
          <span className="text-xl font-medium">{getFormTitle()}</span>
        </div>
      </div>

      <div className="flex justify-between gap-2 overflow-x-auto mb-6 px-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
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

      <div className="container p-4">
        <div className="bg-white p-4">{renderActiveForm()}</div>
      </div>

      <div className="flex justify-center space-x-4 mb-8">
        {activeTab === "Invoice Generation" && (
          <>
            <button
              className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
              onClick={() => setStep(2)}
            >
              Next
            </button>
          </>
        )}
        {activeTab === "Invoice Tracking" && (
          <>
            <button
              className="px-6 py-2 bg-white text-[#214162] border border-[#214162] rounded hover:bg-[#214162] hover:text-white transition-colors duration-300"
              onClick={handleSaveInvoice}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button
              className="px-6 py-2 bg-white text-red-600 border border-red-600 rounded hover:bg-red-600 hover:text-white transition-colors duration-300"
              onClick={clearLocalStorage}
            >
              Clear Form
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BillingAndInvoice;