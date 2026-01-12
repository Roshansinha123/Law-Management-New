import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { FaEye, FaCheckCircle, FaBook, FaPlus } from "react-icons/fa";
import { AiFillEdit, AiFillDelete } from "react-icons/ai";
import { RiBillLine } from "react-icons/ri";
import { IoDocumentText } from "react-icons/io5";
import { X } from "lucide-react";

const ActionDropdown = ({
  isOpen,
  anchorRef,
  onView,
  onEdit,
  onDelete,
  onApprove,
  onAddCases,
  onReceipt,
  onLedger,
  onReportGeneration,
}) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const dropdownRef = useRef(null);

  // Calculate and set dropdown position when opened
  useEffect(() => {
    if (isOpen && anchorRef?.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;

      // Estimate dropdown height based on available actions
      const actionCount = [
        onView,
        onEdit,
        onDelete,
        onApprove,
        onAddCases,
        onReceipt,
        onLedger,
        onReportGeneration,
      ].filter(Boolean).length;

      const estimatedHeight = actionCount * 40; // 40px per action item

      // Calculate optimal position
      let topPosition;
      if (rect.bottom + estimatedHeight > viewportHeight) {
        // Place above button if not enough space below
        topPosition = rect.top - estimatedHeight;
        if (topPosition < 0) topPosition = 10; // If not enough space above, just place at top
      } else {
        topPosition = rect.bottom + 5;
      }

      // Ensure dropdown isn't positioned off-screen horizontally
      let leftPosition = rect.right - 190;
      if (leftPosition + 190 > viewportWidth) {
        leftPosition = viewportWidth - 200;
      }
      if (leftPosition < 10) {
        leftPosition = 10;
      }

      setPosition({
        top: topPosition + window.scrollY,
        left: leftPosition + window.scrollX,
      });
    }
  }, [isOpen, anchorRef]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        anchorRef?.current &&
        !anchorRef.current.contains(event.target)
      ) {
        // We'll need to pass a close function from the parent component
        // for now, we'll leave this as a comment
        // onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, anchorRef]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={dropdownRef}
      className="fixed z-50 bg-white shadow-lg rounded-md border w-48"
      style={{ top: position.top, left: position.left }}
    >
      <ul className="text-left">
        {onView && (
          <li>
            <button
              onClick={onView}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-500 hover:text-white flex items-center gap-2"
            >
              <FaEye className="text-green-500" />
              <span>View</span>
            </button>
          </li>
        )}
        {onEdit && (
          <li>
            <button
              onClick={onEdit}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-yellow-500 hover:text-white flex items-center gap-2"
            >
              <AiFillEdit className="text-blue-500" />
              <span>Edit</span>
            </button>
          </li>
        )}
        {onDelete && (
          <li>
            <button
              onClick={onDelete}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-red-500 hover:text-white flex items-center gap-2"
            >
              <AiFillDelete className="text-red-500" />
              <span>Delete</span>
            </button>
          </li>
        )}
        {onAddCases && (
          <li>
            <button
              onClick={onAddCases}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-purple-500 hover:text-white flex items-center gap-2"
            >
              <FaPlus className="text-green-500" />
              <span>Add Case</span>
            </button>
          </li>
        )}
        {onApprove && (
          <li>
            <button
              onClick={onApprove}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-green-500 hover:text-white flex items-center gap-2"
            >
              <FaCheckCircle className="text-green-500" />
              <span>Approve</span>
            </button>
          </li>
        )}
        {onReceipt && (
          <li>
            <button
              onClick={onReceipt}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-yellow-500 hover:text-white flex items-center gap-2"
            >
              <RiBillLine className="text-yellow-600" />
              <span>Receipt</span>
            </button>
          </li>
        )}
        {onLedger && (
          <li>
            <button
              onClick={onLedger}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-purple-500 hover:text-white flex items-center gap-2"
            >
              <FaBook className="text-purple-600" />
              <span>Ledger</span>
            </button>
          </li>
        )}
        {onReportGeneration && (
          <li>
            <button
              onClick={onReportGeneration}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-green-500 hover:text-white flex items-center gap-2"
            >
              <IoDocumentText className="text-green-500" />
              <span>Report</span>
            </button>
          </li>
        )}
      </ul>
    </div>,
    document.body
  );
};

export default ActionDropdown;