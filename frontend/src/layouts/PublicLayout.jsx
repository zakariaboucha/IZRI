import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">

      {/* 🔹 Navbar */}
      <Navbar />

      {/* 🔹 Page Content */}
      <main className="flex-1 bg-gray-50">
        <Outlet />
      </main>

      {/* 🔹 Footer */}
      <footer className="bg-gray-800 text-white text-center py-4">
        © {new Date().getFullYear()} Optique Izri. All rights reserved.
      </footer>
    </div>
  );
}