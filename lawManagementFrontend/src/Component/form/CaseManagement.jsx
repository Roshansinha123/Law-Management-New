import { FaArrowLeft } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState, useEffect } from "react";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const CaseManagement = () => {
  const navigate = useNavigate();
  const tabs = ["Personal Information", "Case Information", "Legal Comments"];
  const [step, setStep] = useState(1);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    client_id: "",
    client_name: "",
    phone_number: "",
    email: "",
    country: "",
    address: "",
    state: "",

    case_id: "",
    court_type: "",
    case_type: "",
    opponent_name: "",
    opposing_legal_representation: "",
    lawyer_assigned: "",
    assigned_advocate: "",
    filing_date: "",
    case_description: "",
    case_status: "",
    case_progress_percentage: 0,
    legal_comments: "",

    sms_notification: false,
    email_notification: false,
    whatsapp_notification: false,
    google_calendar_sync: false,

    document_name: "",
    document_type: "",
    uploaded_by: "",
    access_permission: "",
    document_status: "",
    file: null,
  });
  const progressData = [0, 50, 70, 100];
  const [documents, setDocuments] = useState([]);
  const [courtAppearances, setCourtAppearances] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const { clientId } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedFormData = localStorage.getItem("legalCaseFormData");
    const savedDocuments = localStorage.getItem("legalCaseDocuments");
    const savedCourtAppearances = localStorage.getItem("legalCaseCourtAppearances");
    if (savedFormData) {
      const parsedFormData = JSON.parse(savedFormData);
      setFormData(prev => ({
        ...prev,
        ...parsedFormData,
        sms_notification: Boolean(parsedFormData.sms_notification),
        email_notification: Boolean(parsedFormData.email_notification),
        whatsapp_notification: Boolean(parsedFormData.whatsapp_notification),
        google_calendar_sync: Boolean(parsedFormData.google_calendar_sync),
      }));
    }
    if (savedDocuments) setDocuments(JSON.parse(savedDocuments));
    if (savedCourtAppearances) setCourtAppearances(JSON.parse(savedCourtAppearances));
  }, []);

  useEffect(() => {
    const fetchClientById = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_APP_BASE_URL}/client/get-client/${clientId}/`
        );
        const data = response.data.data;
        setFormData(prev => ({
          ...prev,
          client_name: data.client_name || "",
          client_id: data.client_id || "",
          phone_number: data.phone_number || "",
          email: data.email || "",
          country: data.country || "",
          address: data.address || "",
          state: data.state || "",
        }));
      } catch (err) {
        setError(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    if (clientId) fetchClientById();
    else {
      setLoading(false);
      setError("Client ID is missing");
    }
  }, [clientId]);

  const handleChange = (e) => {
    const { name, value, type, files, checked } = e.target;
    if (
      ["sms_notification", "email_notification", "whatsapp_notification", "google_calendar_sync"].includes(name)
    ) {
      setFormData(prev => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    } else if (type === "file") {
      setFormData(prev => ({
        ...prev,
        [name]: files[0] || null,
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleCourtAppearanceChange = (index, field, value) => {
    const updated = [...courtAppearances];
    updated[index][field] = value;
    setCourtAppearances(updated);
  };

  const addCourtAppearanceRow = () => {
    setCourtAppearances(prev => [
      ...prev,
      {
        hearing_date: "",
        hearing_timing: "",
        particulars_first_hearing: "",
        lawyer_name: "",
        hearing_status: "",
        next_hearing_date: "",
      },
    ]);
  };

  const handleUpload = () => {
    const {
      document_name,
      document_type,
      file,
      uploaded_by,
      access_permission,
      document_status,
    } = formData;

    if (!document_name || !document_type || !uploaded_by || !access_permission || !document_status) {
      alert("Please fill all document fields");
      return;
    }

    const newDocument = {
      document_name: document_name,
      document_type: document_type,
      upload_date: new Date().toISOString().split("T")[0],
      uploaded_by: uploaded_by,
      access_permission: access_permission,
      document_status: document_status,
      file,
    };

    const updatedDocs = [...documents, newDocument];
    setDocuments(updatedDocs);
    localStorage.setItem("legalCaseDocuments", JSON.stringify(updatedDocs));

    setFormData(prev => ({
      ...prev,
      document_name: "",
      document_type: "",
      file: null,
      uploaded_by: "",
      access_permission: "",
      document_status: "",
    }));
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSave = () => {
    localStorage.setItem("legalCaseFormData", JSON.stringify(formData));
    if (step === 2) {
      localStorage.setItem("legalCaseCourtAppearances", JSON.stringify(courtAppearances));
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleFormSubmit();
    }
  };

  const handleFormSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const client_id = formData.client_id;
      if (!client_id) throw new Error("client_id is required but missing.");
      const payload = {
        ...formData,
        case_progress_percentage: Number(formData.case_progress_percentage) || 0,
        documents: documents.map(({ file, ...rest }) => rest),
        court_appearances: courtAppearances,
      };
      const formDataSubmit = new FormData();
      for (const [key, value] of Object.entries(payload)) {
        if (typeof value === "object" && value !== null) {
          formDataSubmit.append(key, JSON.stringify(value));
        } else {
          formDataSubmit.append(key, value);
        }
      }
      documents.forEach((doc, index) => {
        if (doc.file) {
          formDataSubmit.append(`document_${index}`, doc.file);
        }
      });
      const res = await axios.post(
        `${import.meta.env.VITE_APP_BASE_URL}/client/case-record/create/`,
        formDataSubmit,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setSubmitSuccess(true);
      localStorage.removeItem("legalCaseFormData");
      localStorage.removeItem("legalCaseDocuments");
      localStorage.removeItem("legalCaseCourtAppearances");
      setFormData({
        client_id: "",
        client_name: "",
        phone_number: "",
        email: "",
        country: "",
        address: "",
        state: "",
        case_id: "",
        court_type: "",
        case_type: "",
        opponent_name: "",
        opposing_legal_representation: "",
        lawyer_assigned: "",
        assigned_advocate: "",
        filing_date: "",
        case_description: "",
        case_status: "",
        case_progress_percentage: 0,
        legal_comments: "",
        sms_notification: false,
        email_notification: false,
        whatsapp_notification: false,
        google_calendar_sync: false,
        document_name: "",
        document_type: "",
        uploaded_by: "",
        access_permission: "",
        document_status: "",
        file: null,
      });
      setDocuments([]);
      setCourtAppearances([]);
      navigate("/case-management");
    } catch (error) {
      console.error("❌ Submission Error:", error);
      setSubmitError(error?.response?.data || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col">
      <div className="w-full overflow-x-auto">
        <div className="min-w-[1000px]">
          <div className="flex items-center space-x-2 mb-6">
          </div>
          {error && <p className="text-red-500 text-center mb-4 p-2 bg-red-50 rounded">{error}</p>}

          <div className="flex justify-between gap-2 overflow-x-auto mb-6 px-6">
            {tabs.map((tab, index) => (
              <div
                key={tab}
                className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap border text-center 
        ${step === index + 1
                    ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                    : "bg-gray-200 text-gray-700 border-gray-400"
                  }`}
              >
                {tab}
              </div>
            ))}
          </div>


          <form className="space-y-6">
            {step === 1 && (
              <>
                <h2 className="text-lg font-semibold text-gray-700">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "client_name", label: "Client Name" },
                    { name: "client_id", label: "Client ID" },
                    { name: "phone_number", label: "Mobile Number" },
                    { name: "email", label: "Email" },
                    { name: "country", label: "Country" },
                  ].map(({ name, label }) => (
                    <div key={name}>
                      <label
                        htmlFor={name}
                        className="block text-sm font-medium text-gray-600 mb-1"
                      >
                        {label}
                      </label>
                      <input
                        type={name === "email" ? "email" : "text"}
                        name={name}
                        id={name}
                        value={formData[name] || ""}
                        onChange={handleChange}
                        className="w-full p-2 border border-gray-300 rounded bg-gray-50"
                      />
                    </div>
                  ))}
                </div>
                <h2 className="text-lg font-semibold text-gray-700 mt-6">
                  Case Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: "case_id", label: "Case ID" },
                    {
                      name: "case_type",
                      label: "Case Type",
                      options: [
                        "Property Dispute",
                        "Criminal Case",
                        "Divorce Case",
                        "Corporate Fraud",
                      ],
                    },
                    {
                      name: "court_type",
                      label: "Court Type",
                      options: [
                        "Supreme Court",
                        "High Court",
                        "District Court",
                        "Consumer Court",
                      ],
                    },
                    { name: "opponent_name", label: "Opponent Name" },
                    {
                      name: "opposing_legal_representation",
                      label: "Opposing Legal Representation",
                    },
                    { name: "filing_date", label: "Filing Date", type: "date" },
                    {
                      name: "lawyer_assigned",
                      label: "Lawyer Assigned",
                      options: ["Lawyer 1", "Lawyer 2", "Lawyer 3", "Lawyer 4"],
                    },
                    {
                      name: "assigned_advocate",
                      label: "Assigned Advocate",
                      options: [
                        "Advocate 1",
                        "Advocate 2",
                        "Advocate 3",
                        "Advocate 4",
                      ],
                    },
                  ].map(({ name, label, options, type }) => (
                    <div key={name}>
                      <label
                        htmlFor={name}
                        className="block text-sm font-medium text-gray-600 mb-1"
                      >
                        {label}
                      </label>
                      {options ? (
                        <select
                          name={name}
                          id={name}
                          value={formData[name] || ""}
                          onChange={handleChange}
                          className="w-full p-2 border border-gray-300 rounded bg-gray-50"
                        >
                          <option value="">Select {label}</option>
                          {options.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={type || "text"}
                          name={name}
                          id={name}
                          value={formData[name] || ""}
                          onChange={handleChange}
                          className="w-full p-2 border border-gray-300 rounded bg-gray-50"
                        />
                      )}
                    </div>
                  ))}
                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="caseDescription"
                      className="block text-sm font-medium text-gray-600 mb-1"
                    >
                      Case Description
                    </label>
                    <textarea
                      name="case_description"
                      id="caseDescription"
                      value={formData.case_description || ""}
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50"
                      rows="4"
                    />
                  </div>
                  <div className="col-span-1 sm:col-span-2">
                    <label
                      htmlFor="case_status"
                      className="block text-sm font-medium text-gray-600 mb-1"
                    >
                      Current Status
                    </label>
                    <select
                      name="case_status"
                      id="case_status"
                      value={formData.case_status || ""}
                      onChange={handleChange}
                      className="w-full p-2 border border-gray-300 rounded bg-gray-50"
                    >
                      <option value="">Select Status</option>
                      <option value="Lawyer">Lawyer</option>
                      <option value="Pending">Pending</option>
                      <option value="Client & Lawyer">Client & Lawyer</option>
                      <option value="Settled">Settled</option>
                      <option value="Dismissed">Dismissed</option>
                      <option value="Lost">Lost</option>
                      <option value="Won">Won</option>
                    </select>
                  </div>
                  <div className="col-span-1 sm:col-span-2 mt-8">
                    <h2 className="text-xl font-semibold text-gray-800 mb-4">
                      Document Upload
                    </h2>
                    <div className="w-full overflow-x-auto">
                      <div className="bg-white rounded-xl shadow-lg">
                        <table className="min-w-full border border-gray-300 text-sm">
                          <thead className="bg-[#2B4B65] text-white">
                            <tr>
                              {[
                                "Document",
                                "Type",
                                "Upload",
                                "Date",
                                "Uploaded By",
                                "Access",
                                "Status",
                                "Action",
                              ].map((heading, idx) => (
                                <th
                                  key={idx}
                                  className="p-3 border text-left whitespace-nowrap"
                                >
                                  {heading}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="bg-gray-50">
                              <td className="p-2 border">
                                <input
                                  name="document_name"
                                  value={formData.document_name || ""}
                                  onChange={handleChange}
                                  className="w-full p-2 border border-gray-300 rounded"
                                  placeholder="Document Name"
                                />
                              </td>
                              <td className="p-2 border">
                                <select
                                  name="document_type"
                                  value={formData.document_type || ""}
                                  onChange={handleChange}
                                  className="w-full p-2 border border-gray-300 rounded"
                                >
                                  <option value="">Select Type</option>
                                  <option value="Type 1">Type 1</option>
                                  <option value="Type 2">Type 2</option>
                                </select>
                              </td>
                              <td className="p-2 border">
                                <label className="block">
                                  <input
                                    type="file"
                                    name="file"
                                    onChange={handleChange}
                                    className="block w-full text-sm text-gray-700 border border-gray-300 rounded cursor-pointer bg-gray-50 focus:outline-none"
                                  />
                                </label>
                              </td>
                              <td className="p-2 border text-gray-500 text-center">
                                Auto-Fill
                              </td>
                              <td className="p-2 border">
                                <input
                                  name="uploaded_by"
                                  value={formData.uploaded_by || ""}
                                  onChange={handleChange}
                                  className="w-full p-2 border border-gray-300 rounded"
                                  placeholder="Uploader Name"
                                />
                              </td>
                              <td className="p-2 border">
                                <select
                                  name="access_permission"
                                  value={formData.access_permission || ""}
                                  onChange={handleChange}
                                  className="w-full p-2 border border-gray-300 rounded"
                                >
                                  <option value="">Select</option>
                                  <option value="Lawyer Only">Lawyer Only</option>
                                  <option value="Client & Lawyer">
                                    Client & Lawyer
                                  </option>
                                </select>
                              </td>
                              <td className="p-2 border">
                                <select
                                  name="document_status"
                                  value={formData.document_status || ""}
                                  onChange={handleChange}
                                  className="w-full p-2 border border-gray-300 rounded"
                                >
                                  <option value="">Select Status</option>
                                  <option value="Pending Review">
                                    Pending Review
                                  </option>
                                  <option value="Approved">Approved</option>
                                  <option value="Rejected">Rejected</option>
                                </select>
                              </td>
                              <td className="p-2 border text-center">
                                <button
                                  type="button"
                                  onClick={handleUpload}
                                  className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-gray-700 transition-all text-sm"
                                >
                                  Add
                                </button>
                              </td>
                            </tr>

                            {documents.length > 0 ? (
                              documents.map((doc, index) => (
                                <tr
                                  key={index}
                                  className="even:bg-white odd:bg-gray-50 hover:bg-gray-100"
                                >
                                  <td className="p-2 border">{doc.document_name}</td>
                                  <td className="p-2 border">{doc.document_type}</td>
                                  <td className="p-2 border text-gray-600 text-sm">
                                    {doc.file?.name || "N/A"}
                                  </td>
                                  <td className="p-2 border">{doc.upload_date}</td>
                                  <td className="p-2 border">{doc.uploaded_by}</td>
                                  <td className="p-2 border">
                                    {doc.access_permission}
                                  </td>
                                  <td className="p-2 border">
                                    <span
                                      className={`px-3 py-1 rounded-full text-sm font-medium ${doc.documentStatus === "Approved"
                                        ? "bg-green-100 text-green-800"
                                        : doc.document_status === "Rejected"
                                          ? "bg-red-100 text-red-800"
                                          : "bg-yellow-100 text-yellow-800"
                                        }`}
                                    >
                                      {doc.document_status}
                                    </span>
                                  </td>
                                  <td className="p-2 border text-center">
                                    <a
                                      href={doc.fileUrl}
                                      download={doc.document_name}
                                      className="text-blue-600 hover:underline text-sm font-medium"
                                    >
                                      Download
                                    </a>
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td
                                  colSpan="8"
                                  className="text-center p-4 text-gray-500"
                                >
                                  No documents uploaded yet.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="min-h-screen bg-gray-100 flex flex-col">
                  <div className="p-6 space-y-10 flex-grow">
                    <div>
                      <div>
                        <h2 className="text-lg font-semibold mb-4">Court Appearance</h2>
                        <table className="w-full border mb-4 text-center">
                          <thead className="bg-gray-100">
                            <tr>
                              <th className="border px-2 py-1">Case ID/No</th>
                              <th className="border px-2 py-1">Hearing Date</th>
                              <th className="border px-2 py-1">Timing</th>
                              <th className="border px-2 py-1">Particular</th>
                              <th className="border px-2 py-1">Lawyer Name</th>
                              <th className="border px-2 py-1">Hearing Status</th>
                              <th className="border px-2 py-1">Next Hearing</th>
                            </tr>
                          </thead>
                          <tbody>
                            {courtAppearances.map((row, index) => (
                              <tr key={index}>
                                <td className="border px-2 py-1">
                                  <input
                                    value={row.caseId}
                                    onChange={(e) => handleCourtAppearanceChange(index, "caseId", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                                <td className="border px-2 py-1">
                                  <input
                                    type="date"
                                    value={row.hearing_date}
                                    onChange={(e) => handleCourtAppearanceChange(index, "hearing_date", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                                <td className="border px-2 py-1">
                                  <input
                                    value={row.hearing_timing}
                                    onChange={(e) => handleCourtAppearanceChange(index, "hearing_timing", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                                <td className="border px-2 py-1">
                                  <input
                                    value={row.particulars_first_hearing}
                                    onChange={(e) => handleCourtAppearanceChange(index, "particulars_first_hearing", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                                <td className="border px-2 py-1">
                                  <input
                                    value={row.lawyer_name}
                                    onChange={(e) => handleCourtAppearanceChange(index, "lawyer_name", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                                <td className="border px-2 py-1">
                                  <select
                                    value={row.hearing_status}
                                    onChange={(e) => handleCourtAppearanceChange(index, "hearing_status", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  >
                                    <option value="">Select Status</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Rescheduled">Rescheduled</option>
                                  </select>
                                </td>
                                <td className="border px-2 py-1">
                                  <input
                                    type="date"
                                    value={row.next_hearing_date}
                                    onChange={(e) => handleCourtAppearanceChange(index, "next_hearing_date", e.target.value)}
                                    className="w-full text-sm text-center border"
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <button
                          type="button"
                          onClick={addCourtAppearanceRow}
                          className="bg-[#2B4B65] text-white px-3 py-1 rounded hover:bg-[#1f374d]"
                        >
                          + Add Row
                        </button>
                      </div>
                    </div>
                    <div>
                      <div>
                        <h2 className="text-lg font-semibold mb-4">Notification</h2>
                        {["sms_notification", "email_notification", "whatsapp_notification", "google_calendar_sync"].map((type) => (
                          <div key={type} className="flex items-center mb-4">
                            <label className="w-48 capitalize">
                              {type.replace(/([A-Z])/g, " $1")} Notification
                            </label>

                            {/* Yes Option */}
                            <label className="flex items-center mr-6 cursor-pointer">
                              <input
                                type="radio"
                                name={type}
                                checked={formData[type] === "yes"}
                                onChange={() =>
                                  setFormData({
                                    ...formData,
                                    [type]: "yes",
                                  })
                                }
                                className="mr-2"
                              />
                              Yes
                            </label>

                            {/* No Option */}
                            <label className="flex items-center cursor-pointer">
                              <input
                                type="radio"
                                name={type}
                                checked={formData[type] === "no"}
                                onChange={() =>
                                  setFormData({
                                    ...formData,
                                    [type]: "no",
                                  })
                                }
                                className="mr-2"
                              />
                              No
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="mt-8 px-4">
                        <h2 className="text-xl font-semibold mb-6">Case Progress Bar</h2>
                        <div className="flex flex-wrap justify-center gap-6">
                          {progressData.map((value, index) => (
                            <div
                              key={index}
                              className="bg-white shadow rounded-md p-4 flex items-center justify-center w-32 h-32"
                            >
                              <CircularProgressbar
                                value={value}
                                text={`${value}%`}
                                styles={buildStyles({
                                  pathColor: "#2B4B65",
                                  textColor: "#000",
                                  trailColor: "#e5e7eb",
                                  textSize: "16px",
                                  strokeLinecap: "round",
                                })}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="flex flex-col justify-between bg-gray-100">
                  <div className="flex-grow flex items-center justify-center">
                    <div className="p-6 max-w-2xl w-full bg-white shadow-lg rounded-lg">
                      <h2 className="text-2xl font-bold mb-4 text-center">
                        Legal Comments
                      </h2>
                      <textarea
                        id="legal-comments-textarea"
                        rows={8}
                        className="w-full border p-3 rounded-md mb-6"
                        placeholder="Write your legal comments here..."
                        value={formData.legal_comments}
                        onChange={(e) =>
                          setFormData({ ...formData, legal_comments: e.target.value })
                        }
                      />

                      <div className="flex justify-center space-x-4">
                        <button
                          className="px-4 py-2 text-white rounded hover:opacity-90"
                          style={{ backgroundColor: "#2B4B65" }}
                        >
                          Export to Excel
                        </button>
                        <button
                          className="px-4 py-2 text-white rounded hover:opacity-90"
                          style={{ backgroundColor: "#2B4B65" }}
                        >
                          Print PDF
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            <div className="mt-20 flex justify-center gap-4">
              {/* Show "Back" button from Step 2 onwards */}
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-700"
                >
                  Back
                </button>
              )}

              {/* Show "Save and Next" for Steps 1 and 2 */}
              {step < 3 && (
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={handleSave}
                    className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                  >
                    Save
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="bg-[#2B4B65] text-white px-4 py-2 rounded hover:bg-[#1f374d]"
                  >
                    Next
                  </button>
                </div>
              )}

              {/* Show "Complete" for Step 3 */}
              {step === 3 && (
                <button
                  type="button"
                  onClick={handleFormSubmit}
                  disabled={isSubmitting}
                  className={`${isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-gray-600 hover:bg-gray-700"
                    } text-white px-4 py-2 rounded`}
                >
                  {isSubmitting ? "Submitting..." : "Complete"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CaseManagement;


