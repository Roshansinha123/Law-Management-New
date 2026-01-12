import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CaseManageReport = ({ caseId, onClose }) => {
  const [reportData, setReportData] = useState(null);
  const [lastHearingDate, setLastHearingDate] = useState(null);
  const [totalHearings, setTotalHearings] = useState(0);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_APP_BASE_URL}/client/case-record/${caseId}/`);
        const data = res.data.records[0];

        setReportData(data);

        if (data?.court_appearances?.length > 0) {
          const sortedHearings = [...data.court_appearances].sort(
            (a, b) => new Date(b.hearing_date) - new Date(a.hearing_date)
          );
          setLastHearingDate(sortedHearings[0].hearing_date);
          setTotalHearings(data.court_appearances.length);
        }
      } catch (error) {
        console.error("Error fetching case report:", error);
      }
    };

    if (caseId) fetchReport();
  }, [caseId]);

  const SectionTitle = ({ title }) => (
    <h2 className="text-lg font-semibold border-b border-gray-400 pb-1 mt-6 mb-2 text-center">
      {title}
    </h2>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl font-bold"
        >
          &times;
        </button>

        <h1 className="text-xl font-bold text-center mb-4">Case Report Generation</h1>

        {reportData ? (
          <>
            <SectionTitle title="Case Report Card" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <p>
                <strong>Client Name:</strong> {reportData.client_name}
              </p>
              <p>
                <strong>Case Number:</strong> {reportData.case_id}
              </p>
              <p>
                <strong>Legal Practice:</strong> {reportData.case_type}
              </p>
              <p>
                <strong>Case Type:</strong> {reportData.case_type}
              </p>
              <p>
                <strong>Opposing Party:</strong> {reportData.opponent_name}
              </p>
              <p>
                <strong>Assigned Lawyer:</strong> {reportData.lawyer_name}
              </p>
              <p>
                <strong>Case Status:</strong> {reportData.case_status}
              </p>
            </div>

            <SectionTitle title="Case Timeline" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <p>
                <strong>Filing Date:</strong> {reportData.filing_date}
              </p>
              <p>
                <strong>Total Hearing:</strong> {totalHearings}
              </p>
              <p>
                <strong>Last Hearing Date:</strong>{" "}
                {lastHearingDate || "N/A"}
              </p>
              <p>
                <strong>Next Hearing Date:</strong>{" "}
                {reportData.next_hearing_date}
              </p>
            </div>

            <SectionTitle title="Case Progress" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <p>
                <strong>Case Progress %:</strong>{" "}
                {reportData.case_progress_percentage}%
              </p>
              <p>
                <strong>Legal Comments:</strong> {reportData.legal_comments}
              </p>
              <p>
                <strong>Court Appearances:</strong> {reportData.legal_comments}
              </p>
            </div>

            <SectionTitle title="Payment Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
              <p>
                <strong>Total Fee Agreed:</strong>{" "}
                {reportData.case_progress_percentage}%
              </p>
              <p>
                <strong>Amount Paid:</strong> {reportData.legal_comments}
              </p>
              <p>
                <strong>Pending Amount:</strong> {reportData.legal_comments}
              </p>
              <p>
                <strong>Payment Agreement:</strong> {reportData.legal_comments}
              </p>
            </div>

            <SectionTitle title="Attachments & Evidence" />
            <div className="px-4">
              {reportData.documents?.length > 0 ? (
                <ul className="list-disc list-inside">
                  {reportData.documents.map((doc, index) => (
                    <li key={index}>
                      <a
                        href={doc.file_url || "#"}
                        className="text-blue-600 underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {doc.file_name || `Document ${index + 1}`}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic">No documents available.</p>
              )}
            </div>

            <h2 className="text-center font-semibold mt-10 border-t border-gray-400 pt-2">
              End of Report
            </h2>
          </>
        ) : (
          <p className="text-center text-gray-600">Loading report...</p>
        )}
      </div>
    </div>
  );
};

export default CaseManageReport;

