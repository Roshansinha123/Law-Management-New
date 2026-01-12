import React, { useState } from "react";

const AddComplianceForm = ({ onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    caseId: "",
    documentType: "",
    lawyerAssigned: "",
    uploadedDocument: null,
    issueDetected: [],
    aiComplianceStatus: "",
    mandatoryClauseCheck: "",
    legalRecommendation: "",
    notificationSent: "No",
    notificationDateTime: "",
  });

  const caseOptions = ["CASE-1001", "CASE-1002", "CASE-1003"];
  const documentTypes = ["Contract", "Agreement", "Policy"];
  const issueOptions = ["Missing Signature", "Incorrect Clause", "Incomplete Document"];
  const lawyers = ["John Doe", "Jane Smith", "Michael Johnson"];
  const complianceStatusOptions = ["Yes", "No"];
  const clauseCheckOptions = ["Yes", "No"];
  const recommendationOptions = [
    "Compliant",
    "Review Required",
    "Further Review Needed",
    "Major Revisions Needed",
    "Legal Assistance Advised",
    "Approved",
    "Critical Review Required"
  ];

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;

    if (type === "file") {
      setFormData((prev) => ({ ...prev, uploadedDocument: files[0] }));
    } else if (e.target.multiple) {
      const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
      setFormData((prev) => ({ ...prev, [name]: selected }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAdd) {
      onAdd(formData);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 bg-white shadow rounded-lg"
    >
      <h2 className="text-xl font-semibold">Add New Compliance</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <select
          name="caseId"
          value={formData.caseId}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">Select Case</option>
          {caseOptions.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          name="documentType"
          value={formData.documentType}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">Select Document Type</option>
          {documentTypes.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>

        <select
          name="lawyerAssigned"
          value={formData.lawyerAssigned}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">Select Lawyer</option>
          {lawyers.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <input
          type="file"
          name="uploadedDocument"
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          accept=".pdf,.docx"
        />

        <select
          multiple
          name="issueDetected"
          value={formData.issueDetected}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full h-32"
        >
          {issueOptions.map((issue) => (
            <option key={issue} value={issue}>
              {issue}
            </option>
          ))}
        </select>

        <select
          name="aiComplianceStatus"
          value={formData.aiComplianceStatus}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">AI Compliance Status</option>
          {complianceStatusOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select
          name="mandatoryClauseCheck"
          value={formData.mandatoryClauseCheck}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">Mandatory Clause Check</option>
          {clauseCheckOptions.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          name="legalRecommendation"
          value={formData.legalRecommendation}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        >
          <option value="">Legal Recommendation</option>
          {recommendationOptions.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>

        <select
          name="notificationSent"
          value={formData.notificationSent}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
        >
          <option value="Yes">Notification Sent</option>
          <option value="No">Not Sent</option>
        </select>

        <input
          type="datetime-local"
          name="notificationDateTime"
          value={formData.notificationDateTime}
          onChange={handleChange}
          className="border rounded p-2 text-sm w-full"
          required
        />
      </div>

      <div className="flex space-x-4 mt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Compliance
        </button>
        <button
          type="button"
          onClick={onClose}
          className="bg-gray-300 text-gray-800 px-4 py-2 rounded hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddComplianceForm;
