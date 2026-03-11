import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  Heart,
  ShoppingCart,
  User,
  Moon,
  Sun,
  Search,
  Menu,
  X,
  ChevronDown,
  Glasses,
  LogOut,
  Settings,
  Package
} from "lucide-react";
import { useDarkMode } from "../../context/DarkModeContext";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/userContext";

const shopCategories = [
  { name: 'Eyeglasses', image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=200&h=200', link: '/shop?category=eyeglasses' },
  { name: 'Sunglasses', image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=200&h=200', link: '/shop?category=sunglasses' },
  { name: 'Contact Lenses', image: 'https://images.unsplash.com/photo-1555597408-26bc0e5d0c8b?auto=format&fit=crop&q=80&w=200&h=200', link: '/shop?category=contact-lenses' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1582142306909-195724d33ffc?auto=format&fit=crop&q=80&w=200&h=200', link: '/shop?category=accessories' },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { cartCount } = useCart();
  const { user } = useAuth(); // Assume we have a global logout function if needed later

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileRef = useRef(null);

  // Scroll handler for glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname]);

  // Click outside to close profile dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop', hasMegaMenu: true },
    { name: 'Eye Tests', path: '/eye-tests' },
    { name: 'Appointments', path: '/appointments' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
          ? "bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl border-b border-white/20 dark:border-slate-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
          : "bg-transparent py-2"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Left: Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="p-2 bg-blue-600/10 dark:bg-blue-400/10 rounded-xl group-hover:bg-blue-600/20 dark:group-hover:bg-blue-400/20 transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                  <Glasses className="w-8 h-8 text-blue-700 dark:text-cyan-400" strokeWidth={1.5} />
                </div>
                <span className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                  Optique<span className="text-cyan-500">.</span>
                </span>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div key={link.name} className="group/nav relative">
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-1 ${location.pathname === link.path
                      ? "text-blue-600 dark:text-cyan-400 bg-blue-50/50 dark:bg-slate-800/50"
                      : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/50"
                      }`}
                  >
                    <span className="relative">
                      {link.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 group-hover/nav:w-full group-hover/nav:shadow-[0_0_8px_rgba(34,211,238,0.8)]"></span>
                    </span>
                    {link.hasMegaMenu && <ChevronDown size={14} className="group-hover/nav:rotate-180 transition-transform duration-300 ml-1" />}
                  </Link>

                  {/* Mega Menu (Shop) */}
                  {link.hasMegaMenu && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-6 opacity-0 invisible group-hover/nav:opacity-100 group-hover/nav:visible transition-all duration-300 ease-in-out w-[800px] z-[60]">
                      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl rounded-2xl shadow-2xl dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-slate-200/50 dark:border-slate-700/50 p-6 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-cyan-50/20 dark:from-blue-900/10 dark:to-cyan-900/10 pointer-events-none" />
                        <div className="relative z-10 grid grid-cols-4 gap-6">
                          {shopCategories.map((category) => (
                            <Link
                              key={category.name}
                              to={category.link}
                              className="group/item flex flex-col items-center gap-3 p-3 rounded-xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-all duration-300"
                            >
                              <div className="w-full aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                                <img
                                  src={category.image}
                                  alt={category.name}
                                  className="w-full h-full object-cover transform group-hover/item:scale-110 transition-transform duration-700 ease-out"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover/item:bg-transparent transition-colors duration-300" />
                              </div>
                              <span className="font-medium text-slate-800 dark:text-slate-200 group-hover/item:text-blue-600 dark:group-hover/item:text-cyan-400 transition-colors">
                                {category.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
                title="Toggle dark mode"
              >
                {isDarkMode ? <Sun size={20} strokeWidth={1.5} /> : <Moon size={20} strokeWidth={1.5} />}
              </button>

              <button className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 relative group">
                <Search size={20} strokeWidth={1.5} />
              </button>

              <Link
                to="/wishlist"
                className="p-2 text-slate-500 hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
              >
                <Heart size={20} strokeWidth={1.5} />
              </Link>

              <Link
                to="/cart"
                className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300 relative"
              >
                <ShoppingCart size={20} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 translate-x-1/4 -translate-y-1/4 bg-blue-600 dark:bg-cyan-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* User Profile Dropdown */}
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="p-2 text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-300"
                >
                  <User size={20} strokeWidth={1.5} />
                </button>

                <div className={`absolute right-0 mt-2 w-48 bg-white/95 dark:bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 py-2 transition-all duration-300 origin-top-right z-50 ${isProfileOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                  }`}>
                  {!user ? (
                    <>
                      <Link to="/login" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                        Login
                      </Link>
                      <Link to="/register" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                        Register
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                        <Settings size={14} /> Dashboard
                      </Link>
                      <Link to="/orders" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                        <Package size={14} /> Orders
                      </Link>
                      <Link to="/dashboard/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">
                        <User size={14} /> Profile
                      </Link>
                      <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>
                      <button className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 dark:text-rose-400 hover:bg-red-50 dark:hover:bg-rose-950/30 transition-colors text-left">
                        <LogOut size={14} /> Logout
                      </button>
                    </>
                  )}
                </div>
              </div>

              {/* Book Eye Test Button */}
              <div className="ml-2 pl-2 border-l border-slate-200 dark:border-slate-700/50">
                <Link
                  to="/eye-tests"
                  className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_4px_15px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_25px_rgba(6,182,212,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 inline-block"
                >
                  Book Eye Test
                </Link>
              </div>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="lg:hidden flex items-center gap-4">
              <Link to="/cart" className="relative p-2 text-slate-600 dark:text-slate-300">
                <ShoppingCart size={24} strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-blue-600 dark:bg-cyan-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 text-slate-600 dark:text-slate-300 focus:outline-none"
              >
                <Menu size={28} strokeWidth={1.5} />
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${isMobileMenuOpen ? "opacity-100 visible translate-x-0" : "opacity-0 invisible translate-x-full"
          }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center p-6 border-b border-slate-200/50 dark:border-slate-800/50">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-600/10 dark:bg-blue-400/10 rounded-xl">
                <Glasses className="w-8 h-8 text-blue-700 dark:text-cyan-400" strokeWidth={1.5} />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-800 dark:text-white">
                Optique<span className="text-cyan-500">.</span>
              </span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          {/* Mobile Quick Actions */}
          <div className="flex justify-around p-6 border-b border-slate-200/50 dark:border-slate-800/50">
            <button onClick={toggleDarkMode} className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-full">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </div>
              <span className="text-xs font-medium">Theme</span>
            </button>
            <button className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-full">
                <Search size={20} />
              </div>
              <span className="text-xs font-medium">Search</span>
            </button>
            <Link to="/wishlist" className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-full">
                <Heart size={20} />
              </div>
              <span className="text-xs font-medium">Wishlist</span>
            </Link>
            <Link to="/dashboard/profile" className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400">
              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-full">
                <User size={20} />
              </div>
              <span className="text-xs font-medium">Profile</span>
            </Link>
          </div>

          {/* Mobile Links */}
          <div className="flex-1 p-6 flex flex-col gap-2">
            {[...navLinks, { name: 'Login', path: '/login' }].map((link, i) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-2xl font-semibold text-slate-800 dark:text-slate-200 py-4 border-b border-slate-100 dark:border-slate-800/50 flex justify-between items-center group"
              >
                <span className="group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                  {link.name}
                </span>
                {link.hasMegaMenu && <ChevronDown size={20} className="text-slate-400" />}
              </Link>
            ))}
          </div>

          {/* Mobile CTA */}
          <div className="p-6 pb-10">
            <Link
              to="/eye-tests"
              className="w-full flex justify-center py-4 rounded-full text-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-[0_4px_25px_rgba(6,182,212,0.4)] transition-all"
            >
              Book Eye Test
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;