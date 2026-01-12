import React, { useState } from "react";
import { FaFileInvoice, FaReceipt, FaBook } from "react-icons/fa";

const BillingInvoice = () => {
  const [step, setStep] = useState(1);
  const [showReceiptPopup, setShowReceiptPopup] = useState(false);
  const [showLedgerPopup, setShowLedgerPopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Input fields for Step 1
  const [clientName, setClientName] = useState("");
  const [caseId, setCaseId] = useState("");
  const [billingType, setBillingType] = useState("");
  const [gst, setGst] = useState(18);

  const invoiceData = [
    { service: "Consultation", hours: 5, rate: "₹500", total: 2500 },
    { service: "Documentation", hours: "—", rate: "Fixed ₹5000", total: 5000 },
    { service: "Court Appearance", hours: 2, rate: "₹500", total: 1000 },
    { service: "Research", hours: 3, rate: "₹400", total: 1200 },
    { service: "Follow-up", hours: 1, rate: "₹500", total: 500 },
  ];

  const filteredData = invoiceData.filter((item) =>
    Object.values(item).some((value) =>
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalAmount = invoiceData.reduce((sum, item) => sum + item.total, 0);
  const gstAmount = (totalAmount * gst) / 100;
  const grandTotal = totalAmount + gstAmount;

  const handleGenerateInvoice = () => {
    alert("Invoice Generated!");
  };

  const handleClosePopup = () => {
    setShowReceiptPopup(false);
    setShowLedgerPopup(false);
  };

  const calculateSubtotal = () => {
    if (billingType === "hourly") {
      return hourlyRate;
    } else if (billingType === "fixed") {
      return fixedFee;
    } else if (billingType === "contingency") {
      return (settlementAmount * contingencyFee) / 100;
    } else {
      return 0;
    }
  };

  return (
    <>
      <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
        <div className="w-full  space-y-6">
          {/* Step1 Navigation */}
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              {[1, 2, 3].map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s)}
                  className={`px-4 py-2 rounded-2xl font-medium ${step === s
                      ? "bg-black text-white"
                      : "bg-white text-black border border-black"
                    }`}
                >
                  Step {s}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search services..."
              className="px-4 py-2 rounded-2xl border border-gray-300 focus:outline-none"
            />
          </div>
          {/* Subtotal Display */}
          {step === 1 && (
            <div className=" p-6 space-y-6">
              <h3 className="text-lg font-semibold border-b pb-2">
                Step 1: Invoice Form
              </h3>

              {/* Invoice Details */}
              <h4 className="text-md  font-semibold">Invoice Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block font-medium">Invoice No</label>
                  <input type="text" className="input" placeholder="00" />
                </div>
                <div>
                  <label className="block font-medium">Invoice Date</label>
                  <input
                    type="date"
                    className="input"
                    defaultValue="2025-03-28"
                  />
                </div>
                <div>
                  <label className="block font-medium">Due Date</label>
                  <input type="date" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Invoice Type</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Sales Ledger</label>
                  <input
                    type="text"
                    className="input"
                    defaultValue="sale of service"
                  />
                </div>
              </div>

              {/* Client Details */}
              <h4 className="text-md font-semibold mt-6">Client Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block font-medium">Client ID</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Client Name</label>
                  <input
                    type="text"
                    className="input"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Enter Client Name"
                  />
                </div>
                <div>
                  <label className="block font-medium">Contact</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Address</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">State</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Client Mail ID</label>
                  <input type="email" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Case ID</label>
                  <input
                    type="text"
                    className="input"
                    value={caseId}
                    onChange={(e) => setCaseId(e.target.value)}
                    placeholder="Enter Case ID"
                  />
                </div>
                <div>
                  <label className="block font-medium">GSTIN</label>
                  <input type="text" className="input" />
                </div>
              </div>

              {/* Lawyer Details */}
              <h4 className="text-md font-semibold mt-6">Lawyer Details</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <label className="block font-medium">Lawyer Name</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Firm GSTIN</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Contact</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Address</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">State</label>
                  <input type="text" className="input" />
                </div>
                <div>
                  <label className="block font-medium">Place of Supply</label>
                  <input type="text" className="input" />
                </div>
              </div>

              {/* Billing Type */}
              <h4 className="text-md font-semibold mt-6">Billing Type</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="col-span-2">
                  <label className="block font-medium">Billing Type</label>
                  <select
                    className="input"
                    value={billingType}
                    onChange={(e) => setBillingType(e.target.value)}
                  >
                    <option value="">Select</option>
                    <option value="Hourly Rate">Hourly Rate</option>
                    <option value="Fixed Fee">Fixed Fee</option>
                    <option value="Contingency Fee">Contingency Fee</option>
                  </select>
                </div>

                {billingType === "Hourly Rate" && (
                  <div className="col-span-2">
                    <label className="block font-medium">Hourly Rate (₹)</label>
                    <input
                      type="number"
                      className="input"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                    />
                  </div>
                )}

                {billingType === "Fixed Fee" && (
                  <div className="col-span-2">
                    <label className="block font-medium">Fixed Fee (₹)</label>
                    <input
                      type="number"
                      className="input"
                      value={fixedFee}
                      onChange={(e) => setFixedFee(Number(e.target.value))}
                    />
                  </div>
                )}

                {billingType === "Contingency Fee" && (
                  <>
                    <div>
                      <label className="block font-medium">
                        Contingency Fee (%)
                      </label>
                      <input
                        type="number"
                        className="input"
                        value={contingencyFee}
                        onChange={(e) =>
                          setContingencyFee(Number(e.target.value))
                        }
                      />
                    </div>
                    <div>
                      <label className="block font-medium">
                        Settlement Amount (₹)
                      </label>
                      <input
                        type="number"
                        className="input"
                        value={settlementAmount}
                        onChange={(e) =>
                          setSettlementAmount(Number(e.target.value))
                        }
                      />
                    </div>
                  </>
                )}

                <div className="col-span-2">
                  <label className="block font-medium">GST (%)</label>
                  <input
                    type="number"
                    className="input"
                    value={gst}
                    onChange={(e) => setGst(Number(e.target.value))}
                    placeholder="Enter GST Percentage"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block font-medium">Subtotal (₹)</label>

                  <div className="mt-4 text-lg font-semibold">
                    Subtotal: ${calculateSubtotal().toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Next Button */}
              <div className="text-right pt-4">
                <button
                  className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border px-6 py-2 rounded transition"
                  onClick={() => setStep(2)}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Step 2 - Table */}

          {step === 2 && (
            <div className="bg-white p-6 rounded-2xl shadow space-y-6">
              <h3 className="text-lg font-semibold border-b pb-2">
                Step 2: Service Details
              </h3>

              {/* Invoice Header */}
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="border p-4 rounded-xl shadow space-y-4 bg-white">
                  <p className="font-semibold text-lg">Invoice To</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        Client ID
                      </label>
                      <input
                        type="text"
                        name="clientId"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        Client Name
                      </label>
                      <input
                        type="text"
                        name="clientName"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        Case ID
                      </label>
                      <input
                        type="text"
                        name="caseId"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        Client Contact
                      </label>
                      <input
                        type="tel"
                        name="clientContact"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        Client Email
                      </label>
                      <input
                        type="email"
                        name="clientEmail"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block mb-1 text-sm font-medium">
                        Address
                      </label>
                      <textarea
                        name="address"
                        rows="3"
                        className="w-full border px-3 py-2 rounded resize-none"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        State
                      </label>
                      <select
                        name="state"
                        className="w-full border px-3 py-2 rounded"
                      >
                        <option value="">Select State</option>
                        <option value="Madhya Pradesh">Madhya Pradesh</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Gujarat">Gujarat</option>
                        {/* Add more as needed */}
                      </select>
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">
                        GSTIN
                      </label>
                      <input
                        type="text"
                        name="gstin"
                        className="w-full border px-3 py-2 rounded"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      className="bg-black text-white px-6 py-2 rounded hover:bg-gray-700"
                    >
                      Submit
                    </button>
                  </div>
                </div>

                {/* Invoice Info */}

                <div className="border p-4 space-y-4 rounded-lg shadow-md bg-white">
                  <p className="text-lg font-semibold">Invoice Details</p>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium">
                        Invoice ID:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Invoice ID"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Invoice Date:
                      </label>
                      <input
                        type="date"
                        className="border p-2 w-full rounded"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Due Date:
                      </label>
                      <input
                        type="date"
                        className="border p-2 w-full rounded"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Invoice Type:
                      </label>
                      <select className="border p-2 w-full rounded">
                        <option>Tax Invoice</option>
                        <option>Bill of Supply</option>
                        <option>RCM</option>
                        <option>Proforma Invoice</option>
                        <option>Debit Note</option>
                        <option>Credit Note</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Sales Ledger:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Sales Ledger"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-700">
                      Submit
                    </button>
                  </div>
                </div>

                {/* Invoice From */}
                <div className="border p-4 space-y-4 rounded-lg shadow-md bg-white">
                  <p className="text-lg font-semibold">Invoice From</p>

                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium">
                        Firm Name:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Firm Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Lawyer Name:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Lawyer Name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        GSTIN:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter GSTIN"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Contact:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Contact Number"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Address:
                      </label>
                      <textarea
                        className="border p-2 w-full rounded"
                        placeholder="Enter Address"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        State:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter State"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium">
                        Place of Supply:
                      </label>
                      <input
                        type="text"
                        className="border p-2 w-full rounded"
                        placeholder="Enter Place of Supply"
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-700">
                      Submit
                    </button>
                  </div>
                </div>
              </div>

              {/* Service Table */}
              <table className="w-full border text-sm mt-6">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-2 border">#</th>
                    <th className="p-2 border">Description of service</th>
                    <th className="p-2 border">HSN Code</th>
                    <th className="p-2 border">Billing Type</th>
                    <th className="p-2 border">Service</th>
                    <th className="p-2 border">Rate</th>
                    <th className="p-2 border">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedData.map((item, i) => (
                    <tr key={i}>
                      <td className="p-2 border text-center">{i + 1}</td>
                      <td className="p-2 border">{item.service}</td>
                      <td className="p-2 border">{item.hsnCode}</td>
                      <td className="p-2 border">{item.billingType}</td>
                      <td className="p-2 border">{item.hours}</td>
                      <td className="p-2 border">₹{item.rate}</td>
                      <td className="p-2 border">₹{item.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals Section */}
              <div className="flex justify-end mt-4">
                <table className="text-sm">
                  <tbody>
                    <tr>
                      <td className="p-1 font-semibold">Sub Total</td>
                      <td className="p-1 text-right">
                        ₹Subtotal: ${calculateSubtotal().toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-1">CGST @9%</td>
                      <td className="p-1 text-right">
                        ₹Subtotal: ${calculateSubtotal().toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-1">SGST @9%</td>
                      <td className="p-1 text-right">
                        ₹Subtotal: ${calculateSubtotal().toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-1">Discount</td>
                      <td className="p-1 text-right">₹0.00</td>
                    </tr>
                    <tr className="font-bold">
                      <td className="p-1">Net Total</td>
                      <td className="p-1 text-right">
                        ₹Subtotal: ${calculateSubtotal().toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center space-x-2 pt-4">
                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className={`px-3 py-1 rounded-2xl ${currentPage === idx + 1
                          ? "bg-black text-white"
                          : "bg-white border border-black text-black"
                        }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}
              <div className="text-right pt-4">
                <button
                  className="bg-black text-white px-6 py-2 rounded-2xl hover:bg-gray-700 transition"
                  onClick={() => setStep(3)}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Step 3 - Invoice Preview */}
          {step === 3 && (
            <div className="bg-white p-6 rounded-2xl shadow space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">
                Invoice Preview
              </h3>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>Invoice ID:</strong> 1014
                </p>
                <p>
                  <strong>Invoice Date:</strong> 5/4/2025
                </p>
                <p>
                  <strong>Client:</strong> {clientName || "N/A"}
                </p>
                <p>
                  <strong>Case ID:</strong> {caseId || "N/A"}
                </p>
                <p>
                  <strong>GSTIN:</strong> 1234GST5678
                </p>
                <p>
                  <strong>Billing Type:</strong> {billingType || "N/A"}
                </p>
                <p>
                  <strong>Total (with GST):</strong> ₹{grandTotal.toFixed(2)}
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  className="bg-black text-white px-4 py-2 rounded-2xl flex items-center gap-2"
                  onClick={handleGenerateInvoice}
                >
                  <FaFileInvoice /> Generate Invoice
                </button>
                <button
                  className="bg-white border border-black text-black px-4 py-2 rounded-2xl flex items-center gap-2"
                  onClick={() => setShowReceiptPopup(true)}
                >
                  <FaReceipt /> View Receipt
                </button>
                <button
                  className="bg-white border border-black text-black px-4 py-2 rounded-2xl flex items-center gap-2"
                  onClick={() => setShowLedgerPopup(true)}
                >
                  <FaBook /> View Ledger
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Receipt Popup */}
        {showReceiptPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[90%] max-w-md shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Receipt</h2>
                <button
                  onClick={handleClosePopup}
                  className="text-sm px-4 py-1 rounded-full bg-red-500 text-white hover:bg-red-600"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3 text-sm text-gray-800">
                <p>
                  <span className="font-semibold">Receipt ID:</span> R102
                </p>
                <p>
                  <span className="font-semibold">Amount Paid:</span> ₹
                  {grandTotal.toFixed(2)}
                </p>
                <p>
                  <span className="font-semibold">Date:</span> 06/04/2025
                </p>
                <p>
                  <span className="font-semibold">Invoice Type:</span> Auto
                  Fetch
                </p>
                <p>
                  <span className="font-semibold">Invoice Amount:</span> ₹9025
                </p>
                <p>
                  <span className="font-semibold">Amount Received:</span> ₹7000
                </p>
                <p>
                  <span className="font-semibold">Mode of Payment:</span> UPI
                </p>
                <p>
                  <span className="font-semibold">Transaction ID:</span>{" "}
                  1234567890
                </p>
                <p>
                  <span className="font-semibold">Amount Balance:</span> ₹7000
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Ledger Popup */}
        {showLedgerPopup && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-2xl w-[90%] max-w-5xl shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Ledger</h2>
                <button
                  onClick={handleClosePopup}
                  className="text-sm px-4 py-2 rounded-full bg-red-500 text-white hover:bg-red-600"
                >
                  Close
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-300 text-center">
                  <thead className="bg-gray-100 text-gray-700 font-medium">
                    <tr>
                      <th className="p-2 border">Date</th>
                      <th className="p-2 border">Particular</th>
                      <th className="p-2 border">Type</th>
                      <th className="p-2 border">Number</th>
                      <th className="p-2 border">Amount Dr</th>
                      <th className="p-2 border">Amount Cr</th>
                      <th className="p-2 border">Balance</th>
                      <th className="p-2 border">Grand Total</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-800">
                    <tr>
                      <td className="p-2 border">03/04/2025</td>
                      <td className="p-2 border">Invoice Created</td>
                      <td className="p-2 border">Tax Invoice</td>
                      <td className="p-2 border">4001</td>
                      <td className="p-2 border">₹8000</td>
                      <td className="p-2 border">₹6000</td>
                      <td className="p-2 border">₹9000</td>
                      <td className="p-2 border font-semibold">
                        ₹{grandTotal.toFixed(2)}
                      </td>
                    </tr>
                    <tr>
                      <td className="p-2 border">06/04/2025</td>
                      <td className="p-2 border">Payment Received</td>
                      <td className="p-2 border">Opening Balance</td>
                      <td className="p-2 border">4001</td>
                      <td className="p-2 border">₹8000</td>
                      <td className="p-2 border">₹6000</td>
                      <td className="p-2 border">₹9000</td>
                      <td className="p-2 border font-semibold">
                        ₹{grandTotal.toFixed(2)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default BillingInvoice;
