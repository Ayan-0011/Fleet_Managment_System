import { createContext, useContext, useEffect, useState } from "react";
import api from "../Service/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      const res = await api.get("/api/auth/me");
      setUser(res.data.user);
      return res.data.user;
    } catch (error) {
      localStorage.removeItem("token");
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", formData);

      // token save karo, taaki /me aur baaki API calls header se chal jaayein
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      const userRes = await api.get("/api/auth/me");

      setUser(userRes.data.user);

      return {
        success: true,
        message: res.data.message
      };

    } catch (error) {
      localStorage.removeItem("token");
      setUser(null);

      return {
        success: false,
        message: error.response?.data?.message || "Login Failed"
      };

    } finally {
      setLoading(false);
    }
  };


  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, role: user?.role, loading, login, logout, getUser, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);