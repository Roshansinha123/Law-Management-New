import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const CaseCardMenu = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    if (path === "case-record") {
      navigate("/case-steaper");
    }
    if (path === "case-progress") {
      navigate("/case-progress");
    }
    if (path === "case-report") {
      navigate("/case-report");
    }
  };

  return (
    <div className="p-4 w-full">

      <div className="flex items-center mb-6 gap-2 p-4">
        <ArrowLeft className="cursor-pointer" onClick={() => navigate(-1)} />
        <h1 className="text-xl font-semibold">Case Management</h1>
      </div>

      <div className="flex justify-center gap-6 mt-10 flex-wrap">
        {["Case Record", "Case Progress", "Case Report"].map((item) => (
          <div
            key={item}
            onClick={() => handleNavigation(item.toLowerCase().replace(/\s/g, "-"))}
            className="group w-[250px] cursor-pointer px-10 py-16 rounded-lg shadow bg-white 
                       hover:bg-[#25485F] hover:shadow-lg transition transform hover:scale-105 duration-300 text-center"
          >
            <h2 className="text-lg font-semibold text-gray-800 group-hover:text-white">
              {item}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseCardMenu;
