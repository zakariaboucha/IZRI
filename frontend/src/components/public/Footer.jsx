import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-900 py-10 mt-16">
      <div className="max-w-6xl mx-auto flex flex-wrap justify-between gap-8">
        <div>
          <h3 className="font-bold text-xl mb-4">Optique</h3>
          <p>High quality optical glasses store.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Contact</h4>
          <p>info@optique.com</p>
          <p>+212 6 XX XX XX XX</p>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Follow Us</h4>
          <div className="flex gap-4 text-2xl">
            <a href="#" className="hover:text-blue-600 transition">📘</a>
            <a href="#" className="hover:text-blue-600 transition">📸</a>
            <a href="#" className="hover:text-blue-600 transition">🐦</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;