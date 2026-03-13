import { useEffect, useState, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import SideBar from "../components/admin/SideBar";
import AdminTopbar from "../components/admin/TopBar";
import gsap from "gsap";

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const contentRef = useRef(null);
  
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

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

  // Page Transition Animation
  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(contentRef.current, 
        { 
          opacity: 0, 
          y: 10,
          filter: "blur(4px)"
        }, 
        { 
          opacity: 1, 
          y: 0, 
          filter: "blur(0px)",
          duration: 0.4, 
          ease: "power2.out" 
        }
      );
    }
  }, [location.pathname]);

  return (
    <div className="flex h-screen bg-[#F9FAFB] dark:bg-[#0E1217] text-gray-900 dark:text-gray-100 font-sans overflow-hidden transition-colors duration-300">
      
      <SideBar collapsed={collapsed} />

      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        <header className="flex-none z-30">
          <AdminTopbar
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            dark={dark}
            setDark={setDark}
          />
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F9FAFB] dark:bg-[#0E1217] p-8 pb-20 relative transition-colors scroll-smooth custom-scrollbar">
          <div ref={contentRef} className="max-w-[1600px] mx-auto w-full">
            <Outlet />
          </div>
        </main>
        
      </div>
    </div>
  );
}