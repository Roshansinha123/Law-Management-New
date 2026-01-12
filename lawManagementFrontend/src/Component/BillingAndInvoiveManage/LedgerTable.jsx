/* eslint-disable react-hooks/rules-of-hooks */
// import { useState } from "react";

// export default function LedgerTable() {
//   // Sample data from the provided ledger
//   const [transactions, setTransactions] = useState([
//     {
//       srNo: "01",
//       date: "1/4/2024",
//       particular: "Opening Balance",
//       type: "",
//       clientName: "Raj Sharma",
//       number: "27ABCDE1234F1Z5",
//       amountDr: "5000",
//       amountCr: "",
//     },
//     {
//       srNo: "02",
//       date: "2/4/2024",
//       particular: "Receipt",
//       type: "Receipt",
//       clientName: "Priya Gupta",
//       number: "27XYZ5678F1Z6",
//       amountDr: "",
//       amountCr: "",
//     },
//     {
//       srNo: "03",
//       date: "5/4/2024",
//       particular: "Sales Of Service",
//       type: "Tax Invoice",
//       clientName: "R Sharma",
//       number: "1014",
//       amountDr: "8850",
//       amountCr: "",
//     },
//     {
//       srNo: "04",
//       date: "15/4/2024",
//       particular: "Receipt",
//       type: "Receipt",
//       clientName: "Priya Gupta",
//       number: "520",
//       amountDr: "",
//       amountCr: "",
//     },
//     {
//       srNo: "05",
//       date: "25/4/2024",
//       particular: "Receipt",
//       type: "Receipt",
//       clientName: "S. Agrawal",
//       number: "524",
//       amountDr: "",
//       amountCr: "",
//     },
//     {
//       srNo: "06",
//       date: "28/4/2024",
//       particular: "Sales Of Return",
//       type: "Credit Note",
//       clientName: "Jay Kapoor",
//       number: "250",
//       amountDr: "",
//       amountCr: "",
//     },
//   ]);

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Ledger</h1>

//       <div className="overflow-x-auto">
//         <table className="w-full border-collapse border border-gray-300">
//           <thead>
//             <tr className="bg-white">
//               <th className="border border-gray-300 p-2 text-left">Sr. No.</th>
//               <th className="border border-gray-300 p-2 text-left">Date</th>
//               <th className="border border-gray-300 p-2 text-left">
//                 Particular
//               </th>
//               <th className="border border-gray-300 p-2 text-left">Type</th>
//               <th className="border border-gray-300 p-2 text-left">
//                 Client Name
//               </th>
//               <th className="border border-gray-300 p-2 text-left">Number</th>
//               <th className="border border-gray-300 p-2 text-left">
//                 Amount Dr.
//               </th>
//               <th className="border border-gray-300 p-2 text-left">
//                 Amount Cr.
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {transactions.map((transaction, index) => (
//               <tr key={index} className="bg-white hover:bg-gray-50">
//                 <td className="border border-gray-300 p-2">
//                   {transaction.srNo}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.date}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.particular}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.type}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.clientName}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.number}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.amountDr}
//                 </td>
//                 <td className="border border-gray-300 p-2">
//                   {transaction.amountCr}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";

export default function LedgerTable({ isOpen, onClose, invoiceData }) {
  if (!isOpen) return null;

  console.log("LedgerModal invoiceData:", invoiceData);

  // Extract client name from invoice data
  const getClientName = () => {
    if (!invoiceData) return "Client";
    return invoiceData.client_name || invoiceData.clientName || "Client";
  };

  // Generate sample ledger data based on invoice information
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    if (invoiceData) {
      // Create ledger entries based on invoice data
      const invoiceDate = invoiceData.invoice_date || invoiceData.date || "N/A";
      const invoiceAmount =
        invoiceData.total_amount ||
        (invoiceData.invoiceAmount
          ? invoiceData.invoiceAmount.replace(/^₹/, "")
          : "0.00");
      const invoiceNo = invoiceData.invoice_no || "N/A";
      const clientName = getClientName();

      // Generate ledger transactions
      const ledgerEntries = [
        {
          srNo: "01",
          date: invoiceDate,
          particular: "Opening Balance",
          type: "",
          clientName: clientName,
          number: invoiceData.client_gstin || invoiceData.invoice_no || "N/A",
          amountDr: "0.00",
          amountCr: "",
        },
        {
          srNo: "02",
          date: invoiceDate,
          particular: "Sales Of Service",
          type:
            invoiceData.invoice_type ||
            invoiceData.invoiceType ||
            "Tax Invoice",
          clientName: clientName,
          number: invoiceNo,
          amountDr: invoiceAmount,
          amountCr: "",
        },
      ];

      setTransactions(ledgerEntries);
    }
  }, [invoiceData]);

  return (
    <div className="fixed inset-0 bg-opacity-50 z-50 flex justify-center items-center backdrop-blur-md">
      <div className="bg-white w-full max-w-6xl p-6 rounded shadow-lg relative max-h-[90vh] overflow-y-auto">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
          onClick={onClose}
        >
          &times;
        </button>

        <div className="container mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">
            Ledger for {getClientName()}
          </h1>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-white">
                  <th className="border border-gray-300 p-2 text-left">
                    Sr. No.
                  </th>
                  <th className="border border-gray-300 p-2 text-left">Date</th>
                  <th className="border border-gray-300 p-2 text-left">
                    Particular
                  </th>
                  <th className="border border-gray-300 p-2 text-left">Type</th>
                  <th className="border border-gray-300 p-2 text-left">
                    Client Name
                  </th>
                  <th className="border border-gray-300 p-2 text-left">
                    Number
                  </th>
                  <th className="border border-gray-300 p-2 text-left">
                    Amount Dr.
                  </th>
                  <th className="border border-gray-300 p-2 text-left">
                    Amount Cr.
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction, index) => (
                  <tr key={index} className="bg-white hover:bg-gray-50">
                    <td className="border border-gray-300 p-2">
                      {transaction.srNo}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.date}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.particular}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.type}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.clientName}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.number}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.amountDr}
                    </td>
                    <td className="border border-gray-300 p-2">
                      {transaction.amountCr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}