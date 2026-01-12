import {
  FiSearch,
  FiBell,
  FiMessageSquare,
  FiSettings,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { HiOutlineLogout } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import React, { useState, useRef, useEffect } from "react";
import AdminModal from "./AdminModal";

function Navbar() {
  const navigate = useNavigate();
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const adminRef = useRef(null);

  const openAdminModal = () => {
    setIsAdminModalOpen(true);
  };

  const closeAdminModal = () => {
    setIsAdminModalOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest(".mobile-menu-container")) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <div className="sticky top-0 z-40 bg-[#214162] text-white shadow-md">
      <div className="flex items-center justify-between px-4 py-4">
        {/* Left: Logo */}
        <div className="flex items-center">
          <Link
            to="/"
            className="text-xl md:text-2xl font-bold flex items-center gap-1 md:gap-2"
          >
            <span>⚖️</span>
            <span className="text-white font-semibold text-sm md:text-lg">
              Law Firm
            </span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="block lg:hidden">
          <button
            onClick={toggleMobileMenu}
            className="text-white focus:outline-none"
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Desktop: Search (hidden on mobile) */}
        <div className="hidden lg:flex flex-grow mx-8">
          <div className="flex items-center bg-white rounded-md px-3 py-1 w-full max-w-xl text-black">
            <FiSearch className="mr-2 text-gray-500" />
            <input
              type="text"
              placeholder="Search here"
              className="bg-transparent outline-none w-full"
            />
          </div>
        </div>

        {/* Desktop: Right Icons + Profile (hidden on mobile) */}
        <div className="hidden lg:flex items-center gap-4">
          <FiBell className="text-white text-xl cursor-pointer" />
          <FiMessageSquare className="text-white text-xl cursor-pointer" />

          {/* Profile Section */}
          <div className="flex items-center gap-2 border-l border-gray-400 pl-4">
            <img
              src="https://i.pravatar.cc/30"
              alt="Admin"
              className="rounded-full w-8 h-8 object-cover"
            />
            <span
              ref={adminRef}
              className="text-white font-medium cursor-pointer hover:underline bg-blue-500 hover:bg-blue-600 px-2 py-2 rounded-2xl"
              onClick={openAdminModal}
            >
              Admin
            </span>
            <FiSettings
              className="text-white text-xl cursor-pointer"
            //   onClick={() => navigate("/navbar-setting")}
            />
          </div>
        </div>

        {/* Mobile: Quick Access Search Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button onClick={toggleSearch} className="text-white p-1">
            <FiSearch size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="px-4 pb-4 lg:hidden">
          <div className="flex items-center bg-white rounded-md px-3 py-2 w-full text-black">
            <FiSearch className="mr-2 text-gray-500" />
            <input
              type="text"
              placeholder="Search here"
              className="bg-transparent outline-none w-full"
              autoFocus
            />
            <button onClick={toggleSearch} className="text-gray-500">
              <FiX size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden mobile-menu-container">
          <div className="bg-[#1a334d] shadow-lg py-4 px-6 space-y-4">
            <div className="flex items-center gap-2 pb-4 border-b border-gray-600">
              <img
                src="https://i.pravatar.cc/30"
                alt="Admin"
                className="rounded-full w-8 h-8 object-cover"
              />
              <span
                className="text-white font-medium cursor-pointer hover:underline"
                onClick={() => {
                  openAdminModal();
                  setIsMobileMenuOpen(false);
                }}
              >
                Admin
              </span>
            </div>

            <div className="flex items-center gap-3 py-2">
              <FiBell className="text-white text-xl" />
              <span>Notifications</span>
            </div>

            <div className="flex items-center gap-3 py-2">
              <FiMessageSquare className="text-white text-xl" />
              <span>Messages</span>
            </div>

            <div className="flex items-center gap-3 py-2">
              <FiSettings className="text-white text-xl" />
              <span>Settings</span>
            </div>

            <div className="flex items-center gap-3 py-2 text-red-300">
              <HiOutlineLogout className="text-xl" />
              <span>Logout</span>
            </div>
          </div>
        </div>
      )}

      {/* Admin Modal */}
      <AdminModal
        isOpen={isAdminModalOpen}
        onClose={closeAdminModal}
        anchorRef={adminRef}
      />
    </div>
  );
}

export default Navbar;
