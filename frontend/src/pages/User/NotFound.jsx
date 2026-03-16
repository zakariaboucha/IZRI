import { Link } from "react-router-dom";
import { Glasses, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center max-w-lg">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="p-5 rounded-full bg-black text-white">
            <Glasses size={40} />
          </div>
        </div>

        {/* 404 */}
        <h1 className="text-7xl font-bold text-gray-900 mb-4">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-500 mb-8">
          The page you are looking for doesn't exist or has been moved.
          Let's get you back to clear vision.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

      </div>
    </div>
  );
}