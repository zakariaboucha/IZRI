import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin/Sidebar";
import AdminTopbar from "../components/admin/TopBar";


export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
    const [dark, setDark] = useState(() => {
    // 1️⃣ Check localStorage
    const saved = localStorage.getItem("theme");

    if (saved) {
      return saved === "dark";
    }

    // 2️⃣ If no saved theme → detect system
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  })

  // ✅ نخلي dark mode يتحكم مباشرة فـ html
  useEffect(() => {
    const root = document.documentElement;

    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">

      {/* Sidebar */}
      <Sidebar collapsed={collapsed} />

      {/* Main Section */}
      <div className="flex-1 flex flex-col">

        {/* Topbar ثابتة */}
        <div className="sticky top-0 z-40 backdrop-blur-xl bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
          <AdminTopbar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            dark={dark}
            setDark={setDark}
          />
        </div>

        {/* Page Content */}
        <main className="flex-1 p-8 relative text-gray-800 dark:text-gray-200 transition-all duration-300">
          <Outlet />
        </main>

      </div>
    </div>
  );
}