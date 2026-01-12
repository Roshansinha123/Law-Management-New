import React, { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "../Tablee";
const HearingTable = () => {
  const [caseData, setCaseData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCaseData = async () => {
    try {
      const response = await axios.get(
        "${import.meta.env.VITE_APP_BASE_URL}/client/list-case-records/"
      ); // Replace with your actual API
      setCaseData(response.data || []);
    } catch (error) {
      console.error("Error fetching hearing data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCaseData();
  }, []);

  const columns = [
    { key: "client_id", title: "Client ID" },
    { key: "client_name", title: "Client" },
    { key: "status", title: "Status" },
    { key: "last_hearing", title: "Last Hearing" },
    { key: "next_hearing", title: "Next Hearing" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Case Hearing Schedule</h2>
      <DataTable
        columns={columns}
        data={caseData}
        totalRecords={caseData.length}
        NoDataPlaceholder={loading ? "Loading..." : "No case data available."}
      />
    </div>
  );
};

export default HearingTable;
