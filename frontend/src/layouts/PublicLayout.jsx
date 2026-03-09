import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/public/Navbar";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Navbar */}
      <Navbar />
      
      <main className="flex-1 bg-gray-50 dark:bg-gray-900">
        <Outlet />
      </main>
    </div>
  );
}