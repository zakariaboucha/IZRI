import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/public/Navbar";
import Footer from "../components/public/Footer";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
      {/* Navbar */}
      <Navbar />
      
      <main className="flex-1 bg-gray-50 dark:bg-gray-900 transition-colors duration-500">
        <Outlet />
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}