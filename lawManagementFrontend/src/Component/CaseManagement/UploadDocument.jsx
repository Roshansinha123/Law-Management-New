import React, { useState } from "react";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { prevStep } from "../../features/form/formSlice";
import { useSelector } from "react-redux";
import axios from "axios";

const UploadDocument = () => {
  const [documents, setDocuments] = useState([]);
  const caseData = useSelector((state) => state.form.step1Data);
  const [formData, setFormData] = useState({
    documentName: "",
    documentType: "Type 1",
    file: null,
    uploadedBy: "",
    accessPermission: "Lawyer Only",
    documentStatus: "Pending Review",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleUpload = () => {
    if (!formData.documentName || !formData.file || !formData.uploadedBy) {
      alert("Please fill all required fields.");
      return;
    }

    const newDoc = {
      ...formData,
      uploadDate: format(new Date(), "dd/MM/yyyy HH:mm"),
      fileUrl: URL.createObjectURL(formData.file),
    };

    setDocuments((prev) => [...prev, newDoc]);

    setFormData({
      documentName: "",
      documentType: "Type 1",
      file: null,
      uploadedBy: "",
      accessPermission: "Lawyer Only",
      documentStatus: "Pending Review",
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-screen-xl overflow-x-auto">
        <div className=" bg-white rounded-xl shadow-md">
          <table className="w-full border border-gray-300 text-xs sm:text-sm rounded overflow-hidden">
            <thead className="bg-[#2B4B65] text-white">
              <tr>
                <th className="p-2 border">Document Name</th>
                <th className="p-2 border">Type</th>
                <th className="p-2 border">Upload</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Uploaded By</th>
                <th className="p-2 border">Permission</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white">
                <td className="p-2 border">
                  <input
                    name="documentName"
                    value={formData.documentName}
                    onChange={handleChange}
                    className="p-2 w-full rounded bg-gray-100 border border-gray-300 text-xs sm:text-sm"
                    placeholder="Enter name"
                  />
                </td>
                <td className="p-2 border">
                  <select
                    name="documentType"
                    value={formData.documentType}
                    onChange={handleChange}
                    className="p-2 w-full rounded bg-gray-100 border border-gray-300 text-xs sm:text-sm"
                  >
                    <option>Type 1</option>
                    <option>Type 2</option>
                  </select>
                </td>
                <td className="p-2 border">
                  <input
                    name="file"
                    type="file"
                    onChange={handleChange}
                    className="p-2 w-full bg-gray-100 border border-gray-300 rounded text-xs sm:text-sm"
                  />
                </td>
                <td className="p-2 border text-center text-gray-500">
                  Auto-Fill
                </td>
                <td className="p-2 border">
                  <input
                    name="uploadedBy"
                    value={formData.uploadedBy}
                    onChange={handleChange}
                    className="p-2 w-full rounded bg-gray-100 border border-gray-300 text-xs sm:text-sm"
                    placeholder="Uploader Name"
                  />
                </td>
                <td className="p-2 border">
                  <select
                    name="accessPermission"
                    value={formData.accessPermission}
                    onChange={handleChange}
                    className="p-2 w-full rounded bg-gray-100 border border-gray-300 text-xs sm:text-sm"
                  >
                    <option>Lawyer Only</option>
                    <option>Client & Lawyer</option>
                  </select>
                </td>
                <td className="p-2 border">
                  <select
                    name="documentStatus"
                    value={formData.documentStatus}
                    onChange={handleChange}
                    className="p-2 w-full rounded bg-gray-100 border border-gray-300 text-xs sm:text-sm"
                  >
                    <option>Pending Review</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>
                </td>
                <td className="p-2 border text-center">
                  <button
                    onClick={handleUpload}
                    className="bg-[#2B4B65] text-white px-4 py-1 rounded hover:bg-gray-700 transition-all text-xs sm:text-sm"
                  >
                    Upload
                  </button>
                </td>
              </tr>

              {documents.map((doc, index) => (
                <tr key={index} className="bg-white hover:bg-gray-50">
                  <td className="p-2 border">{doc.documentName}</td>
                  <td className="p-2 border">{doc.documentType}</td>
                  <td className="p-2 border">{doc.file?.name}</td>
                  <td className="p-2 border">{doc.uploadDate}</td>
                  <td className="p-2 border">{doc.uploadedBy}</td>
                  <td className="p-2 border">{doc.accessPermission}</td>
                  <td className="p-2 border">
                    <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-blue-100 text-blue-800">
                      {doc.documentStatus}
                    </span>
                  </td>
                  <td className="p-2 border text-center">
                    <a
                      href={doc.fileUrl}
                      download={doc.documentName}
                      className="text-green-600 hover:underline font-medium text-xs sm:text-sm"
                    >
                      Download
                    </a>
                  </td>
                </tr>
              ))}
              {documents.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center p-4 text-gray-500">
                    No documents uploaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <div className="mt-6 flex justify-end">
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadDocument;
