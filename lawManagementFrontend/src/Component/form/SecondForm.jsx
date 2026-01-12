import { Field } from "formik";
import { useState } from "react";

const SecondForm = ({ prevStep, nextStep, setFieldValue, closeForm }) => {
  const [files, setFiles] = useState([]);
  const [showLegalHistory, setShowLegalHistory] = useState(false);

  const handleFileChange = (event) => {
    const uploadedFiles = Array.from(event.target.files);
    setFiles(uploadedFiles);
    setFieldValue("legalDocuments", uploadedFiles);
  };

  return (
    <div className="relative min-h-screen bg-gray-500 text-white p-6 sm:p-8 md:p-10 rounded-lg shadow-lg">
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-red-500 transition-all"
        onClick={closeForm}
      >
        ❌
      </button>
      
      <h2 className="text-2xl font-bold mb-6 text-center text-white-400">
        Residential Information & Legal History
      </h2>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-blue-300">Residential Information</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          <Field name="country" placeholder="Country" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="state" placeholder="State" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="city" placeholder="City" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="ward" placeholder="Ward" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="location" placeholder="Location" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="postalCode" placeholder="Postal Code" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          <Field name="postalAddress" placeholder="Postal Address" className="p-3 bg-gray-700 rounded-md w-full col-span-1 sm:col-span-2 text-white" />
        </div>
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-red-400">Legal History Details</h3>

        <div className="p-4 bg-gray-700 rounded-lg text-center mt-4">
          <label className="text-gray-300">Do you have any past cases?</label>
          <div className="mt-3 flex justify-center gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="legalHistory"
                value="no"
                checked={!showLegalHistory}
                onChange={() => setShowLegalHistory(false)}
              />
              No
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="legalHistory"
                value="yes"
                checked={showLegalHistory}
                onChange={() => setShowLegalHistory(true)}
              />
              Yes
            </label>
          </div>
        </div>

        {showLegalHistory && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <Field name="caseNumber" placeholder="Case/FIR Number" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="caseTitle" placeholder="Case Title" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="caseType" placeholder="Case Type" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="courtName" placeholder="Court Name" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="filingDate" type="date" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="opposingParty" placeholder="Opposing Party Name" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="lawyerName" placeholder="Lawyer's Name & Firm" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          </div>
        )}
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-yellow-400">Upload Legal Documents</h3>
        <input
          type="file"
          multiple
          className="mt-2 p-3 bg-gray-700 rounded-md w-full text-white"
          onChange={handleFileChange}
        />

        {files.length > 0 && (
          <div className="mt-3 p-3 bg-gray-700 rounded-md">
            <h4 className="text-white">Uploaded Files:</h4>
            <ul className="list-disc pl-5 text-gray-300">
              {files.map((file, index) => (
                <li key={index}>{file.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-green-400">Case Summaries</h3>
        <Field
          as="textarea"
          name="caseSummaries"
          placeholder="Write case details..."
          className="p-3 bg-gray-700 rounded-md w-full h-24 text-white"
        />
      </div>

      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-md transition-all duration-200"
        >
          Back
        </button>
        <button
          type="button"
          onClick={nextStep}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-md transition-all duration-200"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default SecondForm;
