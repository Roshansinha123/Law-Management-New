import React, { useRef } from "react";
import * as XLSX from "xlsx";
import data from "../utils/excel_data.json";

const List_of_cases = () => {
  const tableRef = useRef(null);

  const handleExport = () => {
    const ws = XLSX.utils.table_to_sheet(tableRef.current);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Case_Data");
    XLSX.writeFile(wb, "Case_Data.xlsx");
  };
  
  return (
    <div className="text-black">
      <h1 className="text-xl font-bold mb-4">Case Data Table</h1>

      {/* Table */}
      <table
        ref={tableRef}
        className="table-auto w-full border-collapse border-2 border-black"
      >
        <thead>
          <tr>
            {Object.keys(data[0]).map((key) => (
              <th key={key} className="border border-black text-black p-2 ">
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              {Object.values(item).map((value, i) => (
                <td key={i} className="border border-black p-2">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Export to Excel Button */}
      <button
        onClick={handleExport}
        className="bg-blue-500 cursor-pointer rounded-lg text-white px-4 py-2 mt-4"
      >
        Export to Excel
      </button>
    </div>
  );
};

export default List_of_cases;
