import React, { useState, useMemo } from "react";
import Pagination from "../Component/Pagination";
import AddNew from "../Component/AddNew";
import SearchBar from "../Component/SearchBar";
import DataTable from "../Component/Tablee";
import CaseLawSuggestionForm from "./form/CaseLawSuggestionForm";

// Static dummy data outside the component
const suggestionData = [
  {
    caseId: "C-001",
    clientName: "Ravi Kumar",
    caseType: "Civil",
    lawyerName: "Adv. Anjali Mehra",
    legalIssue: "Property Dispute",
    actSection: ["Section 11 CPC"],
    suggestedLaws: ["ABC vs XYZ 2010", "PQR vs LMN 2014"],
    judgmentSummary: "Court held in favor of defendant.",
    legalPrecedents: "Similar to ABC vs XYZ",
    jurisdiction: "Delhi",
    caseStatus: "Under Research",
    researchDate: "2025-04-01",
    assignedBy: "Adv. Anjali Mehra",
    notes: "Needs further study",
    tags: ["Civil", "Dispute"],
  },
  {
    caseId: "C-002",
    clientName: "Asha Singh",
    caseType: "Criminal",
    lawyerName: "Adv. Rohit Sinha",
    legalIssue: "Theft",
    actSection: ["IPC 378", "IPC 379"],
    suggestedLaws: ["State vs Mohan 2018"],
    judgmentSummary: "Guilty verdict given",
    legalPrecedents: "Refer State vs Mohan",
    jurisdiction: "Mumbai",
    caseStatus: "Ongoing",
    researchDate: "2025-04-02",
    assignedBy: "Adv. Rohit Sinha",
    notes: "Need victim statement",
    tags: ["IPC", "Criminal"],
  },
  {
    caseId: "C-003",
    clientName: "Ajay Verma",
    caseType: "Family",
    lawyerName: "Adv. Neha Sharma",
    legalIssue: "Divorce Settlement",
    actSection: ["Hindu Marriage Act"],
    suggestedLaws: ["Meena vs Raj 2019"],
    judgmentSummary: "Settled amicably",
    legalPrecedents: "Use Meena vs Raj",
    jurisdiction: "Chandigarh",
    caseStatus: "Closed",
    researchDate: "2025-04-03",
    assignedBy: "Adv. Neha Sharma",
    notes: "No follow-up needed",
    tags: ["Family", "Settlement"],
  },
  {
    caseId: "C-004",
    clientName: "Suresh Patil",
    caseType: "Corporate",
    lawyerName: "Adv. Kiran Joshi",
    legalIssue: "Contract Breach",
    actSection: ["Indian Contract Act"],
    suggestedLaws: ["XYZ Ltd vs ABC Corp 2016"],
    judgmentSummary: "Plaintiff awarded damages",
    legalPrecedents: "XYZ Ltd vs ABC Corp",
    jurisdiction: "Pune",
    caseStatus: "Under Research",
    researchDate: "2025-04-04",
    assignedBy: "Adv. Kiran Joshi",
    notes: "Research case laws",
    tags: ["Corporate", "Contract"],
  },
  {
    caseId: "C-005",
    clientName: "Kavita Rao",
    caseType: "Civil",
    lawyerName: "Adv. Arjun Nair",
    legalIssue: "Encroachment",
    actSection: ["Municipal Laws"],
    suggestedLaws: ["Civic Body vs Patel 2013"],
    judgmentSummary: "Court ordered demolition",
    legalPrecedents: "Civic Body vs Patel",
    jurisdiction: "Bangalore",
    caseStatus: "Ongoing",
    researchDate: "2025-04-05",
    assignedBy: "Adv. Arjun Nair",
    notes: "Site inspection pending",
    tags: ["Civil", "Encroachment"],
  },
  {
    caseId: "C-006",
    clientName: "Rahul Yadav",
    caseType: "Labor",
    lawyerName: "Adv. Shalini Rao",
    legalIssue: "Unpaid Wages",
    actSection: ["Labor Laws"],
    suggestedLaws: ["Union vs Corp 2017"],
    judgmentSummary: "In favor of worker",
    legalPrecedents: "Union vs Corp",
    jurisdiction: "Lucknow",
    caseStatus: "Closed",
    researchDate: "2025-04-06",
    assignedBy: "Adv. Shalini Rao",
    notes: "No action required",
    tags: ["Labor", "Wages"],
  },
  {
    caseId: "C-007",
    clientName: "Priya Mehta",
    caseType: "Criminal",
    lawyerName: "Adv. Manoj Gupta",
    legalIssue: "Fraud",
    actSection: ["IPC 420"],
    suggestedLaws: ["CBI vs XYZ Ltd 2020"],
    judgmentSummary: "Pending investigation",
    legalPrecedents: "CBI vs XYZ Ltd",
    jurisdiction: "Delhi",
    caseStatus: "Under Research",
    researchDate: "2025-04-07",
    assignedBy: "Adv. Manoj Gupta",
    notes: "Collect FIR copy",
    tags: ["Fraud", "IPC"],
  },
  {
    caseId: "C-008",
    clientName: "Anil Joshi",
    caseType: "Tax",
    lawyerName: "Adv. Reena Das",
    legalIssue: "GST Dispute",
    actSection: ["GST Act"],
    suggestedLaws: ["Tax Dept vs Sharma 2021"],
    judgmentSummary: "In favor of Dept",
    legalPrecedents: "Refer Sharma case",
    jurisdiction: "Ahmedabad",
    caseStatus: "Ongoing",
    researchDate: "2025-04-08",
    assignedBy: "Adv. Reena Das",
    notes: "Appeal likely",
    tags: ["GST", "Tax"],
  },
];


const CaseLawSuggestions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const suggestionsPerPage = 5;

  const handleAddSuggestion = (newSuggestion) => {
    suggestionData.push(newSuggestion);
    setShowForm(false); // Hide form after adding the suggestion
  };

  const filteredSuggestions = useMemo(() => {
    return suggestionData.filter((item) =>
      Object.values(item).some((value) =>
        value?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredSuggestions.length / suggestionsPerPage);
  const startIndex = (currentPage - 1) * suggestionsPerPage;
  const paginatedData = filteredSuggestions.slice(startIndex, startIndex + suggestionsPerPage);

  const columns = useMemo(() => [
    { title: "SR NO", key: "srNo", render: (_, index) => startIndex + index + 1 },
    { title: "Case ID", key: "caseId" },
    { title: "Client Name", key: "clientName" },
    { title: "Case Type", key: "caseType" },
    { title: "Lawyer", key: "lawyerName" },
    { title: "Legal Issue", key: "legalIssue" },
    { title: "Status", key: "caseStatus" },
    { title: "Research Date", key: "researchDate" },
  ], [startIndex]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen flex flex-col items-center">
      {!showForm && (
        <div className="w-full flex justify-between items-center mb-4">
          <AddNew entityName=" Case Search" onClick={() => setShowForm(true)} />
          <SearchBar
            searchTerm={searchTerm}
            onSearch={(term) => {
              setSearchTerm(term);
              setCurrentPage(1);
            }}
            placeholder="Search by Client Name, Case ID, Lawyer Name, or Status"
          />
        </div>
      )}

      {showForm ? (
        <CaseLawSuggestionForm onAdd={handleAddSuggestion} onClose={() => setShowForm(false)} />
      ) : (
        <>
          {/* Only render table when the form is not shown */}
          <div className="w-full overflow-x-auto">
            <div className="min-w-[1000px]">
              <DataTable
                columns={columns}
                data={paginatedData}
                totalRecords={filteredSuggestions.length}
                limit={suggestionsPerPage}
                NoDataPlaceholder="No suggestions found."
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

export default CaseLawSuggestions;
