import React from 'react';

const CountrySpecificLegalSystemCustomization = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Court & Jurisdiction Selection</h1>
      
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Multi-Jurisdictional Filing Support</h2>
        
        <form className="space-y-4">
          {/* Case ID */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Case ID</label>
            <div className="w-[437px] text-gray-800">01234</div>
          </div>

          {/* Country */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Country</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Law Domain */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Law Domain</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Law Reference Title */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Law Reference Title</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Law Reference Details */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Law Reference Details</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Relevant Section */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Relevant Section</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Case Title */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Case Title</label>
            <div className="w-[437px] flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
              <label className="inline-flex items-center">
                <input type="checkbox" className="form-checkbox h-4 w-4 text-blue-600" />
                <span className="ml-2 text-gray-700"></span>
              </label>
            </div>
          </div>

          {/* Previous Order Summary */}
          <div className="flex items-start gap-x-2">
            <label className="w-1/7 font-medium pt-2">Previous Order Summary</label>
            <textarea
              className="w-[437px] h-32 border border-[#E5E5E5] bg-[#FFFFFF] rounded-[10px] px-[15px] py-[10px]"
              defaultValue="At zero eos et accusamus et lusto odio dignissimos ducimus qui blanditis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitis animi, id est laborum et dolorum fuga. Et lacrum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cunque nihil impedit quo minus id quod maxime placcat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officilis debitis aut refitaque earum rerum hic tenetur a sapiente defectus, ut..."
            />
          </div>

          <div className="border-t border-gray-200 my-4"></div>

          {/* Created At */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Created At</label>
            <div className="w-[437px] text-gray-800">dd/mm/yy</div>
          </div>

          {/* Updated At */}
          <div className="flex items-center gap-1">
            <label className="w-1/7 font-medium">Updated At</label>
            <div className="w-[437px] text-gray-800">dd/mm/yy</div>
          </div>

          <div className="border-t border-gray-200 my-4"></div>

          {/* Buttons */}
          <div className="flex justify-center gap-4 mt-6">
            <button
              type="button"
              className="bg-[#2B4B65] text-white px-6 py-2 rounded-md hover:bg-[#1D3A4F] transition"
            >
              Save
            </button>
            <button 
              type="button" 
              className="border border-gray-300 px-6 py-2 rounded-md hover:bg-gray-50 transition"
            >
              Back
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default CountrySpecificLegalSystemCustomization;