import React, { useState } from "react";

const CaseLawSuggestionForm = ({ onAdd, onClose }) => {
  const [formData, setFormData] = useState({
    caseId: "",
    clientName: "",
    caseType: "",
    lawyerName: "",
    legalIssue: "",
    relevantActs: [],
    suggestedLaws: [],
    judgmentSummary: "",
    legalPrecedents: "",
    jurisdiction: "",
    caseStatus: "Ongoing",
    dateOfResearch: "",
    assignedBy: "",
    researcherNotes: "",
    tags: [],
    document: null,
  });

  const caseTypes = ["Civil", "Criminal", "Corporate", "Family", "Other"];
  const lawyers = ["John Doe", "Jane Smith", "Alex Turner"];
  const acts = ["IPC Section 420", "CRPC Section 197", "Constitution Article 21"];
  const jurisdictions = ["Supreme Court", "High Court", "District Court"];
  const statuses = ["Ongoing", "Closed", "Under Research"];
  const tagOptions = ["Urgent", "Reference", "Pending", "Reviewed"];

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleMultiSelect = (name, values) => {
    setFormData({ ...formData, [name]: values });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  const handleAddSuggestedLaw = (e) => {
    if (e.key === "Enter" && e.target.value) {
      setFormData({
        ...formData,
        suggestedLaws: [...formData.suggestedLaws, e.target.value],
      });
      e.target.value = "";
      e.preventDefault();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-6 bg-white shadow rounded-lg w-full"
    >
      <h2 className="text-xl font-semibold">Case Search</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Case ID</label>
          <input
            type="text"
            name="caseId"
            value={formData.caseId}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Client Name</label>
          <input
            type="text"
            name="clientName"
            value={formData.clientName}
            className="border rounded p-2 w-full bg-gray-100"
            readOnly
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Case Type</label>
          <select
            name="caseType"
            value={formData.caseType}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {caseTypes.map((type, i) => (
              <option key={i}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Lawyer Name</label>
          <select
            name="lawyerName"
            value={formData.lawyerName}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {lawyers.map((name, i) => (
              <option key={i}>{name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Legal Issue (NLP Extracted)</label>
          <input
            type="text"
            name="legalIssue"
            value={formData.legalIssue}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            readOnly
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Relevant Act/Section</label>
          <select
            multiple
            value={formData.relevantActs}
            onChange={(e) =>
              handleMultiSelect(
                "relevantActs",
                Array.from(e.target.selectedOptions, (option) => option.value)
              )
            }
            className="border rounded p-2 w-full h-32"
          >
            {acts.map((act, i) => (
              <option key={i}>{act}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Suggested Case Laws</label>
          <input
            type="text"
            onKeyDown={handleAddSuggestedLaw}
            placeholder="Press Enter to add each case"
            className="border rounded p-2 w-full"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.suggestedLaws.map((law, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-gray-200 rounded text-sm"
              >
                {law}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Judgment Summary</label>
          <textarea
            name="judgmentSummary"
            value={formData.judgmentSummary}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
            readOnly
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Legal Precedents Used</label>
          <textarea
            name="legalPrecedents"
            value={formData.legalPrecedents}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Jurisdiction</label>
          <select
            name="jurisdiction"
            value={formData.jurisdiction}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {jurisdictions.map((j, i) => (
              <option key={i}>{j}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Case Status</label>
          <select
            name="caseStatus"
            value={formData.caseStatus}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {statuses.map((status, i) => (
              <option key={i}>{status}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Date of Research</label>
          <input
            type="date"
            name="dateOfResearch"
            value={formData.dateOfResearch}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Assigned By</label>
          <select
            name="assignedBy"
            value={formData.assignedBy}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {lawyers.map((name, i) => (
              <option key={i}>{name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Researcher Notes</label>
          <textarea
            name="researcherNotes"
            value={formData.researcherNotes}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Tags</label>
          <select
            multiple
            value={formData.tags}
            onChange={(e) =>
              handleMultiSelect(
                "tags",
                Array.from(e.target.selectedOptions, (option) => option.value)
              )
            }
            className="border rounded p-2 w-full h-32"
          >
            {tagOptions.map((tag, i) => (
              <option key={i}>{tag}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Upload Document</label>
          <input
            type="file"
            name="document"
            onChange={handleChange}
            className="border rounded p-2 w-full"
          />
        </div>
      </div>

      <div className="flex space-x-4 pt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Submit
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

export default CaseLawSuggestionForm;
