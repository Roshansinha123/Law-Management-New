import React, { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const IdentityProofUpload = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { clientName, clientDOB } = location.state || {};

  const [activeTab, setActiveTab] = useState("Identity Proof Upload");
  const [aadhaarVerified, setAadhaarVerified] = useState(false);
  const [panVerified, setPanVerified] = useState(false);
  const [showModal, setShowModal] = useState({
    visible: false,
    success: false,
  });

  const tabs = [
    "Personal Details",
    "Identity Proof Upload",
    "Residential Information",
    "Legal History Details",
    "Criminal Record",
    "Terms Of Engagement",
  ];

  const [identityData, setIdentityData] = useState({
    photo: null,
    identityName0: "Aadhaar Card",
    aadhaar_number: "",
    aadhaar_file: null,
    aadhaar_verification_status: "",
    identityName1: "PAN Card",
    pan_number: "",
    pan_file: null,
    pan_verification_status: "",
  });

  const handleFileChange = (index, file) => {
    if (index === 0) {
      setIdentityData((prev) => ({
        ...prev,
        aadhaar_file: file,
      }));
    } else if (index === 1) {
      setIdentityData((prev) => ({
        ...prev,
        pan_file: file,
      }));
    } else {
      setIdentityData((prev) => ({
        ...prev,
        photo: file,
      }));
    }
  };

  const handleAadhaarVerify = async () => {
    if (
      !clientName ||
      !clientDOB ||
      !identityData.aadhaar_number ||
      !identityData.aadhaar_file
    ) {
      alert("Please fill in all Aadhaar fields and upload the file.");
      return;
    }

    const formData = new FormData();
    formData.append("client_name", clientName);
    formData.append("date_of_birth", clientDOB);
    formData.append("aadhaar_number", identityData.aadhaar_number);
    formData.append("aadhaar_file", identityData.aadhaar_file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/verify-aadhaar/`,
        formData
      );
      if (response.status === 200) {
        setAadhaarVerified(true);
        setIdentityData((prev) => ({
          ...prev,
          aadhaar_verification_status: "Verified",
        }));
        setShowModal({ visible: true, success: true });
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      setAadhaarVerified(false);
      setIdentityData((prev) => ({
        ...prev,
        aadhaar_verification_status: "Rejected",
      }));
      setShowModal({ visible: true, success: false });
    }
  };

  const handlePanVerify = async () => {
    if (
      !clientName ||
      !clientDOB ||
      !identityData.pan_number ||
      !identityData.pan_file
    ) {
      alert("Please fill in all PAN fields and upload the file.");
      return;
    }

    const formData = new FormData();
    formData.append("client_name", clientName);
    formData.append("date_of_birth", clientDOB);
    formData.append("pan_number", identityData.pan_number);
    formData.append("pan_file", identityData.pan_file);

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/verify-pan/`,
        formData
      );
      if (response.status === 200) {
        setPanVerified(true);
        setIdentityData((prev) => ({
          ...prev,
          pan_verification_status: "Verified",
        }));
        setShowModal({ visible: true, success: true });
      }
    } catch (error) {
      console.error(error.response?.data || error.message);
      setPanVerified(false);
      setIdentityData((prev) => ({
        ...prev,
        pan_verification_status: "Rejected",
      }));
      setShowModal({ visible: true, success: false });
    }
  };

  const handleSave = () => {
    const dataToSave = {
      ...identityData,
      aadhaar_file: identityData.aadhaar_file?.name || null,
      pan_file: identityData.pan_file?.name || null,
      photo: identityData.photo?.name || null,
    };
    localStorage.setItem("identityProofData", JSON.stringify(dataToSave));
    console.log("Saved to localStorage:", dataToSave);
    toast.success("Identity Proof Data Saved Successfully!");
  };

  const handleNext = () => {
    navigate("/client-residential-information");
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);

    switch (tab) {
      case "Personal Details":
        navigate("/client-personal-details");
        break;
      case "Identity Proof Upload":
        navigate("/identity-proof-upload");
        break;
      case "Residential Information":
        navigate("/client-residential-information");
        break;
      case "Legal History Details":
        navigate("/client-legal-history-details");
        break;
      case "Criminal Record":
        navigate("/client-criminal-record");
        break;
      case "Terms Of Engagement":
        navigate("/terms-of-engagement");
        break;
      default:
        break;
    }
  };

  const Modal = ({ success, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] max-w-md shadow-lg relative">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          <X size={18} />
        </button>
        <h3 className="text-lg font-semibold mb-4 text-center">
          Document Verification
        </h3>
        <div className="flex justify-center mb-3">
          {success ? (
            <svg
              className="w-10 h-10 text-blue-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
            >
              <path
                d="M5 13l4 4L19 7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg
              className="w-10 h-10 text-red-600"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
            >
              <path
                d="M6 18L18 6M6 6l12 12"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
        <p className="text-center mb-5 text-sm">
          {success
            ? "Your Uploaded Document Has Been Successfully Verified!"
            : "Your Uploaded Document Was Not Successfully Verified. Try Again!"}
        </p>
        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="bg-[#2B4B65] text-white px-4 py-1 rounded"
          >
            {success ? "Close" : "Try Again"}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <ToastContainer position="top-right" />
      <div className="text-xl text-gray-600 mb-10">
        <span className="cursor-pointer hover:underline">
          Client Management{" "}
        </span>
        ❯{" "}
        <span className="cursor-pointer hover:underline">
          Register New Client{" "}
        </span>{" "}
        ❯{" "}
        <span className="font-semibold text-black">Identity Proofs Upload</span>
      </div>

      <div className="flex justify-between gap-2 overflow-x-auto mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${activeTab === tab
              ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Identity Proofs Upload</h2>
        <div className="bg-white rounded border border-[#00000033] overflow-x-auto">
          <table className="min-w-full text-base text-left">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-6 py-3 border-b- font-medium">
                  Identity Name
                </th>
                <th className="px-6 py-3 border-b font-medium">
                  Identity Number
                </th>
                <th className="px-6 py-3 border-b font-medium">
                  Upload Identity
                </th>
                <th className="px-6 py-3 border-b font-medium">
                  Verification Status
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Aadhaar Row */}
              <tr className="border-b">
                <td className="px-6 py-3">{identityData.identityName0}</td>
                <td className="px-6 py-3">
                  <input
                    type="text"
                    value={identityData.aadhaar_number}
                    onChange={(e) =>
                      setIdentityData((prev) => ({
                        ...prev,
                        aadhaar_number: e.target.value,
                      }))
                    }
                    placeholder="Enter Aadhaar Number"
                    className="border rounded px-2 py-1 w-full text-sm"
                  />
                </td>
                <td className="px-6 py-3">
                  <label className="flex items-center gap-2 cursor-pointer text-blue-600 text-sm hover:underline">
                    <Upload size={16} />
                    <span>
                      {identityData.aadhaar_file?.name || "Choose File"}
                    </span>
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      onChange={(e) => handleFileChange(0, e.target.files[0])}
                    />
                  </label>
                </td>
                <td className="px-6 py-3">
                  <button
                    onClick={handleAadhaarVerify}
                    className="bg-green-100 text-green-700 px-3 py-1 text-sm rounded-full hover:bg-green-200"
                  >
                    {identityData.aadhaar_verification_status || "Verify"}
                  </button>
                </td>
              </tr>

              {/* PAN Row */}
              <tr className="border-b">
                <td className="px-6 py-3">{identityData.identityName1}</td>
                <td className="px-6 py-3">


                  <input
                    type="text"
                    value={identityData.pan_number}
                    onChange={(e) =>
                      setIdentityData((prev) => ({
                        ...prev,
                        pan_number: e.target.value,
                      }))
                    }
                    placeholder="Enter PAN Number"
                    className="border rounded px-2 py-1 w-full text-sm"
                  />
                </td>
                <td className="px-6 py-3">
                  <label className="flex items-center gap-2 cursor-pointer text-blue-600 text-sm hover:underline">
                    <Upload size={16} />
                    <span>{identityData.pan_file?.name || "Choose File"}</span>
                    <input
                      type="file"
                      accept=".pdf"
                      className="hidden"
                      onChange={(e) => handleFileChange(1, e.target.files[0])}
                    />
                  </label>
                </td>
                <td className="px-6 py-3">
                  <button
                    onClick={handlePanVerify}
                    className="bg-green-100 text-green-700 px-3 py-1 text-sm rounded-full hover:bg-green-200"
                  >
                    {identityData.pan_verification_status || "Verify"}
                  </button>
                </td>
              </tr>
              {/* Photo Row */}
              <tr>
                <td className="px-6 py-3">Photo</td>
                <td className="px-6 py-3" colSpan={2}>
                  <label className="flex items-center gap-2 cursor-pointer text-blue-600 text-sm hover:underline">
                    <Upload size={16} />
                    <span>{identityData.photo?.name || "Choose File"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(2, e.target.files[0])}
                    />
                  </label>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* Buttons */}
      <div className="mt-10 flex justify-center gap-4">
        <button
          onClick={() => navigate("/client-personal-details")}
          className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
        >
          Previous
        </button>
        <button
          onClick={handleSave}
          className="bg-[#2B4B65] text-white px-6 py-2 rounded text-sm hover:bg-[#334c61]"
        >
          Save
        </button>
        <button
          onClick={handleNext}
          className="border border-gray-400 px-6 py-2 rounded text-sm hover:bg-gray-200"
        >
          Next
        </button>
      </div>

      {/* Modal */}
      {showModal.visible && (
        <Modal
          success={showModal.success}
          onClose={() => setShowModal({ visible: false, success: false })}
        />
      )}
    </div>
  );
};

export default IdentityProofUpload;
