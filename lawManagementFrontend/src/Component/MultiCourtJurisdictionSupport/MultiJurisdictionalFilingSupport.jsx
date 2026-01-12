import React from "react";

const MultiJurisdictionalFilingSupport = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Court & Jurisdiction Selection
      </h1>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Multi-Jurisdictional Filing Support
        </h2>

        

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Case ID */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Case ID
            </label>
            <input
              type="text"
              value="01234"
              readOnly
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
            />
          </div>

          {/* Case Title */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Case Title
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter case title"
            />
          </div>

          {/* Case Type */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Case Type
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter case type"
            />
          </div>

          {/* Client Name */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Client Name
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter client name"
            />
          </div>

          {/* Main Lawyer */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Main Lawyer
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter main lawyer"
            />
          </div>

          {/* Status */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Status
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter status"
            />
          </div>

          {/* Created at */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Created at
            </label>
            <input
              type="text"
              value="dd/mm/yy"
              readOnly
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
            />
          </div>

          {/* Last Updated At */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Last Updated At
            </label>
            <input
              type="text"
              value="dd/mm/yy"
              readOnly
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
            />
          </div>

          {/* Country */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Country
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter country"
            />
          </div>

          {/* Court Name */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Court Name
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter court name"
            />
          </div>

          {/* Court Level */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Court Level
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter court level"
            />
          </div>

          {/* Case Number */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Case Number
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter case number"
            />
          </div>

          {/* Status (second one) */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Status
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter status"
            />
          </div>

          {/* Next Hearing */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Next Hearing
            </label>
            <input
              type="text"
              value="dd/mm/yy"
              readOnly
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
            />
          </div>

          {/* Assigned Lawyer */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Assigned Lawyer
            </label>
            <input
              type="text"
              className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
              placeholder="Enter assigned lawyer"
            />
          </div>
        </div>
      </section>

      {/* Previous Order Summary */}
      <section className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-2">
          Previous Order Summary
        </h3>
        <div className="text-gray-600 text-sm">
          At verb eos et accusamus et lusto odio dignissimos ducimus qui
          blanditis praesentium voluptatum deleniti atque corrupti quos dolores
          et quas molestias excepturi sint occaecat cupiditate non provident,
          similique sunt in culpa qui officia deserum mollita animi, id est
          laborum et dolorum fuga. Et harum quiden retum facilis est et expedita
          distinctio. Nam libero tempore, cum soluta nobis est eligendi optio
          cumque nihil impedit quo minus id quod maxime placeat facere possimus,
          omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
          autem quibuadam et aut officils debilis aut renfaque earum rerum hic
          tenetur a sapiente defectus, ut{" "}
          <a href="#" className="text-blue-500 hover:underline">
            see more...
          </a>
        </div>
      </section>

      <div className="border-t border-gray-200 my-4"></div>

      {/* Judgment Date */}
      <div className="flex flex-col mb-4">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Judgment Date
        </label>
        <input
          type="text"
          value="dd/mm/yy"
          readOnly
          className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
        />
      </div>

      {/* AI Notes */}
      <section className="mb-6">
        <h3 className="text-md font-semibold text-gray-700 mb-2">AI Notes</h3>
        <div className="text-gray-600 text-sm">
          At verb eos et accusamus et lusto odio dignissimos ducimus qui
          blanditis praesentium voluptatum deleniti atque corrupti quos dolores
          et quas molestias excepturi sint occaecat cupiditate non provident,
          similique sunt in culpa qui officia deserum mollita animi, id est
          laborum et dolorum fuga. Et harum quiden retum facilis est et expedita
          distinctio. Nam libero tempore, cum soluta nobis est eligendi optio
          cumque nihil impedit quo minus id quod maxime placeat facere possimus,
          omnis voluptas assumenda est, omnis dolor repellendus. Temporibus
          autem quibuadam et aut officils debilis aut renfaque earum rerum hic
          tenetur a sapiente defectus, ut{" "}
          <a href="#" className="text-blue-500 hover:underline">
            see more...
          </a>
        </div>
      </section>

      {/* Updated At */}
      <div className="flex flex-col mb-6">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Updated At
        </label>
        <input
          type="text"
          value="dd/mm/yy"
          readOnly
          className="w-[437px] h-[50px] rounded-[10px] border border-gray-300 px-[15px] py-[10px]"
        />
      </div>

      {/* Buttons */}
      <div className="flex justify-end space-x-4">
        <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">
          Back
        </button>
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Save
        </button>
      </div>
    </div>
  );
};

export default MultiJurisdictionalFilingSupport;
