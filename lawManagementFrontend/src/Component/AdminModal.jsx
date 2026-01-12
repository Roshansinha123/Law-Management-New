import React, { useEffect, useState, useRef } from "react";
import { HiOutlineLogout } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

function AdminModal({ isOpen, onClose, anchorRef }) {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({
    username: "",
    email: "",
  });
  const [isLoading, setIsLoading] = useState(true);
  const modalRef = useRef(null);


  const [modalPosition, setModalPosition] = useState({ top: 0, left: 0 });

  // Calculate and set the modal position when it opens
  useEffect(() => {
    if (isOpen && anchorRef && anchorRef.current) {
      const rect = anchorRef.current.getBoundingClientRect();
      setModalPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX - 140 + rect.width / 2, 
      });
    }
  }, [isOpen, anchorRef]);

  // Handle clicks outside the modal to close it
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target) &&
        anchorRef.current &&
        !anchorRef.current.contains(event.target)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, anchorRef]);

  
  useEffect(() => {
    if (isOpen) {
      fetchUserData();
    }
  }, [isOpen]);

  const fetchUserData = async () => {
    setIsLoading(true);
    const token = localStorage.getItem("access_token");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_APP_BASE_URL}/superuser-info/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, 
          },
        }
        );
        console.log("resposne",response)

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();

      // Extract from nested "user" object in API response
      setUserData({
        username: data.user.name,
        email: data.user.email,
      });
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData({
        username: "Admin",
        email: "admin@gmail.com",
      });
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 500);
    }
  };
  

  const handleLogout = () => {
    
    localStorage.removeItem("authToken");
    sessionStorage.clear();
    navigate("/login");
    onClose();
  };

  
  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed z-50 bg-white rounded-lg shadow-xl border border-gray-200 w-64"
      style={{
        top: `${modalPosition.top}px`,
        left: `${modalPosition.left}px`,
      }}
    >
      <div className="p-4">
        {/* Close button */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-medium">Your Profile</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        {isLoading ? (
          <div className="py-6 flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-800"></div>
          </div>
        ) : (
          <>
            {/* User info */}
            <div className="mb-4">
              <div className="flex items-center justify-center mb-4">
                <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-xl font-bold">
                  {userData.username.charAt(0)}
                </div>
              </div>

              <div className="text-center">
                <h4 className="font-medium text-gray-800">
                  {userData.username}
                </h4>
                <p className="text-sm text-gray-500">{userData.email}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-200 my-3"></div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="w-full mt-2 py-2 px-4 flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              <HiOutlineLogout className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminModal;