import React, { useState, useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const CaseFormStandalone = ({ initialValues, onSubmit, onCancel }) => {
  const formik = useFormik({
    initialValues: initialValues || {
      client_name: "",
      case_number: "",
      case_title: "",
      case_type: "",
      court_name: "",
      filing_date: "",
      opposing_party_name: "",
      lawyers_name_firm: "",
      legal_document_file: null,
      case_summaries: "",
      current_status: "",
      final_judgment_date: "",
      remarks: "",
    },
    validationSchema: Yup.object({
      client_name: Yup.string().required("Client Name is required"),
      case_number: Yup.string().required("Case Number is required"),
      case_title: Yup.string().required("Case Title is required"),
      case_type: Yup.string().required("Case Type is required"),
      court_name: Yup.string().required("Court Name is required"),
      filing_date: Yup.string().required("Filing Date is required"),
      opposing_party_name: Yup.string().required("Opposing Party is required"),
      lawyers_name_firm: Yup.string().required("Lawyer's Name/Firm is required"),
      legal_document_file: Yup.mixed().nullable(),
      case_summaries: Yup.string().required("Case Summary is required"),
      current_status: Yup.string().required("Current Status is required"),
      final_judgment_date: Yup.string().required("Final Judgment Date is required"),
      remarks: Yup.string().required("Remarks are required"),
    }),
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  return (
    <div className="w-full max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <form onSubmit={formik.handleSubmit}>
        {/* Client Name */}
        <div className="mb-4">
          <label htmlFor="client_name" className="block text-sm font-medium">
            Client Name
          </label>
          <input
            id="client_name"
            type="text"
            {...formik.getFieldProps("client_name")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.client_name && formik.errors.client_name && (
            <div className="text-red-500 text-sm">{formik.errors.client_name}</div>
          )}
        </div>

        {/* Case Number */}
        <div className="mb-4">
          <label htmlFor="case_number" className="block text-sm font-medium">
            Case Number
          </label>
          <input
            id="case_number"
            type="text"
            {...formik.getFieldProps("case_number")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.case_number && formik.errors.case_number && (
            <div className="text-red-500 text-sm">{formik.errors.case_number}</div>
          )}
        </div>

        {/* Case Title */}
        <div className="mb-4">
          <label htmlFor="case_title" className="block text-sm font-medium">
            Case Title
          </label>
          <input
            id="case_title"
            type="text"
            {...formik.getFieldProps("case_title")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.case_title && formik.errors.case_title && (
            <div className="text-red-500 text-sm">{formik.errors.case_title}</div>
          )}
        </div>

        {/* Case Type */}
        <div className="mb-4">
          <label htmlFor="case_type" className="block text-sm font-medium">
            Case Type
          </label>
          <input
            id="case_type"
            type="text"
            {...formik.getFieldProps("case_type")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.case_type && formik.errors.case_type && (
            <div className="text-red-500 text-sm">{formik.errors.case_type}</div>
          )}
        </div>

        {/* Court Name */}
        <div className="mb-4">
          <label htmlFor="court_name" className="block text-sm font-medium">
            Court Name
          </label>
          <input
            id="court_name"
            type="text"
            {...formik.getFieldProps("court_name")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.court_name && formik.errors.court_name && (
            <div className="text-red-500 text-sm">{formik.errors.court_name}</div>
          )}
        </div>

        {/* Filing Date */}
        <div className="mb-4">
          <label htmlFor="filing_date" className="block text-sm font-medium">
            Filing Date
          </label>
          <input
            id="filing_date"
            type="date"
            {...formik.getFieldProps("filing_date")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.filing_date && formik.errors.filing_date && (
            <div className="text-red-500 text-sm">{formik.errors.filing_date}</div>
          )}
        </div>

        {/* Opposing Party Name */}
        <div className="mb-4">
          <label htmlFor="opposing_party_name" className="block text-sm font-medium">
            Opposing Party Name
          </label>
          <input
            id="opposing_party_name"
            type="text"
            {...formik.getFieldProps("opposing_party_name")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.opposing_party_name && formik.errors.opposing_party_name && (
            <div className="text-red-500 text-sm">{formik.errors.opposing_party_name}</div>
          )}
        </div>

        {/* Lawyer's Name/Firm */}
        <div className="mb-4">
          <label htmlFor="lawyers_name_firm" className="block text-sm font-medium">
            Lawyer's Name/Firm
          </label>
          <input
            id="lawyers_name_firm"
            type="text"
            {...formik.getFieldProps("lawyers_name_firm")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.lawyers_name_firm && formik.errors.lawyers_name_firm && (
            <div className="text-red-500 text-sm">{formik.errors.lawyers_name_firm}</div>
          )}
        </div>

        {/* Legal Document File */}
        <div className="mb-4">
          <label htmlFor="legal_document_file" className="block text-sm font-medium">
            Legal Document File
          </label>
          <input
            id="legal_document_file"
            type="file"
            {...formik.getFieldProps("legal_document_file")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.legal_document_file && formik.errors.legal_document_file && (
            <div className="text-red-500 text-sm">{formik.errors.legal_document_file}</div>
          )}
        </div>

        {/* Case Summaries */}
        <div className="mb-4">
          <label htmlFor="case_summaries" className="block text-sm font-medium">
            Case Summary
          </label>
          <textarea
            id="case_summaries"
            {...formik.getFieldProps("case_summaries")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.case_summaries && formik.errors.case_summaries && (
            <div className="text-red-500 text-sm">{formik.errors.case_summaries}</div>
          )}
        </div>

        {/* Current Status */}
        <div className="mb-4">
          <label htmlFor="current_status" className="block text-sm font-medium">
            Current Status
          </label>
          <input
            id="current_status"
            type="text"
            {...formik.getFieldProps("current_status")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.current_status && formik.errors.current_status && (
            <div className="text-red-500 text-sm">{formik.errors.current_status}</div>
          )}
        </div>

        {/* Final Judgment Date */}
        <div className="mb-4">
          <label htmlFor="final_judgment_date" className="block text-sm font-medium">
            Final Judgment Date
          </label>
          <input
            id="final_judgment_date"
            type="date"
            {...formik.getFieldProps("final_judgment_date")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.final_judgment_date && formik.errors.final_judgment_date && (
            <div className="text-red-500 text-sm">{formik.errors.final_judgment_date}</div>
          )}
        </div>

        {/* Remarks */}
        <div className="mb-4">
          <label htmlFor="remarks" className="block text-sm font-medium">
            Remarks
          </label>
          <textarea
            id="remarks"
            {...formik.getFieldProps("remarks")}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formik.touched.remarks && formik.errors.remarks && (
            <div className="text-red-500 text-sm">{formik.errors.remarks}</div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end mt-4">
          <button
            type="button"
            onClick={onCancel}
            className="mr-2 px-4 py-2 bg-gray-500 text-white rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
};

export default CaseFormStandalone;
