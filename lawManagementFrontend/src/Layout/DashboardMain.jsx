import React from "react";
import {
  FiFolder,
  FiFileText,
  FiCalendar,
  FiUpload,
  FiUsers,
  FiArchive,
  FiClock,
  FiClipboard,
  FiBookOpen,
  FiSearch,
  FiSettings,
} from "react-icons/fi";
import DashboardCard from "../Component/DashboardCard";

const DashboardMain = () => {
  const cards = [
    {
      title: "Client Management",
      icon: <FiFileText />,
      path: "/client-personal-details",
    },
    {
      title: "Case Management",
      icon: <FiFileText />,
      path: "/case-management",
    },
    { title: "Legal Document Management", icon: <FiArchive />, path: "/legal-document" },
    {
      title: "Appointment Schedule",
      icon: <FiCalendar />,
      path: "/appointment-schedule",
    },
    {
      title: "Billing And Invoice Management",
      icon: <FiBookOpen />,
      path: "/billing-invoice-manage",
    },
    {
      title: "Legal Case Search & Case Law Reference",
      icon: <FiSearch />,
      path: "legal-case-search",
    },
     {
      title: "Lawyer & Staff Management",
      icon: <FiFileText />,
      path: "/lawyer-staff-management",
    },
    {
      title: "Compliance & Regulatoy Form",
      icon: <FiClipboard />,
      path: "/lawyer-license-renewal-form",
    },
    {
      title: "Client Self Service Portal",
      icon: <FiUsers />,
      path: "/client-self-service-portal",
    },
    {
      title: "Multi-Court-Jurisdiction-Support",
      icon: <FiUpload />,
      path: "/multi-court-jurisdiction-support",
    },
    {
      title: "Evidence & Witness Management",
      icon: <FiArchive />,
      path: "/eidence-witness-management",
    },
     
    {
      title: "Online Submission Court Form",
      icon: <FiFileText />,
      path: "/online-case-submission",
    },
    {
     title : "Client Communication And CRM",
     icon : <FiArchive/>,
     path: "/secure-message-and-chat",
    },
     {
      title: "Settings",
      icon: <FiSettings />,
      path: "/setting",
    },
  ];

  return (
    <div className="p-6  bg-gray-100 rounded-xl max-w-full mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 shadow-xl">
      {cards.map((card, index) => (
        <DashboardCard
          key={index}
          title={card.title}
          icon={card.icon}
          path={card.path}
        />
      ))}
    </div>
  );
};

export default DashboardMain;
