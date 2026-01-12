import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const FileStorageTable = () => {
  const location = useLocation();
  // const navigate = useNavigate();

  const legalDocumentData = location.state?.legalDocumentData || {};

  const [fileData, setFileData] = useState([
    {
      original_file: null || "",
      ocr_processed_file: null || "",
      selected_format: "PDF",
    },
  ]);

  const handleFormatChange = (index, newFormat) => {
    const updated = [...fileData];
    updated[index].selected_format = newFormat;
    setFileData(updated);
  };

  const handleFileChange = (index, type, file) => {
    const updated = [...fileData];
    updated[index][type] = file;
    setFileData(updated);
  };

  const handleShare = (type, file) => {
    const message = `Sharing ${file?.ocrFile?.name || "OCR File"} as ${file.selectedFormat
      }`;
    if (type === "whatsapp") {
      window.open(
        `https://wa.me/?text=${encodeURIComponent(message)}`,
        "_blank"
      );
    } else if (type === "email") {
      window.open(
        `mailto:?subject=Document Share&body=${encodeURIComponent(message)}`,
        "_blank"
      );
    }
  };

  const handleClick = async () => {
    try {
      const formData = new FormData();

      // Append legalDocumentData from navigation state
      Object.entries(legalDocumentData).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Append file data
      fileData.forEach((file, index) => {
        if (file.original_file) {
          formData.append('original_file', file.original_file);
        }
        if (file.ocr_processed_file) {
          formData.append('ocr_processed_file', file.ocr_processed_file);
        }
        formData.append('selected_format', file.selected_format);
      });

      // For demonstration, log entries
      for (let pair of formData.entries()) {
        console.log(`${pair[0]}:`, pair[1]);
      }

      // TODO: send formData to backend
      await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/legal-documents/create/`,
        formData
      );
    } catch (err) {
      console.error("Submission error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 p-4 sm:p-6 flex justify-center items-start">
      <div className="w-full max-w-6xl">
        <div className="bg-gray-100 p-4 sm:p-6 rounded-lg shadow-md overflow-x-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
            File Storage & Export Fields
          </h1>

          {fileData.map((file, index) => (
            <div key={index} className="mb-6">
              <div className="hidden sm:block">
                <table className="w-full border border-gray-300 bg-gray-50 text-sm sm:text-base mb-4">
                  <thead>
                    <tr className="bg-black text-white">
                      <th className="border px-4 py-2 text-center">
                        Original File
                      </th>
                      <th className="border px-4 py-2 text-center">OCR File</th>
                      <th className="border px-4 py-2 text-center">
                        Download Format
                      </th>
                      <th className="border px-4 py-2 text-center">Share</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-center">
                      <td className="border px-4 py-3">
                        <label className="cursor-pointer underline text-gray-900">
                          {file.original_file?.name || "Upload PNG"}
                          <input
                            type="file"
                            accept=".png,.jpg,.jpeg"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                index,
                                "original_file",
                                e.target.files[0]
                              )
                            }
                          />
                        </label>
                      </td>
                      <td className="border px-4 py-3">
                        <label className="cursor-pointer underline text-gray-900">
                          {file.ocr_processed_file?.name || "Upload OCR PDF"}
                          <input
                            type="file"
                            accept=".pdf"
                            className="hidden"
                            onChange={(e) =>
                              handleFileChange(
                                index,
                                "ocr_processed_file",
                                e.target.files[0]
                              )
                            }
                          />
                        </label>
                      </td>
                      <td className="border px-4 py-3">
                        <select
                          value={file.selected_format}
                          onChange={(e) =>
                            handleFormatChange(index, e.target.value)
                          }
                          className="border p-2 rounded"
                        >
                          <option value="PDF">PDF</option>
                          <option value="DOCX">DOCX</option>
                          <option value="TXT">TXT</option>
                        </select>
                      </td>
                      <td className="border px-4 py-3">
                        <button
                          className="text-blue-500"
                          onClick={() => handleShare("whatsapp", file)}
                        >
                          WhatsApp
                        </button>{" "}
                        |{" "}
                        <button
                          className="text-blue-500"
                          onClick={() => handleShare("email", file)}
                        >
                          Email
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="flex justify-center mt-8">
            <button
              onClick={handleClick}
              className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileStorageTable;
