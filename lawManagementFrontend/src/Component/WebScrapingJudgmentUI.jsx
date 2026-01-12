import React from "react";
import { useNavigate } from "react-router-dom";

const WebScrapingJudgmentUI = () => {
     const navigate = useNavigate()
  return (
    <div className="p-6 md:p-10 x-auto space-y-6">
      {/* Header & Buttons */}
      <div className="mb-6">
        <h1 className="text-gray-700 font-semibold text-xl">
          <button className="text-2xl font-bold">&larr;</button>
          Legal Research & Case Law Reference ▲ Web Scraping For Latest
          Judgments
        </h1>
      </div>
      <div className="flex flex-wrap gap-4 mb-6">
        <button className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100 transition">
          AI-Powered Case Law Suggestions
        </button>
        <button className="bg-[#2B4B65] text-white px-4 py-2 rounded-md hover:bg-[#202f3d] transition">
          Web Scraping For Latest Judgments
        </button>
        <button className="border border-gray-400 px-4 py-2 rounded-md hover:bg-gray-100 transition">
          Search Case By Keyword
        </button>
      </div>

      {/* Form Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Case Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Case Type
          </label>
          <select className="w-full border rounded bg-white px-3 py-2 text-sm ">
            <option>Case Type</option>
            <option>Civil Case</option>
            <option>Property</option>
            <option>Domestic</option>
            <option>Criminal Case</option>
          </select>
        </div>
        <br />

        {/* Keywords for Scraping */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Keywords For Scraping
          </label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2 text-sm bg-white"
            placeholder="Enter Keywords"
          />
        </div>
        <br />

        {/* Scraping Sources */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Scraping Sources
          </label>
          <select className="w-full border rounded px-3 py-2 text-sm bg-white">
            <option>Select</option>
            <option>Select</option>
            <option>Select</option>
            <option>Select</option>
          </select>
        </div>
      </div>

      {/* Judgment */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Judgment
        </label>
        <textarea
          rows={4}
          className="w-full border rounded px-3 py-2 text-sm bg-white"
          placeholder="Enter Judgement"
          defaultValue="At vero eos et accusamus et iusto odio dignissimos..."
        />
      </div>

      {/* Judgment Summary */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Judgment Summary
        </label>
        <textarea
          rows={4}
          className="w-full border rounded px-3 py-2 text-sm bg-white"
          placeholder="Enter Judgement Summary"
          defaultValue="At vero eos et accusamus et iusto odio dignissimos..."
        />
      </div>

      {/* Date, Jurisdiction, Download Link */}
      <div className="grid grid-cols-1 gap-6 w-[38vw]">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Judgement Date
          </label>
          <input
            type="date"
            className="w-full border rounded px-3 py-2 text-sm bg-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Jurisdiction
          </label>
          <input
            type="text"
            placeholder="Enter Jurisdiction Name"
            className="w-full border rounded px-3 py-2 text-sm bg-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Download Link
          </label>
          <input
            type="text"
            defaultValue="www.google.com"
            className="w-full border rounded px-3 py-2 text-sm bg-white"
          />
        </div>
      </div>
      <div className="flex justify-center gap-4 mt-40">
        <button className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border px-8 py-2 rounded-md  transition" 
        onClick={() => navigate("/legal-case-search")}
          >
            Previous

          </button>
          <button className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border px-8 py-2 rounded-md transition">
            Save
          </button>
          <button className="bg-white hover:bg-[#2B4B65] hover:text-white text-[2B4B65] border  px-8 py-2 rounded-md  transition" 
          onClick={() => navigate("/search-case-by-keyword")}>
            Next

          </button>
        </div>
    </div>
  );
};

export default WebScrapingJudgmentUI;
