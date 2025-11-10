// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem("token");
    return token ? { token, user: jwtDecode(token) } : null;
  });

  const login = (token) => {
    localStorage.setItem("token", token);
    const user = jwtDecode(token);
    setAuth({ token, user });
  };

  const logout = () => {
    localStorage.removeItem("token");
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, setAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// ✅ export the hook properly here
export const useAuth = () => useContext(AuthContext);
