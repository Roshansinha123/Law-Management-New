import React, { useState } from "react";

const TodoList = ({ item, index, deleteTodo, toggleEditMode, saveUpdatedText }) => {
  const [editedText, setEditedText] = useState(item.text);

  return (
    <div className="bg-gray-200 my-2 p-3 rounded max-w-lg w-full mx-auto shadow flex justify-between items-center">
      {item.isEditing ? (
        <input
          className="border p-1 rounded w-full mr-2"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
        />
      ) : (
        <span className="flex-1 text-left">{item.text}</span>
      )}

      <div className="flex gap-2 ml-2">
        {item.isEditing ? (
          <button
            className="text-green-600 hover:underline"
            onClick={() => saveUpdatedText(index, editedText)}
          >
            Save
          </button>
        ) : (
          <button
            className="text-yellow-500 hover:underline"
            onClick={() => toggleEditMode(index)}
          >
            Edit
          </button>
        )}

        <button
          className="text-red-500 hover:underline"
          onClick={() => deleteTodo(index)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoList;
