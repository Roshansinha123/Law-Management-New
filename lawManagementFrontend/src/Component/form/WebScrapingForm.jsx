import React, { useState, useEffect } from "react";

const WebScrapingForm = ({ onAdd, onClose, preFilledData }) => {
  const [formData, setFormData] = useState({
    caseType: "",
    keywordsForScraping: "",
    scrapingSources: [],
    judgments: "", // auto-generated
    judgmentSummary: "", // auto-generated
    judgmentDate: "", // auto-generated
    jurisdiction: "", // auto-generated
    downloadLink: "",
  });

  const caseTypes = ["Civil", "Criminal", "Family", "Corporate", "Labor", "Tax"];
  const scrapingOptions = ["Google Scholar", "Judgment Database", "Court Website", "Legal Websites"];

  useEffect(() => {
    if (preFilledData) {
      setFormData((prevState) => ({
        ...prevState,
        judgments: preFilledData.judgments || "",
        judgmentSummary: preFilledData.judgmentSummary || "",
        judgmentDate: preFilledData.judgmentDate || "",
        jurisdiction: preFilledData.jurisdiction || "",
      }));
    }
  }, [preFilledData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prevState) => ({
        ...prevState,
        [name]: checked ? [...prevState[name], value] : prevState[name].filter((v) => v !== value),
      }));
    } else {
      setFormData((prevState) => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white shadow rounded-lg w-full">
      <h2 className="text-xl font-semibold">Web Scraping for Latest Judgments</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium mb-1">Case Type</label>
          <select
            name="caseType"
            value={formData.caseType}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            <option value="">Select Case Type</option>
            {caseTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Keywords for Scraping</label>
          <input
            type="text"
            name="keywordsForScraping"
            value={formData.keywordsForScraping}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            placeholder="Enter keywords"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Scraping Sources</label>
          <select
            multiple
            name="scrapingSources"
            value={formData.scrapingSources}
            onChange={handleChange}
            className="border rounded p-2 w-full h-32"
          >
            {scrapingOptions.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        {/* Auto-generated field */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Judgments</label>
          <textarea
            name="judgments"
            value={formData.judgments}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
            readOnly
          />
        </div>

        <div>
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

        {/* Auto-generated field */}
        <div>
          <label className="block text-sm font-medium mb-1">Judgment Date</label>
          <input
            type="date"
            name="judgmentDate"
            value={formData.judgmentDate}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            readOnly
          />
        </div>

        {/* Auto-generated field */}
        <div>
          <label className="block text-sm font-medium mb-1">Jurisdiction</label>
          <input
            type="text"
            name="jurisdiction"
            value={formData.jurisdiction}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            readOnly
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Download Link</label>
          <input
            type="url"
            name="downloadLink"
            value={formData.downloadLink}
            onChange={handleChange}
            className="border rounded p-2 w-full"
            placeholder="Enter download link"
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

export default WebScrapingForm;
