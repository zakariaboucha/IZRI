import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Heart, ShoppingCart, User, Moon, Sun } from "lucide-react";
import { useDarkMode } from "../../context/DarkModeContext";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/userContext";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { cartCount } = useCart();
  const { user } = useAuth();

  const handleAuthClick = () => {
    if (user) {
      navigate('/dashboard/profile');
    } else {
      navigate('/login');
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center sticky top-0 z-50">
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition">
        IZRI
      </Link>

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-6">
        <li>
          <Link 
            to="/" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link 
            to="/products" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/products' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            Products
          </Link>
        </li>
        <li>
          <Link 
            to="/eye-tests" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/eye-tests' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            Eye Tests
          </Link>
        </li>
        <li>
          <Link 
            to="/appointments" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/appointments' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            Appointments
          </Link>
        </li>
        <li>
          <Link 
            to="/about" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/about' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            About
          </Link>
        </li>
        <li>
          <Link 
            to="/contact" 
            className={`hover:text-blue-700 dark:hover:text-blue-300 cursor-pointer transition ${location.pathname === '/contact' ? 'text-blue-700 dark:text-blue-400 font-semibold' : 'text-gray-700 dark:text-gray-300'}`}
          >
            Contact
          </Link>
        </li>
      </ul>

      {/* Right Side Actions */}
      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button 
          onClick={toggleDarkMode}
          className="hover:text-gray-600 dark:hover:text-gray-300 transition p-2"
          title="Toggle dark mode"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Wishlist */}
        <button className="hover:text-red-500 dark:hover:text-red-400 transition p-2">
          <Heart size={20} />
        </button>

        {/* Cart */}
        <Link 
          to="/cart" 
          className={`hover:text-blue-600 dark:hover:text-blue-400 transition p-2 relative ${location.pathname === '/cart' ? 'text-blue-600 dark:text-blue-400' : ''}`}
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </Link>

        {/* Login/Profile */}
        <button 
          onClick={handleAuthClick}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        >
          <User size={18} />
          <span className="hidden md:inline">
            {user ? 'Profile' : 'Login'}
          </span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;