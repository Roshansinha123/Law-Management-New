import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import CourtHearingCalendar from "./ApoitmentAndMeetingSceduling/CourtHearingCalendar";
import ClientMeetingScheduler from "./ApoitmentAndMeetingSceduling/ClientMeetingScheduler";
import TaskManagement from "./ApoitmentAndMeetingSceduling/TaskManagement";
import CaseDeadlineAlerts from "./ApoitmentAndMeetingSceduling/CaseDeadlineAlerts";

function AppointmentTable() {
  const [activeTab, setActiveTab] = useState("Court Hearing Calendar");
  const navigate = useNavigate();

  const tabs = [
    "Court Hearing Calendar",
    "Client Meeting Scheduler",
    "Task Management",
    "Case Deadline Alerts",
  ];

  const getFormTitle = () => {
    return activeTab;
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case "Court Hearing Calendar":
        return <CourtHearingCalendar />;
      case "Client Meeting Scheduler":
        return <ClientMeetingScheduler />;
      case "Task Management":
        return <TaskManagement />;
      case "Case Deadline Alerts":
        return <CaseDeadlineAlerts />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Breadcrumb Header */}
      {/* <div className="text-[#080808] p-4">
        <div className="container mx-auto flex text-[#080808] items-center">
          <button className="flex items-center text-[#080808] mr-6 text-sm">
            <ArrowLeft
              className="cursor-pointer"
              onClick={() => navigate(-1)}
            />
            <span className="ml-2">Appointment & Meeting Scheduling</span>
          </button>
          <span className="text-sm mx-2">➔</span>
          <span className="text-sm font-medium">{getFormTitle()}</span>
        </div>
      </div> */}
      <div className="text-[#080808] p-4 bg-gray-100 mb-10">
  <div className="container mx-auto flex flex-wrap items-center text-xl text-[#080808]">
    <span
      className="cursor-pointer hover:underline mr-2"
      onClick={() => navigate("/appointment-scheduling")}
    >
      Appointment & Meeting Scheduling
    </span>
    <span className="mx-1">❯</span>
    <span className="font-medium">{getFormTitle()}</span>
  </div>
</div>


      {/* Tab Buttons */}
      <div className="flex justify-between gap-2 overflow-x-auto mb-6 px-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
              activeTab === tab
                ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Render Active Form */}
      <div className="container p-4">
        <div className="bg-gray-100 p-4">{renderActiveForm()}</div>
      </div>
    </div>
  );
}

export default AppointmentTable;
