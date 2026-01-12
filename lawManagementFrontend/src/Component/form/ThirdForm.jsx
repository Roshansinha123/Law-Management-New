import { useState } from "react";
import { Field } from "formik";

const ThirdForm = ({ prevStep, closeForm }) => {
  const [hasCriminalRecord, setHasCriminalRecord] = useState(false);

  return (
    <div className="relative min-h-screen bg-gray-500 text-white p-6 sm:p-8 md:p-10 rounded-lg shadow-lg">
      {/* Close Button */}
      <button
        className="absolute top-4 right-4 text-white text-2xl font-bold hover:text-red-500 transition-all"
        onClick={closeForm}
      >
        ❌
      </button>

      <h2 className="text-2xl font-bold mb-6 text-center text-white-400">Criminal Records</h2>

      {/* Criminal Record Section */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-red-300">Criminal Records</h3>
        <div className="flex gap-6 mt-4">
          <label className={`flex items-center gap-2 cursor-pointer p-4 border rounded-lg transition-all duration-200 ${hasCriminalRecord ? "border-red-500 bg-red-100 shadow-md text-black" : "border-gray-300 bg-gray-800 text-white"}`}>
            <Field
              type="radio"
              name="hasCriminalRecord"
              value="yes"
              onChange={() => setHasCriminalRecord(true)}
              className="hidden"
            />
            ✅ Yes
          </label>

          <label className={`flex items-center gap-2 cursor-pointer p-4 border rounded-lg transition-all duration-200 ${!hasCriminalRecord ? "border-green-500 bg-green-100 shadow-md text-black" : "border-gray-300 bg-gray-800 text-white"}`}>
            <Field
              type="radio"
              name="hasCriminalRecord"
              value="no"
              onChange={() => setHasCriminalRecord(false)}
              className="hidden"
            />
            ❌ No
          </label>
        </div>
        {hasCriminalRecord && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <Field name="caseId" placeholder="Case ID" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="offense" placeholder="Offense" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="arrestDate" type="date" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="court" placeholder="Court" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="currentStatus" placeholder="Current Status" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="opponentName" placeholder="Opponent Name" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field name="previousLawyers" placeholder="Previous Lawyers" className="p-3 bg-gray-700 rounded-md w-full text-white" />
            <Field as="textarea" name="caseSummariesCriminal" placeholder="Case Summaries" className="p-3 bg-gray-700 rounded-md w-full h-24 text-white" />
            <Field name="documentUpload" type="file" className="p-3 bg-gray-700 rounded-md w-full text-white" />
          </div>
        )}
      </div>

      {/* Terms of Engagement */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-yellow-400">Terms of Engagement</h3>
        <Field as="textarea" name="specificAssignment" placeholder="Full Description of Case" className="p-3 bg-gray-700 rounded-md w-full text-white mt-4 h-48" />
        <Field name="engagementPeriod" placeholder="Period of Engagement (Start - End)" className="p-3 bg-gray-700 rounded-md w-full text-white mt-4" />
      </div>

      {/* Payment Agreement */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-green-400">Payment Agreement</h3>
        <Field
          as="textarea"
          name="paymentAgreement"
          placeholder="Fees structure and payment agreement details..."
          className="p-3 bg-gray-700 rounded-md w-full h-24 text-white mt-4"
        />
      </div>

      {/* Status Selection */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-white">Status</h3>
        <Field as="select" name="status" className="p-3 bg-gray-700 rounded-md w-full text-white mt-4">
          <option value="">Select Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Closed">Closed</option>
          <option value="Expired">Expired</option>
          <option value="Terminated">Terminated</option>
        </Field>
      </div>

      {/* Legal Practice Selection */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-lg font-semibold text-white">Legal Practice</h3>
        <Field as="select" name="legalPractice" className="p-3 bg-gray-700 rounded-md w-full text-white mt-4">
          <option value="">Select Legal Practice</option>
          <option value="Criminal">Criminal</option>
          <option value="Family Law">Family Law</option>
          <option value="Intellectual Property Law">Intellectual Property Law</option>
          <option value="Dispute Resolution">Dispute Resolution</option>
          <option value="Labor Law">Labor Law</option>
          <option value="Corporate Law">Corporate Law</option>
          <option value="Civil and Political Rights Law">Civil and Political Rights Law</option>
          <option value="Environmental Law">Environmental Law</option>
          <option value="Immigration Law">Immigration Law</option>
        </Field>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-6">
        <button
          type="button"
          onClick={prevStep}
          className="bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 px-6 rounded-md transition-all duration-200"
        >
          Back
        </button>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-md transition-all duration-200"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default ThirdForm;
