import React from "react";
import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

export default function CaseProgressBar() {
  const progressData = [0, 50, 70, 100];

  return (
    <div className="mt-8 px-4">
      <h2 className="text-xl font-semibold mb-6">Case Progress Bar</h2> {/* Title aligned left */}
      <div className="flex flex-wrap justify-center gap-30">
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
  );
}
