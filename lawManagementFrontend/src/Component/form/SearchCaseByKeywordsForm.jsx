import React, { useState } from "react";

const SearchCaseByKeywordsForm = ({ onSearch, onClose }) => {
  const [formData, setFormData] = useState({
    courtName: "",
    yearRangeFrom: "",
    yearRangeTo: "",
    judgeName: "",
    legalIssue: "",
    suggestedCases: [],
    legalCommentary: "",
    tags: [],
  });

  const courtNames = ["Supreme Court", "High Court", "District Court"];
  const tagOptions = ["Urgent", "Reference", "Pending", "Reviewed"];

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === "file") {
      setFormData({ ...formData, [name]: e.target.files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleMultiSelect = (name, values) => {
    setFormData({ ...formData, [name]: values });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(formData);
    onClose();
  };

  const handleAddSuggestedCase = (e) => {
    if (e.key === "Enter" && e.target.value) {
      setFormData({
        ...formData,
        suggestedCases: [...formData.suggestedCases, e.target.value],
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
      <h2 className="text-xl font-semibold">Search Case by Keywords</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <div>
          <label className="block text-sm font-medium mb-1">Court Name</label>
          <select
            name="courtName"
            value={formData.courtName}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          >
            {courtNames.map((name, i) => (
              <option key={i}>{name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Year Range (From-To)</label>
          <div className="flex space-x-4">
            <input
              type="number"
              name="yearRangeFrom"
              value={formData.yearRangeFrom}
              onChange={handleChange}
              placeholder="From"
              className="border rounded p-2 w-1/2"
            />
            <input
              type="number"
              name="yearRangeTo"
              value={formData.yearRangeTo}
              onChange={handleChange}
              placeholder="To"
              className="border rounded p-2 w-1/2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Judge Name</label>
          <input
            type="text"
            name="judgeName"
            value={formData.judgeName}
            onChange={handleChange}
            className="border rounded p-2 w-full"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Legal Issue</label>
          <textarea
            name="legalIssue"
            value={formData.legalIssue}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Suggested Cases</label>
          <input
            type="text"
            onKeyDown={handleAddSuggestedCase}
            placeholder="Press Enter to add each case"
            className="border rounded p-2 w-full"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.suggestedCases.map((caseItem, i) => (
              <span
                key={i}
                className="px-2 py-1 bg-gray-200 rounded text-sm"
              >
                {caseItem}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Legal Commentary</label>
          <textarea
            name="legalCommentary"
            value={formData.legalCommentary}
            onChange={handleChange}
            rows="3"
            className="border rounded p-2 w-full"
            readOnly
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
      </div>

      <div className="flex space-x-4 pt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Search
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

export default SearchCaseByKeywordsForm;
