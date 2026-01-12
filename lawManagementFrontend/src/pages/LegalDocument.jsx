import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Documentdigitilization from "../Component/LegalDocument/Documentdigitilization";
import LegalSearch from "../Component/LegalDocument/LegalSearch";
import LegalE_Signature from "../Component/LegalDocument/LegalE-Signature";
import DocumentCategorization from "../Component/LegalDocument/DocumentCategorization";
import CompileCheck from "../Component/LegalDocument/ComplieCheck";

function LegalDocumentManagement() {
  const [activeForm, setActiveForm] = useState("documentsDigitilizations");
  const navigate = useNavigate();

  const handleFormChange = (formName) => {
    setActiveForm(formName);
  };

  const handlePrevious = () => {
    switch (activeForm) {
      case "legalSearch":
        setActiveForm("documentsDigitilizations");
        break;
      case "documentCategorization":
        setActiveForm("legalSearch");
        break;
      case "compileCheck":
        setActiveForm("documentCategorization");
        break;
      case "eSignature":
        setActiveForm("compileCheck");
        break;
      default:
        break;
    }
  };

  const handleNext = () => {
    switch (activeForm) {
      case "documentsDigitilizations":
        setActiveForm("legalSearch");
        break;
      case "legalSearch":
        setActiveForm("documentCategorization");
        break;
      case "documentCategorization":
        setActiveForm("compileCheck");
        break;
      case "compileCheck":
        setActiveForm("eSignature");
        break;
      default:
        break;
    }
  };

  const renderActiveForm = () => {
    switch (activeForm) {
      case "documentsDigitilizations":
        return <Documentdigitilization onNext={handleNext} />;
      case "legalSearch":
        return <LegalSearch onPrevious={handlePrevious} onNext={handleNext} />;
      case "eSignature":
        return <LegalE_Signature onPrevious={handlePrevious} />;
      case "documentCategorization":
        return (
          <DocumentCategorization
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        );
      case "compileCheck":
        return <CompileCheck onPrevious={handlePrevious} onNext={handleNext} />;
      default:
        return <Documentdigitilization onNext={handleNext} />;
    }
  };

  const getFormTitle = () => {
    switch (activeForm) {
      case "documentsDigitilizations":
        return "Document Digitization & Search";
      case "legalSearch":
        return "Legal Search & Case Law Recommendation";
      case "eSignature":
        return "E-Signature Verification & Fraud Detection";
      case "documentCategorization":
        return "Document Categorization & Auto Tags";
      case "compileCheck":
        return "Compliance Check & Document Validation";
      default:
        return "Document Digitization & Search";
    }
  };

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Top breadcrumb */}
      <div className="text-[#080808] p-4">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate(-1)}
            className="text-xl text-[#080808] font-medium hover:underline"
          >
            Legal Document Management
          </button>
          <span className="text-xl">&nbsp;❯&nbsp;</span>
          <span className="text-base font-medium">{getFormTitle()}</span>
        </div>
      </div>

      {/* Full-width layout without scroll */}
      <div className="px-4 w-full">
        <div className="bg-gray-100 rounded shadow-sm w-full">
          {/* Tabs (1 line, scroll hidden) */}
          <div className="flex flex-nowrap overflow-x-auto scrollbar-hide gap-3 mb-6 px-2 py-3">
            {[
              {
                key: "documentsDigitilizations",
                label: "Documents Digitization & Search",
              },
              {
                key: "legalSearch",
                label: "Legal Search & Case Law Recommendation",
              },
              {
                key: "documentCategorization",
                label: "Document Categorization & Auto Tags",
              },
              {
                key: "compileCheck",
                label: "Compliance Check & Document Validation",
              },
              {
                key: "eSignature",
                label: "E-Signature Verification & Fraud Detection",
              },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => handleFormChange(key)}
                className={`px-4 py-2 text-sm rounded-md border transition whitespace-nowrap
                  ${
                    activeForm === key
                      ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
                  }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Active Form */}
          <div className="p-4 w-full">{renderActiveForm()}</div>
        </div>
      </div>
    </div>
  );
}

export default LegalDocumentManagement;
