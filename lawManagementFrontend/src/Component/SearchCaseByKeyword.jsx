import React from "react";
import { useNavigate } from "react-router-dom";

const SearchCaseByKeyword = () => {
  const navigate = useNavigate();
  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto text-sm">
      <div className="mb-6">
        <h1 className="text-gray-700 font-semibold text-xl">
          <button className="text-2xl font-bold">&larr;</button>
          Legal Research & Case Law Reference ▲ Search Case By Keyword
        </h1>
      </div>
      <div className="flex flex-wrap gap-4 mb-6">
        <button className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100 transition">
          AI-Powered Case Law Suggestions
        </button>
        <button className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100 transition">
          Web Scraping For Latest Judgments
        </button>
        <button className="bg-[#2B4B65] text-white px-4 py-2 rounded-md hover:bg-[#202f3d] transition">
          Search Case By Keyword
        </button>
      </div>

      {/* Court Name, Year Range, Judge Name */}

      <div className="grid grid-cols-1 w-[40vw] gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Court Name
          </label>
          <select className="w-full border rounded px-3 py-2 text-sm bg-white">
            <option>Select</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year Range
          </label>
          <div className="relative">
            <input
              type="text"
              defaultValue="2025-2026"
              placeholder="Enter Year Range"
              className="w-full border rounded px-3 py-2 text-sm pr-10 bg-white"
            />
            <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              📅
            </span>
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Judge Name
          </label>
          <input
            type="text"
            placeholder="Enter Judge Name"
            className="w-full border rounded px-3 py-2 text-sm bg-white"
          />
        </div>
      </div>

      {/* Suggested Cases */}
      <div className="mb-6">
        <label className="block mb-1 font-medium">Suggeste Case</label>
        <textarea
          rows={5}
          className="w-full border bg-white border-gray-300 rounded-md p-3"
          placeholder="Judgment summary text here..."
          defaultValue={`At vero eos et accusamus et iusto odio dignissimos ducimus...`}
        />
      </div>

      {/* Legal Summary */}
      <div className="mb-6">
        <label className="block mb-1 font-medium">Leagl Summary</label>
        <textarea
          rows={5}
          className="w-full border bg-white border-gray-300 rounded-md p-3"
          placeholder="Judgment summary text here..."
          defaultValue={`At vero eos et accusamus et iusto odio dignissimos ducimus...`}
        />
      </div>

      {/* Tags */}
      <div>
        <label className="block mb-1 font-medium">Tags</label>
        <div className="flex flex-wrap gap-2 mt-2">
          {["Legal", "CaseLaw", "Court", "Sections"].map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md border border-gray-300 flex items-center gap-1"
            >
              {tag}
              <button
                className="text-gray-800 text-2xl"
                aria-label={`Remove ${tag}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>
      <div className="flex justify-center gap-4 mt-40">
        <button
          className="border border-gray-400 px-8 py-2 rounded-md hover:bg-white transition"
          onClick={() => navigate("/web-scraping-page")}
        >
          Previous
        </button>
        <button className="bg-[#2B4B65] text-white px-8 py-2 rounded-md hover:bg-[#202f3d] transition">
          Save
        </button>
      </div>
    </div>
  );
};

export default SearchCaseByKeyword;
