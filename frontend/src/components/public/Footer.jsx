import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Glasses, 
  Phone, 
  Mail, 
  MapPin 
} from "lucide-react";
import { getPublicSettings } from "../../api/settings";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const fetchSettings = async () => {
      const data = await getPublicSettings();
      if (data) {
        setSettings(data);
      }
    };
    fetchSettings();
  }, []);

  // Default fallback values
  const siteName = settings?.site?.name || "Optique";
  const description = settings?.site?.description || "Defining the future of eyewear with premium collections and advanced optical care.";
  const phone = settings?.site?.phone || "+212 600-000-000";
  const email = settings?.site?.email || "info@optique.com";
  const address = settings?.site?.address || "60 Rue KHALID IBN ELOUALID, Nador, Morocco";

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 pt-20 pb-10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand & Social Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group inline-flex">
              <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl text-white shadow-lg group-hover:shadow-blue-500/20 transition-all">
                <Glasses className="w-6 h-6" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white transition-colors duration-500">
                {siteName}<span className="text-cyan-500">.</span>
              </span>
            </Link>
            <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed transition-colors duration-500">
              {description}
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, href: settings?.social?.facebook || "#", color: "hover:text-blue-600" },
                { icon: Twitter, href: settings?.social?.twitter || "#", color: "hover:text-blue-400" },
                { icon: Instagram, href: settings?.social?.instagram || "#", color: "hover:text-pink-600" },
                { icon: Linkedin, href: settings?.social?.linkedin || "#", color: "hover:text-blue-700" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-full bg-gray-50 dark:bg-gray-900 text-gray-400 ${social.color} transition-all duration-300 hover:scale-110 border border-transparent dark:border-gray-800`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-gray-900 dark:text-white mb-6 transition-colors duration-500">
              Shop
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Men's Glasses", path: "/shop?gender=Men" },
                { name: "Women's Glasses", path: "/shop?gender=Women" },
                { name: "Sunglasses", path: "/shop" },
                { name: "Contact Lenses", path: "/shop" }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Eye Tests Column */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-gray-900 dark:text-white mb-6 transition-colors duration-500">
              Eye Tests
            </h4>
            <ul className="space-y-4">
              {[
                { name: "Book Appointment", path: "/appointments" },
                { name: "Testing Process", path: "/eye-tests" },
                { name: "Pricing", path: "/contact" },
                { name: "Insurance", path: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-gray-900 dark:text-white mb-6 transition-colors duration-500">
              Company
            </h4>
            <ul className="space-y-4">
              {[
                { name: "About Us", path: "/about" },
                { name: "Our Stores", path: "/contact" },
                { name: "Careers", path: "/contact" },
                { name: "Press", path: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-300">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-sm font-bold tracking-wider uppercase text-gray-900 dark:text-white mb-6 transition-colors duration-500">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-500 dark:text-gray-400 transition-colors duration-500">
                <Phone className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span className="text-sm">{phone}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-500 dark:text-gray-400 transition-colors duration-500">
                <Mail className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                <span className="text-sm">{email}</span>
              </li>
              <li className="flex items-start gap-3 text-gray-500 dark:text-gray-400 transition-colors duration-500">
                <MapPin className="w-4 h-4 text-blue-600 dark:text-cyan-400 mt-1" />
                <span className="text-sm">{address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 transition-colors duration-500">
          <p className="text-sm text-gray-500 dark:text-gray-500 transition-colors duration-500">
            &copy; {currentYear} {siteName}. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="#" className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all duration-300">Privacy Policy</Link>
            <Link to="#" className="text-sm text-gray-400 dark:text-gray-500 hover:text-gray-900 dark:hover:text-white transition-all duration-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}