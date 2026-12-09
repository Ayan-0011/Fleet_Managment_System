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

      const loggedInUser = await getUser();

      if (!loggedInUser) {
        return {
          success: false,
          message: "Login succeeded but user session could not be verified."
        };
      }

      return {
        success: true,
        message: res.data.message
      };

    } catch (error) {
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
      setUser(null);
    } catch (error) {
      console.error("Logout failed:", error);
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
