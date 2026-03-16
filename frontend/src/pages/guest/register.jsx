import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BackAxios from "../../api/axios.js";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/userContext.jsx";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Gift, ArrowRight, User, Mail, Lock } from "lucide-react";
import gsap from "gsap";

// 1️⃣ Zod Schema
const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  password_confirmation: z.string().min(8, "Password confirmation required"),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Passwords do not match",
  path: ["password_confirmation"],
});

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();
  const { setUser } = useAuth();

  const containerRef = useRef(null);
  const formRef = useRef(null);
  const imageRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "zakaria",
      email: "zakariadh@gmail.com",
      password: "12345678",
      password_confirmation: "12345678",
    },
  });

  useEffect(() => {
    // GSAP Animations
    const tl = gsap.timeline();

    tl.fromTo(containerRef.current,
      { opacity: 0, y: 30, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }
    );

    tl.fromTo(formRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
      "-=0.4"
    );

    tl.fromTo(imageRef.current,
      { scale: 1.1, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
      "-=0.8"
    );
  }, []);

  // 3️⃣ Form submit
  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      await BackAxios.get("/sanctum/csrf-cookie");
      await BackAxios.post("/register", data);
      const res = await BackAxios.get("/api/user");

      setRegisteredUser(res.data);
      setShowPromoModal(true);

      toast.success(`Account created successfully! Welcome ${res.data.name}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyPromo = () => {
    navigator.clipboard.writeText("WELCOME10");
    setCopied(true);
    toast.success("Promo code copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    setShowPromoModal(false);
    if (registeredUser) {
      setUser(registeredUser);
      navigate("/"); // Navigate to home page instead of dashboard
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 sm:p-8 font-sans">
      <div
        ref={containerRef}
        className="w-full max-w-[1100px] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row-reverse min-h-[650px]"
      >
        {/* Left Side - Form (Reversed to Right Side visually via flex-row-reverse) */}
        <div className="w-full md:w-[50%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative bg-white">
          <div ref={formRef} className="w-full max-w-sm mx-auto flex flex-col items-center">

            {/* Header */}
            <div className="text-center mb-8 w-full">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Join Us</p>
              <div className="flex items-center justify-center gap-3 mb-6">
                {/* Infinity Logo icon substitute */}
                <div className="w-12 h-8 relative flex items-center justify-center text-blue-600">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
                    <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4z" />
                  </svg>
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight text-blue-600">OPTIQUE IZRI</h1>
              </div>
              <p className="text-sm text-gray-400 font-medium px-4">
                Create an account to discover premium eyewear and get the latest updates.
              </p>
            </div>

            <form className="space-y-4 w-full" onSubmit={handleSubmit(onSubmit)}>
              {/* Name */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className={`h-[18px] w-[18px] ${errors.name ? "text-blue-500" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
                </div>
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("name")}
                  className={`w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium ${errors.name ? "border-blue-500" : ""
                    }`}
                />
                {errors.name && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-4 left-4">{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="relative group pt-2">
                <div className="absolute inset-y-0 top-2 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className={`h-[18px] w-[18px] ${errors.email ? "text-blue-500" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  {...register("email")}
                  className={`w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium ${errors.email ? "border-blue-500" : ""
                    }`}
                />
                {errors.email && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-3 left-4">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="relative group pt-3">
                <div className="absolute inset-y-0 top-3 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className={`h-[18px] w-[18px] ${errors.password ? "text-blue-500" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  {...register("password")}
                  className={`w-full pl-12 pr-12 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium ${errors.password ? "border-blue-500" : ""
                    }`}
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setShowPassword(!showPassword);
                  }}
                  className="absolute right-4 top-[1.45rem] w-5 h-5 flex items-center justify-center rounded-full border border-gray-300 text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-colors bg-white text-[10px] font-bold z-10"
                  title="Toggle Password"
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
                {errors.password && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-3 left-4">{errors.password.message}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="relative group pt-3">
                <div className="absolute inset-y-0 top-3 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className={`h-[18px] w-[18px] ${errors.password_confirmation ? "text-blue-500" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  {...register("password_confirmation")}
                  className={`w-full pl-12 pr-12 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium ${errors.password_confirmation ? "border-blue-500" : ""
                    }`}
                />
                {errors.password_confirmation && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-3 left-4">{errors.password_confirmation.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 text-white py-3.5 rounded-full font-bold shadow-[0_8px_20px_rgb(37,99,235,0.4)] hover:shadow-[0_8px_25px_rgb(37,99,235,0.6)] hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 text-sm tracking-wide disabled:opacity-70 flex items-center justify-center"
                >
                  {isSubmitting ? "REGISTERING..." : "SIGN UP"}
                </button>
              </div>
            </form>

            <div className="text-center mt-6 text-sm font-medium">
              <span className="text-gray-500">Already have an account? </span>
              <Link to="/login" className="text-blue-600 hover:underline font-bold">
                Log In Now
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side - Image & Overlay (Flipped) */}
        <div className="hidden md:flex w-[50%] relative overflow-hidden items-center justify-center bg-blue-600">
          <div
            ref={imageRef}
            className="absolute inset-0 bg-[url('/login/optical_shop_1_.jpg')] bg-cover bg-center"
          />
          {/* Intense Blue Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-blue-700/95 via-blue-600/85 to-indigo-500/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-blue-600/20"></div>

          {/* Text Over Image */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center p-12 text-white">
            <div className="flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 drop-shadow-md">
                <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 1 0 0-8c-2 0-4 1.33-6 4z" />
              </svg>
            </div>
            <h2 className="text-[2.5rem] font-bold tracking-widest drop-shadow-md mb-6 uppercase">
              OPTIQUE
            </h2>
            <div className="w-16 h-0.5 bg-white/50 mb-6 mx-auto rounded-full"></div>
            <p className="text-white/90 max-w-sm text-sm leading-relaxed font-light drop-shadow-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam nec neque tortor. Proin efficitur leo vel ex aliquam ullamcorper aenean ut pretium ligula.
            </p>
          </div>
        </div>
      </div>

      {/* Modern Promo Modal */}
      <AnimatePresence>
        {showPromoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={handleContinue}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-md bg-white rounded-[2rem] shadow-2xl overflow-hidden"
            >
              {/* Decorative top half */}
              <div className="h-32 bg-gradient-to-br from-blue-700 via-blue-500 to-indigo-500 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-white/10 mix-blend-overlay" />
                <motion.div
                  initial={{ rotate: -10, scale: 0.5 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg"
                >
                  <Gift size={32} className="text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Welcome to Optique!
                </h3>
                <p className="text-gray-600 mb-6">
                  Thank you for joining. As a special welcome gift, use this promo code on your first order to get <span className="font-bold text-blue-600">10% OFF</span>.
                </p>

                {/* Promo Code Box */}
                <div className="flex items-center justify-between bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl p-4 mb-8">
                  <span className="text-2xl font-black tracking-widest text-blue-700">
                    WELCOME10
                  </span>
                  <button
                    onClick={handleCopyPromo}
                    className="p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all text-blue-600 group"
                    title="Copy Code"
                  >
                    {copied ? (
                      <Check size={20} className="text-green-500" />
                    ) : (
                      <Copy size={20} className="group-hover:scale-110 transition-transform" />
                    )}
                  </button>
                </div>

                {/* Actions */}
                <button
                  onClick={handleContinue}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                >
                  Start Shopping
                  <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}