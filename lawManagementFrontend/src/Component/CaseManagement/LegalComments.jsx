import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";

export default function LegalComments() {
  const navigate = useNavigate();

  const handleExportToExcel = () => {
    const textareaContent = document.getElementById(
      "legal-comments-textarea"
    ).value;
    const ws = XLSX.utils.aoa_to_sheet([[textareaContent]]);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Legal Comments");
    XLSX.writeFile(wb, "LegalComments.xlsx");
  };

  const handlePrintPDF = () => {
    const textareaContent = document.getElementById(
      "legal-comments-textarea"
    ).value;
    const doc = new jsPDF();
    doc.text(textareaContent, 10, 10);
    doc.save("LegalComments.pdf");
  };

  return (
    <div className="flex flex-col justify-between bg-gray-100">
      <div className="flex-grow flex items-center justify-center">
        <div className="p-6 max-w-2xl w-full mt-10 bg-white shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold mb-4 text-center">
            Legal Comments
          </h2>
          <textarea
            id="legal-comments-textarea"
            rows={8}
            className="w-full border p-3 rounded-md mb-6"
            placeholder="Write your legal comments here..."
          />

          <div className="flex justify-center space-x-4">
            <button
              onClick={handleExportToExcel}
              className="px-4 py-2 text-white rounded hover:opacity-90"
              style={{ backgroundColor: "#2B4B65" }}
            >
              Export to Excel
            </button>
            <button
              onClick={handlePrintPDF}
              className="px-4 py-2 text-white rounded hover:opacity-90"
              style={{ backgroundColor: "#2B4B65" }}
            >
              Print PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
