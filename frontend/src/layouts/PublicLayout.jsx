import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/client/Navbar";

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      
      <main className="flex-1 bg-gray-50">
        <Outlet />
      </main>

      
    </div>
  );
}