// CourtAppearance.js
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCourtAppearanceData } from "../../features/form/formSlice";

export default function CourtAppearance() {
  const dispatch = useDispatch();
  const savedData = useSelector((state) => state.form.courtAppearance) || [];

  const [rows, setRows] = useState(
    savedData.length > 0 ? savedData : [
      {
        caseId: "1234",
        hearingDate: "2025-04-12",
        timing: "11:30",
        particular: "First Hearing",
        lawyerName: "Arpit Jain",
        hearingStatus: "",
        nextHearing: "",
      },
    ]
  );

  useEffect(() => {
    dispatch(setCourtAppearanceData(rows));
  }, [rows, dispatch]);

  const handleAddRow = () => {
    setRows([
      ...rows,
      {
        caseId: "",
        hearingDate: "",
        timing: "",
        particular: "",
        lawyerName: "",
        hearingStatus: "",
        nextHearing: "",
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    const updatedRows = [...rows];
    updatedRows[index][field] = value;
    setRows(updatedRows);
  };

  return (
    <div>
      <h2 className="text-lg  font-semibold mb-4">Court Appearance</h2>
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
          {rows.map((row, index) => (
            <tr key={index}>
              <td className="border px-2 py-1">
                <input
                  value={row.caseId}
                  onChange={(e) => handleChange(index, "caseId", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
              <td className="border px-2 py-1">
                <input
                  type="date"
                  value={row.hearingDate}
                  onChange={(e) => handleChange(index, "hearingDate", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
              <td className="border px-2 py-1">
                <input
                  value={row.timing}
                  onChange={(e) => handleChange(index, "timing", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
              <td className="border px-2 py-1">
                <input
                  value={row.particular}
                  onChange={(e) => handleChange(index, "particular", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
              <td className="border px-2 py-1">
                <input
                  value={row.lawyerName}
                  onChange={(e) => handleChange(index, "lawyerName", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
              <td className="border px-2 py-1">
                <select
                  value={row.hearingStatus}
                  onChange={(e) => handleChange(index, "hearingStatus", e.target.value)}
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
                  value={row.nextHearing}
                  onChange={(e) => handleChange(index, "nextHearing", e.target.value)}
                  className="w-full text-sm text-center border"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        onClick={handleAddRow}
        className="bg-[#2B4B65] text-white px-3 py-1 rounded hover:bg-[#1f374d]"
      >
        + Add Row
      </button>
    </div>
  );
}
