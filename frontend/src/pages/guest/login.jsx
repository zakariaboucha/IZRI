import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import BackAxios from "../../api/axios.js";
import {Link, useNavigate} from "react-router-dom";
import  { useAuth } from "../../context/userContext.jsx";
import { useCart } from "../../context/CartContext.jsx";
import {toast} from "react-toastify";
import { FaGoogle, FaFacebookF } from "react-icons/fa";



// 1️⃣ Zod Schema
const schema = z.object({
  email: z.string().email("Email invalide"),
  password: z.string().min(8, "Mot de passe minimum 8 caractères"),
  remember: z.boolean().optional(),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate()
  const {login} = useAuth();
  const { handleUserLogin } = useCart();
  
  // 2️⃣ React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
       defaultValues : {
        email:'klipklaps100@gmail.com',
          password : 'zakaria123'
       }
  });



 

const onSubmit = async (data) => {
  try {
    const response = await login(data);
    toast.success("welcome back " + response.name);
    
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 px-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Connexion
        </h2>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>

          {/* Email */}
          <div>
            <input
              type="email"
              placeholder="example@email.com"
              {...register("email")}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="********"
              {...register("password")}
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.password ? "border-red-500" : "border-gray-300"
              } focus:outline-none focus:ring-2 focus:ring-blue-500 transition pr-12`}
            />
            <div
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register("remember")}
              className="w-4 h-4"
            />
            <label className="text-sm text-gray-600">
              Remember Me
            </label>
          </div>

        <button
          type="button"
          onClick={() =>
            (window.location.href = "http://localhost:8000/auth/google")
          }
          className="w-full flex items-center justify-center gap-3 bg-white border p-3 rounded-xl shadow hover:shadow-md transition"
        >
          <FaGoogle className="text-red-500" />
          Continue with Google
        </button>

        <button
          type="button"
          onClick={() =>
            (window.location.href = "http://localhost:8000/auth/facebook")
          }
          className="w-full flex items-center justify-center gap-3 bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition"
        >
          <FaFacebookF />
          Continue with Facebook
        </button>
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition duration-300"
          >
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
