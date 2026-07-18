import { createContext, useState } from "react";

export const AuthContext = createContext();

function AuthProvider({ children }) {

  const [token, setToken] = useState(
    localStorage.getItem("access") || ""
  );

  const [role, setRole] = useState(
    localStorage.getItem("role") || ""
  );

  const login = (access, refresh, userRole) => {

    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
    localStorage.setItem("role", userRole);

    setToken(access);
    setRole(userRole);

  };

  const logout = () => {

    localStorage.clear();

    setToken("");
    setRole("");

  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );

}

export default AuthProvider;