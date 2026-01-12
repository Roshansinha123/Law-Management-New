import React, { useState, useEffect, useMemo, useRef } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AddNew from "../AddNew";
import SearchBar from "../SearchBar";
import Pagination from "../Pagination";
import ActionDropdown from "../ActionDropdown";
import CaseManageReport from "../CaseManagement/CaseManageReport";

export default function AllCases() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const casesPerPage = 10;
  const btnRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });

  const [caseRecords, setCaseRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCaseId, setSelectedCaseId] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const navigate = useNavigate();

  // Extracted fetch function
  const fetchCaseRecords = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/`
      );
      if (!response.ok) throw new Error("Failed to fetch case records.");
      const data = await response.json();
      setCaseRecords(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaseRecords();
  }, []);

 
  useEffect(() => {
    if (showReport) {
      setOpenIndex(null);
    }
  }, [showReport]);

  const filteredCases = useMemo(() => {
    return caseRecords.filter((record) =>
      Object.values(record).some(
        (value) =>
          typeof value === "string" &&
          value.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm, caseRecords]);

  const totalPages = Math.ceil(filteredCases.length / casesPerPage);
  const startIndex = (currentPage - 1) * casesPerPage;
  const paginatedCases = filteredCases.slice(
    startIndex,
    startIndex + casesPerPage
  );

  const handleViewCase = (caseRecord) => {
    navigate(`/case-steaper/${caseRecord.client_id}`);
  };

  const handleAddCase = (caseRecord) => {
    navigate(`/case-steaper/${caseRecord.client_id}`);
  };

  const handleEditCase = (caseRecord) => {
    alert(`Editing ${caseRecord.client_name}`);
  };

  const handleDeleteCase = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this case?"
    );
    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${
          import.meta.env.VITE_APP_BASE_URL
        }/client/case-records/delete/${id}/`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        toast.success("Case deleted successfully.");
        setOpenIndex(null);
        window.location.reload();
      } else {
        toast.error("Failed to delete case.");
      }
    } catch (error) {
      console.error("Error deleting case:", error);
      toast.error("An error occurred while deleting the case.");
    }
  };
  

  const handleApproveCase = (caseRecord) => {
    alert(`Approving ${caseRecord.client_name}`);
  };

  const handleReportGeneration = (caseId) => {
    setSelectedCaseId(caseId);
    setShowReport(true);
    setOpenIndex(null);
  };

  const handleOpenDropdown = (index, event) => {
    if (showReport) return;

    const rect = event.currentTarget.getBoundingClientRect();
    setDropdownPosition({
      top: rect.bottom + window.scrollY,
      left: rect.right - 160,
    });
    setOpenIndex(openIndex === index ? null : index);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const handleCloseReport = () => {
    setShowReport(false);
    setSelectedCaseId(null);
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen w-full flex flex-col">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full flex justify-between items-center mb-4">
        <h1 className="font-bold">List of Cases</h1>
        <SearchBar
          searchTerm={searchTerm}
          onSearch={(term) => {
            setSearchTerm(term);
            setCurrentPage(1);
          }}
          placeholder="Search by name, status, or lawyer"
        />
      </div>

      {loading && (
        <p className="text-gray-600 text-center my-4">Loading cases...</p>
      )}
      {error && <p className="text-red-500 text-center my-4">{error}</p>}

      <div className="w-full overflow-x-auto">
        <table className="min-w-[1000px] w-full text-sm text-left border border-gray-300 bg-white shadow-sm rounded-xl">
          <thead className="bg-[#214162] text-white text-sm rounded-t-xl">
            <tr>
              <th className="px-4 py-3">Client ID</th>
              <th className="px-4 py-3">Client Name</th>
              <th className="px-4 py-3">Case Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Lawyer Assigned</th>
              <th className="px-4 py-3">Last Hearing Date</th>
              <th className="px-4 py-3">Next Hearing Date</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedCases.length > 0 ? (
              paginatedCases.map((record, index) => (
                <tr
                  key={record.id}
                  className="border-b hover:bg-gray-50 transition-all"
                >
                  <td className="px-4 py-3">{record.client_id}</td>
                  <td className="px-4 py-3">{record.client_name}</td>
                  <td className="px-4 py-3">{record.case_type}</td>
                  <td className="px-4 py-3">{record.case_status || "N/A"}</td>
                  <td className="px-4 py-3">{record.lawyer_assigned}</td>
                  <td className="px-4 py-3">
                  {formatDate(record.court_appearances?.[0]?.hearing_date)}
                  </td>
                  <td className="px-4 py-3">
                  {formatDate(record.court_appearances?.[0]?.next_hearing_date)}
                  </td>
                  <td className="px-4 py-3 relative z-10">
                    <div className="relative inline-block">
                      <button
                        ref={btnRef}
                        className={`flex items-center gap-1 ${
                          showReport
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-[#214162] hover:bg-gray-800"
                        } text-white px-3 py-1.5 rounded-full text-sm transition-all`}
                        onClick={(e) => handleOpenDropdown(index, e)}
                        disabled={showReport}
                      >
                        Action <IoMdArrowDropdown />
                      </button>
                      {!showReport && (
                        <ActionDropdown
                          isOpen={openIndex === index}
                          anchorRef={btnRef}
                          onView={() => handleViewCase(record)}
                          onEdit={() => handleEditCase(record)}
                          onDelete={() => handleDeleteCase(record.id)}
                          onReportGeneration={() =>
                            handleReportGeneration(record.case_id)
                          }
                        />
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="px-4 py-6 text-center text-gray-500">
                  No cases found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="w-full mt-4 flex justify-around items-center">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
      {showReport && selectedCaseId && (
        <CaseManageReport caseId={selectedCaseId} onClose={handleCloseReport} />
      )}
    </div>
  );
}

