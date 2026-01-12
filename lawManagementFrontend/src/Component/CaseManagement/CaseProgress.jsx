import React, { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import CourtAppearance from "../form/CourtAppearance";
import NotificationSettings from "../form/NotificationSettings";
import CaseProgressBar from "./CaseProgressBar";

export default function CaseProgressPage() {
  const courtRef = useRef(null);
  const notifRef = useRef(null);
  const progressRef = useRef(null);
  const navigate = useNavigate();

  const [buttonColor, setButtonColor] = useState("bg-white"); 

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePrevious = () => {
    setButtonColor("bg-[#2B4B65]");
    navigate(-1);
  };

  const handleSave = () => {
    setButtonColor("bg-[#2B4B65]");
    alert("Data saved!");
  };

  const handleNext = () => {
    setButtonColor("bg-[#2B4B65]");
    navigate("/next-case-progress");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">

      <div className="p-6 space-y-10 flex-grow">
        {/* <div className="flex flex-wrap gap-4">
          <button
            onClick={() => scrollToSection(courtRef)}
            className="border px-4 py-2 rounded-md hover:bg-gray-100"
          >
            Court Appearance
          </button>
          <button
            onClick={() => scrollToSection(notifRef)}
            className="border px-4 py-2 rounded-md hover:bg-gray-100"
          >
            Notification
          </button>
          <button
            onClick={() => scrollToSection(progressRef)}
            className="border px-4 py-2 rounded-md hover:bg-gray-100"
          >
            Case Progress Bar
          </button>
          <button
            onClick={() => navigate("/legal-comments")}
            className="border px-4 py-2 rounded-md hover:bg-gray-100"
          >
            Legal Comments
          </button>
        </div> */}

        <div ref={courtRef}>
          <CourtAppearance />
        </div>
        <div ref={notifRef}>
          <NotificationSettings />
        </div>
        <div ref={progressRef}>
          <CaseProgressBar />
        </div>
      </div>

    </div>
  );
}
