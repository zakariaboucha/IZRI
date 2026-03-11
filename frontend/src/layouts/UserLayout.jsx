import React, { useState, useEffect } from 'react';
import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import FAB from "../components/dashboard/FAB";
import { NotificationProvider } from "../context/NotificationContext";

export default function UserLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <NotificationProvider>
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300 font-sans text-gray-900 dark:text-gray-100 overflow-hidden relative selection:bg-blue-500/30">

      {/* 🔹 Background Effects (Animated Gradients for 2026 feel) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-500/10 dark:bg-blue-600/10 blur-[120px] rounded-full animate-pulse-slow"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/10 dark:bg-indigo-600/10 blur-[150px] rounded-full animate-blob"></div>
      </div>

      {/* 🔹 Sidebar Overlay for Mobile */}
      {isMobile && !isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 transition-opacity"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* 🔹 Sidebar (Fixed or Collapsible) */}
      <div className={`z-40 ${isMobile && !isCollapsed ? 'fixed inset-y-0 left-0 shadow-2xl' : 'relative'} h-full`}>
        <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      </div>

      {/* 🔹 Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10 overflow-hidden relative">
        <Topbar
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          isMobile={isMobile}
        />

        <main className="flex-1 overflow-x-hidden overflow-y-auto custom-scrollbar p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl w-full">
            <Outlet />
          </div>
        </main>
      </div>

      {/* 🔹 Global Floating Action Button */}
      <FAB />

    </div>
    </NotificationProvider>
  );
}

