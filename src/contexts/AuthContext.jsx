import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserLogged } from "../utils/network-data";

const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(() => {
    return localStorage.getItem("accessToken") || null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (accessToken) {
      localStorage.setItem("accessToken", accessToken);
      getUserLogged(accessToken).then((response) => {
        if (response.status === "success") {
          setUser(response.data);
        } else {
          setAccessToken(null);
          localStorage.removeItem("accessToken");
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [accessToken]);

  const loginUser = (token) => {
    setAccessToken(token);
  };

  const logoutUser = () => {
    setAccessToken(null);
    setUser(null);
    localStorage.removeItem("accessToken");
  };

  return (
    <AuthContext.Provider
      value={{ user, accessToken, loginUser, logoutUser, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  return useContext(AuthContext);
}

export { AuthProvider, useAuth };
