
import React from "react";

export default function ReceiptModal({ isOpen, onClose, invoiceData }) {
  if (!isOpen) return null;

  console.log("ReceiptModal invoiceData:", invoiceData);

  // Extract data from the invoice data object
  // Handle different data structures (API response vs table data)
  const getInvoiceValue = (key) => {
    if (!invoiceData) return "N/A";

    // Map of keys to check in order of preference
    const keyMap = {
      date: ["invoice_date", "date"],
      invoiceType: ["invoice_type", "invoiceType"],
      invoiceDate: ["invoice_date", "date"],
      invoiceAmount: ["total_amount", "invoiceAmount"],
      currentBalance: ["amountBalance", "total_amount"],
      amountReceived: [], // No direct mapping
      modeOfPayment: [], // No direct mapping
      transactionId: [], // No direct mapping
      amountBalance: ["amountBalance", "total_amount"],
      receiptNumber: ["invoice_no"],
    };

    // Try to find a value using the key map
    const keysToTry = keyMap[key] || [];
    for (const tryKey of keysToTry) {
      if (invoiceData[tryKey] !== undefined && invoiceData[tryKey] !== null) {
        return invoiceData[tryKey].toString().replace(/^₹/, ""); // Remove ₹ prefix if present
      }
    }

    // Default values for keys without mapping
    if (key === "modeOfPayment") return "Cash/Card/UPI";
    if (key === "transactionId") return "N/A";
    if (key === "amountReceived") return "0.00";
    if (key === "currentBalance" || key === "amountBalance") {
      // If we have total_amount but no amountBalance
      if (invoiceData.total_amount) return invoiceData.total_amount;
      if (invoiceData.invoiceAmount)
        return invoiceData.invoiceAmount.replace(/^₹/, "");
    }

    return "N/A";
  };

  // Define receipt data structure
  const receiptData = [
    { label: "Date", value: getInvoiceValue("date") },
    { label: "Invoice Type", value: getInvoiceValue("invoiceType") },
    { label: "Invoice Date", value: getInvoiceValue("invoiceDate") },
    { label: "Receipt Number", value: getInvoiceValue("receiptNumber") },
    { label: "Invoice Amount", value: getInvoiceValue("invoiceAmount") },
    { label: "Current Balance", value: getInvoiceValue("currentBalance") },
    { label: "Amount Received", value: getInvoiceValue("amountReceived") },
    { label: "Mode Of Payment", value: getInvoiceValue("modeOfPayment") },
    { label: "Transaction ID", value: getInvoiceValue("transactionId") },
    { label: "Amount Balance", value: getInvoiceValue("amountBalance") },
  ];

  const handleDownload = () => {
    console.log("Downloading receipt...");
  };

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md mx-4 overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Receipt</h2>
            <button onClick={onClose} className="text-3xl font-light">
              &times;
            </button>
          </div>

          <div className="border border-gray-300">
            {receiptData.map((item, index) => (
              <div
                key={index}
                className="flex border-b border-gray-300 last:border-b-0"
              >
                <div className="w-1/2 p-3 font-semibold border-r border-gray-300">
                  {item.label}
                </div>
                <div className="w-1/2 p-3">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={handleDownload}
              className="bg-slate-700 hover:bg-slate-800 text-white font-medium py-3 px-6 rounded-md w-full max-w-xs"
            >
              Download
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}