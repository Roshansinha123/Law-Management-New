
import React from "react";

const BreadCrumb = ({ paths }) => {
  return (
    <div className="flex justify-between items-center mb-7">
      <div className="text-xl text-gray-800 space-x-1">
        {paths.map((path, index) => (
          <span key={index}>
            <span
              className={`${
                path.link ? "text-gray-800 cursor-pointer hover:underline" : "text-gray-800"
              }`}
              onClick={() =>
                path.onClick ? path.onClick() : (path.link && window.history.back())
              }
            >
              {path.label}
            </span>
            {index < paths.length - 1 && <span className="mx-1">&nbsp;❯&nbsp;</span>}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BreadCrumb;
