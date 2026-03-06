import {  useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import BackAxios from "../api/axios";
import {toast} from "react-toastify"

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      try {
        const res = await BackAxios.get("/api/user");
        setUser(res.data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  const login = async (data) => {
    await BackAxios.get("/sanctum/csrf-cookie");

    await BackAxios.post("/login", {
    email: data.email,
    password: data.password,
    remember: data.remember || false,
  });

    const res = await BackAxios.get("/api/user");
    setUser(res.data);
    return res.data;
  };

  const logout = async () => {
    try {
      await BackAxios.post("/logout");
      setUser(null);
      toast.success("Logged out successfully!");
    } catch(error) {
      console.log(error);
      toast.error("Something went wrong during logout.");
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

