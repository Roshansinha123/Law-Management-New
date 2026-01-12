import React, { useState, useEffect } from "react";
import DataTable from "../Component/Tablee";
import AddNew from "../Component/AddNew";
import SearchBar from "../Component/SearchBar";
import AddComplianceForm from "./form/AddCompalienceForm";
import Pagination from "../Component/Pagination";

const DocumentValidate = () => {
  const [data, setData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const limit = 5;

  useEffect(() => {
    const sampleData = [
      {
        validationId: "VAL-001",
        caseId: "CASE-1001",
        uploadedDocument: "",
        documentType: "Contract",
        aiComplianceStatus: "Yes",
        issueDetected: ["Missing Signature", "Incorrect Clause"],
        mandatoryClauseCheck: "No",
        legalRecommendation: "Review Required",
        lawyerAssigned: "John Doe",
        notificationSent: "Yes",
        notificationDateTime: "2025-03-28T14:30",
      },
      {
        validationId: "VAL-002",
        caseId: "CASE-1002",
        uploadedDocument: "",
        documentType: "Agreement",
        aiComplianceStatus: "No",
        issueDetected: ["Incomplete Document"],
        mandatoryClauseCheck: "Yes",
        legalRecommendation: "Further Review Needed",
        lawyerAssigned: "Jane Smith",
        notificationSent: "No",
        notificationDateTime: "2025-03-28T15:00",
      },
      {
        validationId: "VAL-003",
        caseId: "CASE-1003",
        uploadedDocument: "",
        documentType: "Policy",
        aiComplianceStatus: "Yes",
        issueDetected: ["Incorrect Clause"],
        mandatoryClauseCheck: "Yes",
        legalRecommendation: "Compliant",
        lawyerAssigned: "Michael Johnson",
        notificationSent: "Yes",
        notificationDateTime: "2025-03-29T10:15",
      },
      {
        validationId: "VAL-004",
        caseId: "CASE-1004",
        uploadedDocument: "",
        documentType: "Agreement",
        aiComplianceStatus: "No",
        issueDetected: ["Missing Signature"],
        mandatoryClauseCheck: "No",
        legalRecommendation: "Legal Assistance Advised",
        lawyerAssigned: "John Doe",
        notificationSent: "No",
        notificationDateTime: "2025-03-30T11:00",
      },
      {
        validationId: "VAL-005",
        caseId: "CASE-1005",
        uploadedDocument: "",
        documentType: "Contract",
        aiComplianceStatus: "Yes",
        issueDetected: [],
        mandatoryClauseCheck: "Yes",
        legalRecommendation: "Compliant",
        lawyerAssigned: "Jane Smith",
        notificationSent: "Yes",
        notificationDateTime: "2025-04-01T09:45",
      },
      {
        validationId: "VAL-006",
        caseId: "CASE-1006",
        uploadedDocument: "",
        documentType: "Policy",
        aiComplianceStatus: "No",
        issueDetected: ["Incomplete Document", "Incorrect Clause"],
        mandatoryClauseCheck: "No",
        legalRecommendation: "Major Revisions Needed",
        lawyerAssigned: "Michael Johnson",
        notificationSent: "No",
        notificationDateTime: "2025-04-02T13:20",
      },
      {
        validationId: "VAL-007",
        caseId: "CASE-1007",
        uploadedDocument: "",
        documentType: "Contract",
        aiComplianceStatus: "Yes",
        issueDetected: [],
        mandatoryClauseCheck: "Yes",
        legalRecommendation: "Approved",
        lawyerAssigned: "Jane Smith",
        notificationSent: "Yes",
        notificationDateTime: "2025-04-03T08:00",
      },
      {
        validationId: "VAL-008",
        caseId: "CASE-1008",
        uploadedDocument: "",
        documentType: "Agreement",
        aiComplianceStatus: "No",
        issueDetected: ["Missing Signature", "Incomplete Document"],
        mandatoryClauseCheck: "No",
        legalRecommendation: "Critical Review Required",
        lawyerAssigned: "John Doe",
        notificationSent: "No",
        notificationDateTime: "2025-04-04T17:45",
      },
    ];
    setData(sampleData);
  }, []);

  const handleFileUpload = (e, index) => {
    const file = e.target.files[0];
    if (
      file &&
      (file.type === "application/pdf" ||
        file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
    ) {
      const updatedData = [...data];
      updatedData[index].uploadedDocument = URL.createObjectURL(file);
      setData(updatedData);
    } else {
      alert("Please upload a valid PDF or DOCX file.");
    }
  };

  const columns = [
    { title: "Validation ID", key: "validationId" },
    { title: "Case ID", key: "caseId" },
    {
      title: "Uploaded Document",
      key: "uploadedDocument",
      render: (_, index) => (
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => handleFileUpload(e, index)}
          className="p-2 rounded shadow-sm w-full"
        />
      ),
    },
    { title: "Document Type", key: "documentType" },
    { title: "AI Compliance Status", key: "aiComplianceStatus" },
    {
      title: "Issue Detected",
      key: "issueDetected",
      render: (item) => (
        <div className="text-sm text-gray-800">
          {item.issueDetected.length > 0
            ? item.issueDetected.join(", ")
            : "None"}
        </div>
      ),
    },
    { title: "Mandatory Clause Check", key: "mandatoryClauseCheck" },
    { title: "Legal Recommendation", key: "legalRecommendation" },
    { title: "Lawyer Assigned", key: "lawyerAssigned" },
    { title: "Notification Sent?", key: "notificationSent" },
    {
      title: "Notification Date & Time",
      key: "notificationDateTime",
      render: (item) => (
        <input
          type="datetime-local"
          defaultValue={item.notificationDateTime}
          className="p-2 rounded shadow-sm w-full"
        />
      ),
    },
  ];

  const filteredData = data.filter((item) => {
    const term = searchTerm.toLowerCase();
    return (
      item.caseId.toLowerCase().includes(term) ||
      item.documentType.toLowerCase().includes(term) ||
      item.lawyerAssigned.toLowerCase().includes(term) ||
      item.aiComplianceStatus.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const startIndex = (currentPage - 1) * limit;
  const paginatedData = filteredData.slice(startIndex, startIndex + limit);
  const totalPages = Math.ceil(filteredData.length / limit);

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col ">
      <h2 className="text-xl font-semibold mb-4">Document Validate</h2>
      {!showForm && (
        <div className="w-full flex justify-between items-center mb-4">
          <AddNew entityName="Case" onClick={() => setShowForm(true)} />
          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
            placeholder="Search by Case ID, Client, Lawyer, Court, etc."
          />
        </div>
      )}

      {showForm ? (
        <AddComplianceForm onClose={() => setShowForm(false)} />
      ) : (
        <>
          <div className="w-full overflow-x-auto">
            <div className="min-w-[1000px]">
              <DataTable
                columns={columns}
                data={paginatedData}
                totalRecords={filteredData.length}
                limit={limit}
                NoDataPlaceholder="No compliance records found."
              />
            </div>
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
        </>
      )}
    </div>
  );
};

export default DocumentValidate;
