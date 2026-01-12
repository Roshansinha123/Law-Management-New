import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import EditProfile from "../Component/Setting/EditProfile";
import NotificationSettings from "../Component/Setting/Notification";
import UpdateNotification from "../Component/Setting/AllNotifications";
import ContactUs from "../Component/Setting/ContactUs";
import AboutUsView from "../Component/Setting/AboutUsView";
import AboutUsEdit from "../Component/Setting/AboutUsEdit";
import TermsAndConditionsView from "../Component/Setting/TermsAndConditionsView";
import TermsAndConditionsEdit from "../Component/Setting/TermsAndConditionsEdit";
import BusinessForm from "../Component/NavbarSetting";

function Setting() {
  const [activeTab, setActiveTab] = useState("businessForm");
  const navigate = useNavigate();

  const tabs = [
    { id: "businessForm", label: "Business Form" },
    { id: "editProfile", label: "Edit Profile" },
    { id: "contactUs", label: "Contact Us" },
    { id: "aboutUs", label: "About Us" },
    { id: "termsAndConditions", label: "Terms and Conditions" },
    { id: "notificationSettings", label: "Notification Settings" },
    { id: "updateNotification", label: "Update Notification" },
    { id: "privacyPolicy", label: "Privacy Policy" },
    { id: "help", label: "Help" },
  ];

  const getBreadcrumbPaths = () => {
    const currentTab = tabs.find((tab) => tab.id === activeTab);
    return [
      { label: "Settings", link: true },
      { label: currentTab?.label || "Business Form", link: false },
    ];
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case "busniessForm":
        return <BusinessForm />;
      case "editProfile":
        return <EditProfile />;
      case "notificationSettings":
        return <NotificationSettings />;
      case "updateNotification":
        return <UpdateNotification />;
      case "contactUs":
        return <ContactUs />;
      case "aboutUs":
        return <AboutUsView onEdit={() => handleTabChange("aboutUsEdit")} />;
      case "aboutUsEdit":
        return <AboutUsEdit onPrevious={() => handleTabChange("aboutUs")} />;
      case "termsAndConditions":
        return (
          <TermsAndConditionsView
            onEdit={() => handleTabChange("termsAndConditionsEdit")}
          />
        );
      case "termsAndConditionsEdit":
        return (
          <TermsAndConditionsEdit
            onPrevious={() => handleTabChange("termsAndConditions")}
          />
        );
      default:
        return <BusinessForm />;
    }
  };

  return (
    <div className="bg-gray-100 p-4">
      {/* Breadcrumb */}
      <div className="flex items-center mb-4 text-sm text-gray-600">
        {getBreadcrumbPaths().map((path, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span className="mx-2">➔</span>}
            <span className={path.link ? "text-[#214162] cursor-pointer" : ""}>
              {path.label}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Main Content */}
      <div className="">
        {/* Tabs */}
        <div className="flex justify-between gap-2 overflow-x-auto mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`flex-1 min-w-max px-4 py-2 text-sm rounded-md whitespace-nowrap transition border ${
                activeTab === tab.id
                  ? "bg-[#2B4B65] text-white font-semibold border-[#2B4B65]"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 border-gray-400"
              }`}
              onClick={() => handleTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="px-4">{renderActiveForm()}</div>
      </div>
    </div>
  );
}

export default Setting;
