import React, { useState } from "react";

export default function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    sms: null,
    email: null,
    whatsapp: null,
    calendar: null,
  });

  const handleChange = (type, value) => {
    setNotifications({ ...notifications, [type]: value });
  };

  const getRadioClass = (isSelected) => {
    return isSelected ? "text-[#2B4B65] font-medium" : "text-gray-600";
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Notification</h2>
      {["sms", "email", "whatsapp", "calendar"].map((type) => (
        <div key={type} className="flex items-center mb-4">
          <label className="w-48 capitalize">
            {type.replace(/([A-Z])/g, " $1")} Notification
          </label>

          {/* Yes Option */}
          <label className={`flex items-center mr-6 cursor-pointer ${getRadioClass(notifications[type] === true)}`}>
            <input
              type="radio"
              name={type}
              onChange={() => handleChange(type, true)}
              checked={notifications[type] === true}
              className="appearance-none w-4 h-4 border border-gray-400 rounded-sm checked:bg-[#2B4B65] checked:border-transparent mr-2"
            />
            Yes
          </label>

          {/* No Option */}
          <label className={`flex items-center cursor-pointer ${getRadioClass(notifications[type] === false)}`}>
            <input
              type="radio"
              name={type}
              onChange={() => handleChange(type, false)}
              checked={notifications[type] === false}
              className="appearance-none w-4 h-4 border border-gray-400 rounded-sm checked:bg-[#2B4B65] checked:border-transparent mr-2"
            />
            No
          </label>
        </div>
      ))}
    </div>
  );
}
