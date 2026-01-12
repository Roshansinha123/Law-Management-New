import React, { useState, useRef, useEffect } from "react";
import DataTable from "../Tablee";
import ActionDropdown from "../ActionDropdown";
import ReceiptModal from "./ReceiptModal";
import LedgerModal from "./LedgerModal";
import { Search, SlidersHorizontal } from "lucide-react";
import axios from "axios";
import ViewModal from "./ViewModal";

const InvoiceTable = ({ data: propData }) => {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showLedgerModal, setShowLedgerModal] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const anchorRefs = useRef({});

  // Fetch all invoices from API
  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/all/`
        );
        console.log("API Response:", response.data);

        // Map API response to table format
        const formattedInvoices = Array.isArray(response.data)
          ? response.data.map((invoice, index) => ({
              srNo: index + 1,
              id: invoice.id,
              date: invoice.invoice_date,
              clientName: invoice.client_name,
              caseId: invoice.case_id,
              contact: invoice.client_contact,
              address: invoice.client_address,
              placeOfSupply: invoice.place_of_supply,
              invoiceAmount: `₹${invoice.total_amount}`,
              invoiceType: invoice.invoice_type,
              invoiceStatus: "Unpaid", // You may need to adjust this based on your API data
              amountBalance: `₹${invoice.total_amount}`, // You may need to adjust this based on your API data
              invoice_no: invoice.invoice_no,
              // Store original data for use in modals
              originalData: invoice,
            }))
          : [];

        setInvoices(formattedInvoices);
        setError(null);
      } catch (err) {
        console.error("Error fetching invoices:", err);
        setError("Failed to load invoices. Please try again later.");
        // Use prop data as fallback if API fails
        if (propData && Array.isArray(propData)) {
          setInvoices(propData);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, [propData]);

  const handleToggleDropdown = (id) => {
    setOpenDropdownId((prevId) => (prevId === id ? null : id));
  };

  const handleCloseDropdown = () => {
    setOpenDropdownId(null);
  };

  const handleView =async (item) => {
    console.log("Open receipt for:", item);
    const invoice_no = item.invoice_no;
  try {
    // Fetch specific invoice details if needed
    const response = await axios.get(
      `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/${invoice_no}/`,
      {
        params: { invoice_no: item.invoice_no },
      }
    );
    console.log("Receipt API Response:", response.data);

    // Check if response has data and use it
    if (response.data && Object.keys(response.data).length > 0) {
      setSelectedInvoice(response.data);
    } else {
      // Fallback to original data or item itself
      setSelectedInvoice(item.originalData || item);
    }
  } catch (err) {
    console.error("Error fetching invoice details:", err);
    setSelectedInvoice(item.originalData || item); 
  }
    handleCloseDropdown();
    setShowViewModal(true);
    
  };

  const handleReceipt = async (item) => {
      console.log("Open receipt for:", item);
      const invoice_no = item.invoice_no;
    try {
      // Fetch specific invoice details if needed
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/${invoice_no}/`,
        {
          params: { invoice_no: item.invoice_no },
        }
      );
      console.log("Receipt API Response:", response.data);

      // Check if response has data and use it
      if (response.data && Object.keys(response.data).length > 0) {
        setSelectedInvoice(response.data);
      } else {
        // Fallback to original data or item itself
        setSelectedInvoice(item.originalData || item);
      }
    } catch (err) {
      console.error("Error fetching invoice details:", err);
      setSelectedInvoice(item.originalData || item); 
    }
    handleCloseDropdown();
    setShowReceiptModal(true);
    
  };

  const handleLedger = async (item) => {
      console.log("Ledger clicked", item);
      const invoice_no = item.invoice_no;
    try {
      // Fetch specific invoice details if needed
      const response = await axios.get(
        `${import.meta.env.VITE_APP_BASE_URL}/client/invoice/${invoice_no}/`,
        {
          params: { invoice_no: item.invoice_no },
        }
      );
      console.log("Ledger API Response:", response.data);

      // Check if response has data and use it
      if (response.data && Object.keys(response.data).length > 0) {
        setSelectedInvoice(response.data);
      } else {
        // Fallback to original data or item itself
        setSelectedInvoice(item.originalData || item);
      }
    } catch (err) {
      console.error("Error fetching invoice details:", err);
      setSelectedInvoice(item.originalData || item); 
    }
    handleCloseDropdown();
    setShowLedgerModal(true);
  };

  // Filter invoices based on search text
  const filteredInvoices = invoices.filter((invoice) => {
    if (!searchText.trim()) return true;

    const search = searchText.toLowerCase();
    return (
      (invoice.clientName &&
        invoice.clientName.toLowerCase().includes(search)) ||
      (invoice.caseId && invoice.caseId.toLowerCase().includes(search)) ||
      (invoice.date && invoice.date.toLowerCase().includes(search)) ||
      (invoice.invoice_no && invoice.invoice_no.toLowerCase().includes(search))
    );
  });

  const columns = [
    { title: "SR NO", key: "srNo" },
    { title: "DATE", key: "date" },
    { title: "CLIENT NAME", key: "clientName" },
    { title: "CASE ID", key: "caseId" },
    { title: "CONTACT", key: "contact" },
    { title: "ADDRESS", key: "address" },
    { title: "PLACE OF SUPPLY", key: "placeOfSupply" },
    { title: "INVOICE AMOUNT", key: "invoiceAmount" },
    { title: "INVOICE TYPE", key: "invoiceType" },
    { title: "INVOICE STATUS", key: "invoiceStatus" },
    { title: "AMOUNT BALANCE", key: "amountBalance" },
    {
      title: "ACTION",
      key: "action",
      render: (item) => {
        if (!anchorRefs.current[item.id]) {
          anchorRefs.current[item.id] = React.createRef();
        }

        return (
          <div className="relative" ref={anchorRefs.current[item.id]}>
            <button
              className="text-blue-600 underline"
              onClick={() => handleToggleDropdown(item.id)}
            >
              Action
            </button>

            <ActionDropdown
              isOpen={openDropdownId === item.id}
              anchorRef={anchorRefs.current[item.id]}
              onView={() => handleView(item)}
              onReceipt={() => handleReceipt(item)}
              onLedger={() => handleLedger(item)}
            />
          </div>
        );
      },
    },
  ];

  return (
    <div className="p-4">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          <input
            id="searchText"
            type="text"
            placeholder="Search by Client Name, Case ID, Invoice No, or Date"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="pl-10 pr-10 py-2 w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          <SlidersHorizontal className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer" />
        </div>
      </div>

      {/* Loading State */}
      {loading && <div className="text-center py-4">Loading invoices...</div>}

      {/* Error State */}
      {error && <div className="text-red-500 text-center py-4">{error}</div>}

      {/* Data Table */}
      {!loading && (
        <DataTable
          columns={columns}
          data={filteredInvoices}
          title="Invoice Table"
          NoDataPlaceholder="No invoices available"
        />
      )}

      {/* Modals */}
      {showReceiptModal && (
        <ReceiptModal
          isOpen={showReceiptModal}
          invoiceData={selectedInvoice}
          onClose={() => {
            setShowReceiptModal(false);
            setSelectedInvoice(null);
          }}
        />
      )}
      {showViewModal && (
        <ViewModal
          isOpen={showViewModal}
          invoiceData={selectedInvoice}
          onClose={() => {
            setShowViewModal(false);
            setSelectedInvoice(null);
          }}
        />
      )}
      {showLedgerModal && (
        <LedgerModal
          isOpen={showLedgerModal}
          invoiceData={selectedInvoice}
          onClose={() => {
            setShowLedgerModal(false);
            setSelectedInvoice(null);
          }}
        />
      )}
    </div>
  );
};

export default InvoiceTable;