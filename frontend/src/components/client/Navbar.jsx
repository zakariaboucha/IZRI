import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      <div className="text-2xl font-bold text-blue-600">Optique</div>
      <ul className="flex gap-6">
        <li className="hover:text-blue-700 cursor-pointer transition">Home</li>
        <li className="hover:text-blue-700 cursor-pointer transition">Products</li>
        <li className="hover:text-blue-700 cursor-pointer transition">Categories</li>
        <li className="hover:text-blue-700 cursor-pointer transition">About</li>
        <li className="hover:text-blue-700 cursor-pointer transition">Contact</li>
      </ul>
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">
          Cart 🛒
        </button>
      </div>
    </nav>
  );
};

export default Navbar;