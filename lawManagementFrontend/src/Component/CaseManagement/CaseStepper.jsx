import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import CaseManagement from "../form/CaseManagement";

const CaseStepper = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState("Personal Information");
  const tabs = ["Personal Information", "Case Information", "Legal Comments"];

  useEffect(() => {
    if (step >= 1 && step <= tabs.length) {
      setActiveTab(tabs[step - 1]);
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-gray-100 py-6">
      {/* Breadcrumb Header */}
      <div className="px-6 mb-6 text-xl text-gray-300">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="cursor-pointer hover:underline text-black font-medium"
            onClick={() => navigate("/case-management")}
          >
            Case Management
          </span>
          <span className="mx-1">❯</span>
          <span
            className="cursor-pointer hover:underline text-black font-medium"
            onClick={() => navigate("/case-record")}
          >
            Case Record
          </span>
          {step >= 1 && step <= tabs.length && (
            <>
              <span className="mx-1">❯</span>
              <span className="text-black font-medium">
                {tabs[step - 1]}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="px-6">
        {activeTab === "Personal Information" && <CaseManagement />}
      </div>
      {error && <div className="text-red-500 mt-4 px-6">{error}</div>}
    </div>
  );
};

export default CaseStepper;
