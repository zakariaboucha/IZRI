import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { toast } from "react-toastify";
import BackAxios from "../../api/axios";

export default function OAuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await BackAxios.get("/api/user");
        toast.success(`Welcome back, ${res.data.name}!`);
        navigate("/dashboard");
      } catch (err) {
        console.log(err);
        toast.error("OAuth login failed");
        navigate("/login");
      }
    };

    getUser();
  }, [navigate]);

  return <div className="text-center mt-20">Logging you in...</div>;
}