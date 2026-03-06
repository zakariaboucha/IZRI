import { useState, useRef, useEffect } from "react";
import { FiUser, FiSettings, FiLogOut } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/userContext.jsx";

export default function ProfileDropdown() {
  const { logout, user } = useAuth();
  const [openProfile, setOpenProfile] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpenProfile(!openProfile)}
        className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-200/30 dark:hover:bg-gray-700/30 transition"
      >
        <FiUser className="text-gray-700 dark:text-gray-200 text-2xl" />
        <span className="hidden md:block text-gray-900 dark:text-white font-medium">
          {user?.name || "Admin"}
        </span>
      </button>

      <AnimatePresence>
        {openProfile && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 p-2"
          >
            <button className="flex items-center w-full px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
              <FiSettings className="mr-2" /> Settings
            </button>
            <button
              onClick={logout}
              className="flex items-center w-full px-4 py-2 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition"
            >
              <FiLogOut className="mr-2" /> Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}