import React from "react";
import { useNavigate } from "react-router-dom";

const DashboardCard = ({ title, icon, path }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="group flex items-center justify-start gap-4 px-10 py-10 rounded-lg shadow bg-white 
             hover:bg-[#25485F] hover:shadow-lg transition transform hover:scale-105 duration-300 cursor-pointer"
    >
      <div className="text-2xl text-gray-700 group-hover:text-white">{icon}</div>
      <h2 className="text-base font-semibold text-gray-800 group-hover:text-white">{title}</h2>
    </div>

  );
};

export default DashboardCard;
