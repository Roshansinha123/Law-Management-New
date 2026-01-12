import React, { useState } from "react";

const TodoInput = ({ addList }) => {
  const [inputText, setInputText] = useState("");

  return (
    <div className="flex flex-col items-center">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <h1 className="text-3xl font-semibold text-center mb-4">Todo App</h1>
        <div className="flex mb-4">
          <input
            type="text"
            className="p-2 border border-gray-300 rounded-l-md w-full"
            placeholder="Add a new task"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <button
            className="p-2 bg-blue-500 text-white rounded-r-md"
            onClick={() => {
              if (inputText.trim() !== "") {
                addList(inputText);
                setInputText("");
              }
            }}
          >
            Add+
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoInput;
