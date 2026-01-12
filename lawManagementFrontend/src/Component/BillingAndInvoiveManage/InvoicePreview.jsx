
// import React, { useState, useEffect } from "react";

// const InvoiceDetails = ({ invoiceData: initialInvoiceData }) => {
//   const [invoiceData, setInvoiceData] = useState(
//     initialInvoiceData || {
//       // Invoice details
//       invoiceId: "",
//       date: "",
//       dueDate: "",
//       invoiceType: "",
//       sales_ledger: "",

//       // Client details
//       clientName: "",
//       caseId: "",
//       contact: "",
//       clientEmail: "",
//       address: "",
//       clientState: "",
//       client_gstin: "",

//       // Lawyer details
//       firmName: "",
//       lawyerName: "",
//       firm_gstin: "",
//       lawyerContact: "",
//       lawyer_address: "",
//       lawyer_state: "",
//       placeOfSupply: "",

//       // Items and totals
//       items: [],
//       subtotal: 0,
//       cgst: 9,
//       sgst: 9,
//       discount: 0,
//       netTotal: 0,
//     }
//   );

//   const [newItem, setNewItem] = useState({
//     srNo: invoiceData.items?.length + 1 || 1,
//     description: "",
//     hsnCode: "",
//     billingType: "Fixed Fee",
//     service: 1,
//     rate: 0,
//     amount: 0,
//   });

//   const billingTypeOptions = ["Fixed Fee", "Hourly", "Contingency Fee"];

//   // Calculate totals whenever items or discount changes
//   useEffect(() => {
//     calculateTotals();
//   }, [invoiceData.items, invoiceData.discount]);

//   // Calculate totals based on items and discount
//   const calculateTotals = () => {
//     if (!invoiceData.items || invoiceData.items.length === 0) return;

//     const subtotal = invoiceData.items.reduce(
//       (sum, item) => sum + parseFloat(item.amount),
//       0
//     );
//     const cgstAmount = subtotal * (invoiceData.cgst / 100);
//     const sgstAmount = subtotal * (invoiceData.sgst / 100);
//     const discount = parseFloat(invoiceData.discount) || 0;
//     const netTotal = subtotal + cgstAmount + sgstAmount - discount;

//     setInvoiceData((prev) => ({
//       ...prev,
//       subtotal: subtotal,
//       netTotal: netTotal,
//     }));
//   };

//   // Handle discount change
//   const handleDiscountChange = (e) => {
//     const discountValue = parseFloat(e.target.value) || 0;

//     setInvoiceData((prev) => ({
//       ...prev,
//       discount: discountValue,
//     }));
//   };

//   // Handle changes in the new item form
//   const handleNewItemChange = (e) => {
//     const { name, value } = e.target;
//     let updatedItem = { ...newItem, [name]: value };

//     // If service or rate changes, recalculate amount
//     if (name === "service" || name === "rate") {
//       const service =
//         name === "service" ? parseFloat(value) : parseFloat(newItem.service);
//       const rate =
//         name === "rate" ? parseFloat(value) : parseFloat(newItem.rate);
//       updatedItem.amount = (service * rate).toFixed(2);
//     }

//     setNewItem(updatedItem);
//   };

//   // Add a new service item
//   const handleAddItem = () => {
//     if (!newItem.description || !newItem.hsnCode || !newItem.rate) {
//       alert("Please fill all required fields");
//       return;
//     }

//     const itemToAdd = {
//       ...newItem,
//       amount: parseFloat(newItem.amount),
//       rate: parseFloat(newItem.rate),
//       service: parseFloat(newItem.service),
//     };

//     const updatedItems = [...(invoiceData.items || []), itemToAdd];

//     // Update invoice data with new items
//     setInvoiceData({
//       ...invoiceData,
//       items: updatedItems,
//     });

//     // Reset form for next entry with incremented Sr.No
//     setNewItem({
//       srNo: updatedItems.length + 1,
//       description: "",
//       hsnCode: "",
//       billingType: "Fixed Fee",
//       service: 1,
//       rate: 0,
//       amount: 0,
//     });
//   };

//   // Calculate derived values for display
//   const subtotal = invoiceData.subtotal || 0;
//   const cgstAmount = subtotal * (invoiceData.cgst / 100);
//   const sgstAmount = subtotal * (invoiceData.sgst / 100);
//   const discount = parseFloat(invoiceData.discount) || 0;
//   const netTotal = subtotal + cgstAmount + sgstAmount - discount;

//   return (
//     <div className="border p-8">
//       <div className="flex justify-center text-4xl font-bold mb-6">
//         {invoiceData.firmName}
//       </div>
//       <div className="mb-8 max-w-4xl mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//           {/* Client Information Panel */}
//           <div className="border border-black rounded-none flex flex-col">
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <h3 className="font-bold text-base leading-5 text-black">
//                 Invoice To
//               </h3>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.caseId}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Client ID</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.caseId}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Client Name</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.clientName}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Client Contact</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.contact}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Client Mail ID</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.clientEmail}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Address</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.address}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">State</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.clientState}
//               </p>
//             </div>
//             <div className="px-4 py-3 flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">GSTIN</span>
//               </p>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.client_gstin}
//               </p>
//             </div>
//           </div>

//           {/* Invoice Information Panel */}
//           <div className="border border-black rounded-none flex flex-col">
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <h3 className="font-bold text-base leading-5 text-black">
//                 Invoice ID
//               </h3>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.invoiceId}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Invoice Date:</span>{" "}
//                 {invoiceData.date}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Due Date:</span>{" "}
//                 {invoiceData.dueDate}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Invoice Type:</span>{" "}
//                 {invoiceData.invoiceType}
//               </p>
//             </div>
//             <div className="px-4 py-3 flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Sales Ledger:</span>{" "}
//                 {invoiceData.sales_ledger}
//               </p>
//             </div>
//           </div>

//           {/* Lawyer Information Panel */}
//           <div className="border border-black rounded-none flex flex-col">
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <h3 className="font-bold text-base leading-5 text-black">
//                 Invoice From
//               </h3>
//               <p className="text-base leading-5 text-black mt-1">
//                 {invoiceData.invoiceId}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Firm Name:</span>{" "}
//                 {invoiceData.firmName}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Lawyer Name:</span>{" "}
//                 {invoiceData.lawyerName}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">GSTIN:</span>{" "}
//                 {invoiceData.firm_gstin}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Contact:</span>{" "}
//                 {invoiceData.lawyerContact}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Address:</span>{" "}
//                 {invoiceData.lawyer_address}
//               </p>
//             </div>
//             <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">State:</span>{" "}
//                 {invoiceData.lawyer_state}
//               </p>
//             </div>
//             <div className="px-4 py-3 flex flex-col items-center text-center">
//               <p className="text-base leading-5 text-black">
//                 <span className="font-bold">Place Of Supply:</span>{" "}
//                 {invoiceData.placeOfSupply}
//               </p>
//             </div>
//           </div>
//         </div>

//         {/* Add Service Form */}
//         <div className="mt-6 mb-4 p-4 border border-gray-300 bg-gray-50 rounded">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-lg font-semibold">Add Service</h3>
//           </div>
//           <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Sr. No.
//               </label>
//               <input
//                 type="number"
//                 name="srNo"
//                 value={newItem.srNo}
//                 readOnly
//                 className="w-full px-3 py-2 border border-gray-300 rounded text-center"
//               />
//             </div>
//             <div className="md:col-span-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Description
//               </label>
//               <input
//                 type="text"
//                 name="description"
//                 value={newItem.description}
//                 onChange={handleNewItemChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded"
//                 placeholder="Service description"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 HSN Code
//               </label>
//               <input
//                 type="text"
//                 name="hsnCode"
//                 value={newItem.hsnCode}
//                 onChange={handleNewItemChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded"
//                 placeholder="HSN Code"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Billing Type
//               </label>
//               <select
//                 name="billingType"
//                 value={newItem.billingType}
//                 onChange={handleNewItemChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded"
//               >
//                 {billingTypeOptions.map((option) => (
//                   <option key={option} value={option}>
//                     {option}
//                   </option>
//                 ))}
//               </select>
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Service Qty
//               </label>
//               <input
//                 type="number"
//                 name="service"
//                 value={newItem.service}
//                 onChange={handleNewItemChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded"
//                 min="1"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Rate (₹)
//               </label>
//               <input
//                 type="number"
//                 name="rate"
//                 value={newItem.rate}
//                 onChange={handleNewItemChange}
//                 className="w-full px-3 py-2 border border-gray-300 rounded"
//                 min="0"
//               />
//             </div>
//           </div>
//           <div className="flex justify-between items-center mt-4">
//             <div>
//               <span className="text-gray-700 font-medium">
//                 Amount: ₹{newItem.amount}
//               </span>
//             </div>
//             <button
//               onClick={handleAddItem}
//               className="px-4 py-2 bg-[#2B4B65] text-white rounded hover:bg-[#1a3b55]"
//             >
//               Add Service
//             </button>
//           </div>
//         </div>

//         {/* Services Table */}
//         <div className="mt-6 overflow-x-auto">
//           <table className="w-full border-collapse border border-gray-400">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border border-gray-400 p-2 text-center">
//                   Sr. No.
//                 </th>
//                 <th className="border border-gray-400 p-2 text-center">
//                   Description of Service
//                 </th>
//                 <th className="border border-gray-400 p-2 text-center">
//                   HSN Code
//                 </th>
//                 <th className="border border-gray-400 p-2 text-center">
//                   Billing Type
//                 </th>
//                 <th className="border border-gray-400 p-2 text-center">
//                   Service
//                 </th>
//                 <th className="border border-gray-400 p-2 text-center">Rate</th>
//                 <th className="border border-gray-400 p-2 text-center">
//                   Amount
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {invoiceData.items && invoiceData.items.length > 0 ? (
//                 invoiceData.items.map((item, index) => (
//                   <tr key={index}>
//                     <td className="border border-gray-400 p-2 text-center">
//                       {item.srNo}.
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       {item.description}
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       {item.hsnCode}
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       {item.billingType}
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       {item.service}
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       ₹{item.rate}
//                     </td>
//                     <td className="border border-gray-400 p-2 text-center">
//                       ₹{item.amount}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td
//                     colSpan="7"
//                     className="border border-gray-400 p-2 text-center"
//                   >
//                     No items added
//                   </td>
//                 </tr>
//               )}

//               <tr className="font-semibold">
//                 <td
//                   className="border border-gray-400 p-2"
//                   colSpan="6"
//                   style={{ textAlign: "right" }}
//                 >
//                   Sub Total
//                 </td>
//                 <td className="border border-gray-400 p-2 text-center">
//                   ₹{subtotal.toFixed(2)}
//                 </td>
//               </tr>
//               <tr className="font-semibold">
//                 <td
//                   className="border border-gray-400 p-2"
//                   colSpan="6"
//                   style={{ textAlign: "right" }}
//                 >
//                   CGST @{invoiceData.cgst}%
//                 </td>
//                 <td className="border border-gray-400 p-2 text-center">
//                   {subtotal}*{invoiceData.cgst / 100}=₹
//                   {cgstAmount.toFixed(2)}
//                 </td>
//               </tr>
//               <tr className="font-semibold">
//                 <td
//                   className="border border-gray-400 p-2"
//                   colSpan="6"
//                   style={{ textAlign: "right" }}
//                 >
//                   SGST @{invoiceData.sgst}%
//                 </td>
//                 <td className="border border-gray-400 p-2 text-center">
//                   {subtotal}*{invoiceData.sgst / 100}=₹
//                   {sgstAmount.toFixed(2)}
//                 </td>
//               </tr>
//               <tr className="font-semibold">
//                 <td
//                   className="border border-gray-400 p-2"
//                   colSpan="5"
//                   style={{ textAlign: "right" }}
//                 >
//                   Discount
//                 </td>
//                 <td className="border border-gray-400 p-2">
//                   <input
//                     type="number"
//                     value={invoiceData.discount}
//                     onChange={handleDiscountChange}
//                     className="w-full px-2 py-1 border border-gray-300 rounded text-center"
//                     min="0"
//                     placeholder="0.00"
//                   />
//                 </td>
//                 <td className="border border-gray-400 p-2 text-center">
//                   ₹{discount.toFixed(2)}
//                 </td>
//               </tr>
//               <tr className="font-bold border-t-2 border-gray-600">
//                 <td
//                   className="border border-gray-400 p-2"
//                   colSpan="6"
//                   style={{ textAlign: "right" }}
//                 >
//                   Net Total
//                 </td>
//                 <td className="border border-gray-400 p-2 text-center">
//                   ₹{netTotal.toFixed(2)}
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>

//         {/* Terms and Conditions */}
//         <div className="w-full mt-6 max-w-4xl mx-auto bg-white border border-black overflow-hidden p-4 sm:p-6">
//           <h2 className="text-xl font-bold text-gray-800">
//             Terms and Conditions:
//           </h2>
//           <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
//             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at
//             nisi in odio. Proin id vestibulum risus, nec fermentum elit.
//           </p>
//         </div>

//         {/* Bank Account Details */}
//         <div className="w-1/2 mt-6 bg-white border border-black overflow-hidden p-4 sm:p-6">
//           <h2 className="text-xl font-bold text-gray-800">
//             Bank Account Details:
//           </h2>
//           <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
//             ------------------------------- -----------------------------
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default InvoiceDetails;


import React, { useState, useEffect } from "react";

const InvoiceDetails = ({ data }) => {
  const [invoiceData, setInvoiceData] = useState({
    // Invoice details
    invoiceId: "",
    date: "",
    dueDate: "",
    invoiceType: "",
    sales_ledger: "",

    // Client details
    clientName: "",
    caseId: "",
    contact: "",
    clientEmail: "",
    address: "",
    clientState: "",
    client_gstin: "",

    // Lawyer details
    firmName: "",
    lawyerName: "",
    firm_gstin: "",
    lawyerContact: "",
    lawyer_address: "",
    lawyer_state: "",
    placeOfSupply: "",

    // Items and totals
    items: [],
    subtotal: 0,
    cgst: 9,
    sgst: 9,
    igst: 0,
    discount: 0,
    netTotal: 0,
  });

  const [newItem, setNewItem] = useState({
    srNo: 1,
    description: "",
    hsnCode: "",
    billingType: "Fixed Fee",
    service: 1,
    rate: 0,
    amount: 0,
  });

  const billingTypeOptions = ["Fixed Fee", "Hourly", "Contingency Fee"];

  // Load data from localStorage on component mount
  useEffect(() => {
    loadInvoiceFromLocalStorage();
  }, [data]);

  // Load invoice data from localStorage with new structure
  const loadInvoiceFromLocalStorage = () => {
    try {
      const storedBillingData = localStorage.getItem("billingFormData");
      if (storedBillingData) {
        const billingData = JSON.parse(storedBillingData);

        // Map localStorage data to component state structure
        const mappedData = {
          // Invoice details
          invoiceId: billingData.invoice_no || "",
          date: billingData.invoice_date || "",
          dueDate: billingData.due_date || "",
          invoiceType: billingData.invoice_type || "",
          sales_ledger: billingData.sales_ledger || "",

          // Client details
          clientName: billingData.client_name || "",
          caseId: billingData.case_id || "",
          contact: billingData.client_contact || "",
          clientEmail: billingData.client_email || "",
          address: billingData.client_address || "",
          clientState: billingData.client_state || "",
          client_gstin: billingData.client_gstin || "",

          // Lawyer details
          firmName: billingData.firm_name || "",
          lawyerName: billingData.lawyer_name || "",
          firm_gstin: billingData.firm_gstin || "",
          lawyerContact: billingData.lawyer_contact || "",
          lawyer_address: billingData.lawyer_address || "",
          lawyer_state: billingData.lawyer_state || "",
          placeOfSupply: billingData.place_of_supply || "",

          // Financial details
          subtotal: parseFloat(billingData.subtotal) || 0,
          cgst: billingData.cgst || 9,
          sgst: billingData.sgst || 9,
          igst: billingData.igst || 0,
          discount: billingData.discount || 0,
          netTotal: billingData.netTotal || 0,

          // Items - create from billing data
          items: createItemsFromBillingData(billingData),
        };

        setInvoiceData(mappedData);

        // Update newItem serial number based on existing items
        setNewItem((prev) => ({
          ...prev,
          srNo: mappedData.items.length + 1,
        }));
      }
    } catch (error) {
      console.error("Error loading invoice from localStorage:", error);
    }
  };

  // Create items array from billing data
  const createItemsFromBillingData = (billingData) => {
    const items = [];

    // Create item based on billing type and rates
    if (billingData.billing_type) {
      let rate = 0;
      let amount = 0;

      switch (billingData.billing_type) {
        case "Fixed Fee":
          rate = parseFloat(billingData.fixed_fee) || 0;
          amount = rate;
          break;
        case "Hourly":
          rate = parseFloat(billingData.hourly_rate) || 0;
          amount = rate; // You might want to multiply by hours worked
          break;
        case "Contingency Fee":
          rate = parseFloat(billingData.contingency_fee) || 0;
          amount = rate;
          break;
        default:
          rate = parseFloat(billingData.subtotal) || 0;
          amount = rate;
      }

      if (rate > 0) {
        items.push({
          srNo: 1,
          description: `Legal Services - ${billingData.billing_type}`,
          hsnCode: "998313", // Default HSN code for legal services
          billingType: billingData.billing_type,
          service: 1,
          rate: rate,
          amount: amount,
        });
      }
    }

    return items;
  };

  // Calculate totals whenever items or discount changes
  useEffect(() => {
    calculateTotals();
  }, [invoiceData.items, invoiceData.discount]);

  // Calculate totals based on items and discount
  const calculateTotals = () => {
    if (!invoiceData.items || invoiceData.items.length === 0) return;

    const subtotal = invoiceData.items.reduce(
      (sum, item) => sum + parseFloat(item.amount),
      0
    );

    // Check if it's interstate (IGST) or intrastate (CGST + SGST)
    let cgstAmount = 0;
    let sgstAmount = 0;
    let igstAmount = 0;

    if (invoiceData.invoiceType === "Interstate") {
      igstAmount = subtotal * (invoiceData.igst / 100);
    } else {
      cgstAmount = subtotal * (invoiceData.cgst / 100);
      sgstAmount = subtotal * (invoiceData.sgst / 100);
    }

    const discount = parseFloat(invoiceData.discount) || 0;
    const netTotal = subtotal + cgstAmount + sgstAmount + igstAmount - discount;

    setInvoiceData((prev) => ({
      ...prev,
      subtotal: subtotal,
      netTotal: netTotal,
    }));
  };

  // Handle discount change
  const handleDiscountChange = (e) => {
    const discountValue = parseFloat(e.target.value) || 0;

    setInvoiceData((prev) => ({
      ...prev,
      discount: discountValue,
    }));
  };

  // Handle changes in the new item form
  const handleNewItemChange = (e) => {
    const { name, value } = e.target;
    let updatedItem = { ...newItem, [name]: value };

    // If service or rate changes, recalculate amount
    if (name === "service" || name === "rate") {
      const service =
        name === "service" ? parseFloat(value) : parseFloat(newItem.service);
      const rate =
        name === "rate" ? parseFloat(value) : parseFloat(newItem.rate);
      updatedItem.amount = (service * rate).toFixed(2);
    }

    setNewItem(updatedItem);
  };

  // Add a new service item
  const handleAddItem = () => {
    if (!newItem.description || !newItem.hsnCode || !newItem.rate) {
      alert("Please fill all required fields");
      return;
    }

    const itemToAdd = {
      ...newItem,
      amount: parseFloat(newItem.amount),
      rate: parseFloat(newItem.rate),
      service: parseFloat(newItem.service),
    };

    const updatedItems = [...(invoiceData.items || []), itemToAdd];

    // Update invoice data with new items
    setInvoiceData({
      ...invoiceData,
      items: updatedItems,
    });

    // Reset form for next entry with incremented Sr.No
    setNewItem({
      srNo: updatedItems.length + 1,
      description: "",
      hsnCode: "",
      billingType: "Fixed Fee",
      service: 1,
      rate: 0,
      amount: 0,
    });
  };

  // Calculate derived values for display
  const subtotal = invoiceData.subtotal || 0;
  const cgstAmount = subtotal * (invoiceData.cgst / 100);
  const sgstAmount = subtotal * (invoiceData.sgst / 100);
  const igstAmount = subtotal * (invoiceData.igst / 100);
  const discount = parseFloat(invoiceData.discount) || 0;
  const netTotal = subtotal + cgstAmount + sgstAmount + igstAmount - discount;

  return (
    <div className="border p-8">
      <div className="flex justify-center text-4xl font-bold mb-6">
        {invoiceData.firmName}
      </div>
      <div className="mb-8 max-w-4xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {/* Client Information Panel */}
          <div className="border border-black rounded-none flex flex-col">
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <h3 className="font-bold text-base leading-5 text-black">
                Invoice To
              </h3>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.caseId}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Client ID</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.caseId}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Client Name</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.clientName}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Client Contact</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.contact}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Client Mail ID</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.clientEmail}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Address</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.address}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">State</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.clientState}
              </p>
            </div>
            <div className="px-4 py-3 flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">GSTIN</span>
              </p>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.client_gstin}
              </p>
            </div>
          </div>

          {/* Invoice Information Panel */}
          <div className="border border-black rounded-none flex flex-col">
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <h3 className="font-bold text-base leading-5 text-black">
                Invoice ID
              </h3>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.invoiceId}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Invoice Date:</span>{" "}
                {invoiceData.date}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Due Date:</span>{" "}
                {invoiceData.dueDate}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Invoice Type:</span>{" "}
                {invoiceData.invoiceType}
              </p>
            </div>
            <div className="px-4 py-3 flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Sales Ledger:</span>{" "}
                {invoiceData.sales_ledger}
              </p>
            </div>
          </div>

          {/* Lawyer Information Panel */}
          <div className="border border-black rounded-none flex flex-col">
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <h3 className="font-bold text-base leading-5 text-black">
                Invoice From
              </h3>
              <p className="text-base leading-5 text-black mt-1">
                {invoiceData.invoiceId}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Firm Name:</span>{" "}
                {invoiceData.firmName}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Lawyer Name:</span>{" "}
                {invoiceData.lawyerName}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">GSTIN:</span>{" "}
                {invoiceData.firm_gstin}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Contact:</span>{" "}
                {invoiceData.lawyerContact}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Address:</span>{" "}
                {invoiceData.lawyer_address}
              </p>
            </div>
            <div className="px-4 py-3 border-b border-black flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">State:</span>{" "}
                {invoiceData.lawyer_state}
              </p>
            </div>
            <div className="px-4 py-3 flex flex-col items-center text-center">
              <p className="text-base leading-5 text-black">
                <span className="font-bold">Place Of Supply:</span>{" "}
                {invoiceData.placeOfSupply}
              </p>
            </div>
          </div>
        </div>

        {/* Add Service Form */}
        <div className="mt-6 mb-4 p-4 border border-gray-300 bg-gray-50 rounded">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Add Service</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sr. No.
              </label>
              <input
                type="number"
                name="srNo"
                value={newItem.srNo}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded text-center"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <input
                type="text"
                name="description"
                value={newItem.description}
                onChange={handleNewItemChange}
                className="w-full px-3 py-2 border border-gray-300 rounded"
                placeholder="Service description"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                HSN Code
              </label>
              <input
                type="text"
                name="hsnCode"
                value={newItem.hsnCode}
                onChange={handleNewItemChange}
                className="w-full px-3 py-2 border border-gray-300 rounded"
                placeholder="HSN Code"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Billing Type
              </label>
              <select
                name="billingType"
                value={newItem.billingType}
                onChange={handleNewItemChange}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                {billingTypeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service Qty
              </label>
              <input
                type="number"
                name="service"
                value={newItem.service}
                onChange={handleNewItemChange}
                className="w-full px-3 py-2 border border-gray-300 rounded"
                min="1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rate (₹)
              </label>
              <input
                type="number"
                name="rate"
                value={newItem.rate}
                onChange={handleNewItemChange}
                className="w-full px-3 py-2 border border-gray-300 rounded"
                min="0"
              />
            </div>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div>
              <span className="text-gray-700 font-medium">
                Amount: ₹{newItem.amount}
              </span>
            </div>
            <button
              onClick={handleAddItem}
              className="px-4 py-2 bg-[#2B4B65] text-white rounded hover:bg-[#1a3b55]"
            >
              Add Service
            </button>
          </div>
        </div>

        {/* Services Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse border border-gray-400">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-400 p-2 text-center">
                  Sr. No.
                </th>
                <th className="border border-gray-400 p-2 text-center">
                  Description of Service
                </th>
                <th className="border border-gray-400 p-2 text-center">
                  HSN Code
                </th>
                <th className="border border-gray-400 p-2 text-center">
                  Billing Type
                </th>
                <th className="border border-gray-400 p-2 text-center">
                  Service
                </th>
                <th className="border border-gray-400 p-2 text-center">Rate</th>
                <th className="border border-gray-400 p-2 text-center">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.items && invoiceData.items.length > 0 ? (
                invoiceData.items.map((item, index) => (
                  <tr key={index}>
                    <td className="border border-gray-400 p-2 text-center">
                      {item.srNo}.
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {item.description}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {item.hsnCode}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {item.billingType}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {item.service}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      ₹{item.rate}
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      ₹{item.amount}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="border border-gray-400 p-2 text-center"
                  >
                    No items added
                  </td>
                </tr>
              )}

              <tr className="font-semibold">
                <td
                  className="border border-gray-400 p-2"
                  colSpan="6"
                  style={{ textAlign: "right" }}
                >
                  Sub Total
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  ₹{subtotal.toFixed(2)}
                </td>
              </tr>

              {/* Show CGST and SGST for Intrastate or IGST for Interstate */}
              {invoiceData.invoiceType === "Interstate" ? (
                <tr className="font-semibold">
                  <td
                    className="border border-gray-400 p-2"
                    colSpan="6"
                    style={{ textAlign: "right" }}
                  >
                    IGST @{invoiceData.igst}%
                  </td>
                  <td className="border border-gray-400 p-2 text-center">
                    {subtotal}*{invoiceData.igst / 100}=₹
                    {igstAmount.toFixed(2)}
                  </td>
                </tr>
              ) : (
                <>
                  <tr className="font-semibold">
                    <td
                      className="border border-gray-400 p-2"
                      colSpan="6"
                      style={{ textAlign: "right" }}
                    >
                      CGST @{invoiceData.cgst}%
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {subtotal}*{invoiceData.cgst / 100}=₹
                      {cgstAmount.toFixed(2)}
                    </td>
                  </tr>
                  <tr className="font-semibold">
                    <td
                      className="border border-gray-400 p-2"
                      colSpan="6"
                      style={{ textAlign: "right" }}
                    >
                      SGST @{invoiceData.sgst}%
                    </td>
                    <td className="border border-gray-400 p-2 text-center">
                      {subtotal}*{invoiceData.sgst / 100}=₹
                      {sgstAmount.toFixed(2)}
                    </td>
                  </tr>
                </>
              )}

              <tr className="font-semibold">
                <td
                  className="border border-gray-400 p-2"
                  colSpan="5"
                  style={{ textAlign: "right" }}
                >
                  Discount
                </td>
                <td className="border border-gray-400 p-2">
                  <input
                    type="number"
                    value={invoiceData.discount}
                    onChange={handleDiscountChange}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-center"
                    min="0"
                    placeholder="0.00"
                  />
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  ₹{discount.toFixed(2)}
                </td>
              </tr>
              <tr className="font-bold border-t-2 border-gray-600">
                <td
                  className="border border-gray-400 p-2"
                  colSpan="6"
                  style={{ textAlign: "right" }}
                >
                  Net Total
                </td>
                <td className="border border-gray-400 p-2 text-center">
                  ₹{netTotal.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Terms and Conditions */}
        <div className="w-full mt-6 max-w-4xl mx-auto bg-white border border-black overflow-hidden p-4 sm:p-6">
          <h2 className="text-xl font-bold text-gray-800">
            Terms and Conditions:
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam at
            nisi in odio. Proin id vestibulum risus, nec fermentum elit.
          </p>
        </div>

        {/* Bank Account Details */}
        <div className="w-1/2 mt-6 bg-white border border-black overflow-hidden p-4 sm:p-6">
          <h2 className="text-xl font-bold text-gray-800">
            Bank Account Details:
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
            ------------------------------- -----------------------------
          </p>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetails;