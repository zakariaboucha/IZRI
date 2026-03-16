import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BackAxios from "../../api/axios.js";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/userContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { toast } from "react-toastify";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { User, Lock } from "lucide-react";
import gsap from "gsap";

// 1️⃣ Zod Schema
const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Mot de passe minimum 8 caractères"),
  remember: z.boolean().optional(),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { handleUserLogin } = useCart();

  const containerRef = useRef(null);
  const formRef = useRef(null);
  const imageRef = useRef(null);

  // 2️⃣ React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: 'klipklaps100@gmail.com',
      password: 'zakaria123'
    }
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

  const onSubmit = async (data) => {
    try {
      const response = await login(data);
      toast.success("Welcome back " + response.name);

      await handleUserLogin();

      if (response.role === "client") {
        navigate("/dashboard");
      } else if (response.role === "admin") {
        navigate("/admin");
      }
    } catch (error) {
      console.log("ERROR:", error);
      toast.error("Erreur de connexion");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 sm:p-8 font-sans">
      <div
        ref={containerRef}
        className="w-full max-w-[1100px] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px]"
      >
        {/* Left Side - Form */}
        <div className="w-full md:w-[50%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative bg-white">
          <div ref={formRef} className="w-full max-w-sm mx-auto flex flex-col items-center">

            {/* Header */}
            <div className="text-center mb-8 w-full">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Welcome To</p>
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
                Log in to get in the moment updates on the things that interest you.
              </p>
            </div>

            <form className="space-y-4 w-full" onSubmit={handleSubmit(onSubmit)}>
              {/* Username / Email */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className={`h-[18px] w-[18px] ${errors.email ? "text-blue-500" : "text-gray-400 group-focus-within:text-blue-500"} transition-colors`} />
                </div>
                <input
                  type="email"
                  placeholder="Username"
                  {...register("email")}
                  className={`w-full pl-12 pr-4 py-3.5 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium ${errors.email ? "border-blue-500" : ""
                    }`}
                />
                {errors.email && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-5 left-4">{errors.email.message}</p>
                )}
              </div>

              {/* Password */}
              <div className="relative group pt-2">
                <div className="absolute inset-y-0 top-2 left-0 pl-4 flex items-center pointer-events-none">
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
                    navigate("/forgot-password");
                  }}
                  className="absolute right-4 top-[1.4rem] w-5 h-5 flex items-center justify-center rounded-full border border-gray-300 text-gray-400 hover:text-blue-600 hover:border-blue-600 transition-colors bg-white text-[10px] font-bold z-10"
                  title="Forgot Password?"
                >
                  ?
                </button>
                {errors.password && (
                  <p className="text-blue-500 text-xs mt-1 absolute -bottom-4 left-4">{errors.password.message}</p>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between px-2 pt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input
                      type="checkbox"
                      {...register("remember")}
                      className="peer appearance-none w-5 h-5 border-2 border-gray-200 rounded-md bg-white checked:bg-blue-600 checked:border-blue-600 transition-all duration-200 cursor-pointer"
                    />
                    <svg
                      className="absolute w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200 pointer-events-none"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="3.5"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-xs font-semibold text-gray-500 group-hover:text-blue-600 transition-colors uppercase tracking-wider">Remember Me</span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3.5 rounded-full font-bold shadow-[0_8px_20px_rgb(37,99,235,0.4)] hover:shadow-[0_8px_25px_rgb(37,99,235,0.6)] hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 text-sm tracking-wide"
                >
                  SIGN IN
                </button>
              </div>
            </form>

            <div className="text-center mt-6 text-sm font-medium">
              <span className="text-gray-500">Don't have an account ? </span>
              <Link to="/register" className="text-blue-600 hover:underline font-bold">
                Sign Up Now
              </Link>
            </div>

            {/* Divider */}
            <div className="relative flex items-center my-8 w-full max-w-[80%]">
              <div className="flex-grow border-t border-gray-100"></div>
              <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-medium uppercase">Or</span>
              <div className="flex-grow border-t border-gray-100"></div>
            </div>

            <p className="text-center text-xs font-semibold text-gray-500 mb-5">Continue with social media</p>

            {/* Social Buttons list */}
            <div className="flex justify-center gap-6">
              <button
                type="button"
                onClick={() => (window.location.href = "http://localhost:8000/auth/facebook")}
                className="w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all text-[#3b5998]"
              >
                <FaFacebookF size={18} />
              </button>
              <button
                type="button"
                onClick={() => (window.location.href = "http://localhost:8000/auth/google")}
                className="w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-full shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all text-[#db4a39]"
              >
                <FaGoogle size={18} />
              </button>
            </div>

          </div>
        </div>

        {/* Right Side - Image & Overlay */}
        <div className="hidden md:flex w-[50%] relative overflow-hidden items-center justify-center bg-blue-600">
          <div
            ref={imageRef}
            className="absolute inset-0 bg-[url('/login/optical_shop_1_.jpg')] bg-cover bg-center"
          />
          {/* Intense Blue Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-700/95 via-blue-600/85 to-indigo-500/80 mix-blend-multiply"></div>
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
    </div>
  );
}
