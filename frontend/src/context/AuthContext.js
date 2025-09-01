"use client";
import { createContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "../lib/api"; // wrapper with baseURL + withCredentials

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // ✅ Load user from localStorage on app start
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setLoading(false);
    } else {
      axios
        .get("/auth/me")
        .then((res) => {
          setUser(res.data.data);
          localStorage.setItem("user", JSON.stringify(res.data.data));
        })
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    }
  }, []);

  // ✅ Login
  const login = async (email, password) => {
    const res = await axios.post("/auth/login", { email, password });
    setUser(res.data.data.user);
    localStorage.setItem("user", JSON.stringify(res.data.data.user));
    return res.data;
  };

  // ✅ Register (fix: send "name" instead of "username")
  const register = async (name, email, password) => {
    const res = await axios.post("/auth/register", { name, email, password });
    setUser(res.data.data.user);
    localStorage.setItem("user", JSON.stringify(res.data.data.user));
    return res.data;
  };

  // ✅ Logout + redirect
  const logout = async () => {
    await axios.post("/auth/logout");
    setUser(null);
    localStorage.removeItem("user");
    router.push("/"); // 👈 Redirect to home
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
