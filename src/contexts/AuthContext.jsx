import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");

  const login = async (userEmail, password) => {
    try {
      const response = await fetch("/api/users/logon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: userEmail, password }),
      });
      const data = await response.json();

      if (response.status === 200 && data.email && data.csrfToken) {
        setEmail(data.email);
        setToken(data.csrfToken);
        return { success: true };
      }
      return {
        success: false,
        error: "Login failed. Check your email and password and try again.",
      };
    } catch {
      return {
        success: false,
        error: "Unable to log in right now. Please try again later.",
      };
    }
  };

  const logout = async () => {
    let result = { success: true };

    if (token) {
      try {
        const response = await fetch("/api/users/logoff", {
          method: "POST",
          headers: { "X-CSRF-TOKEN": token },
          credentials: "include",
        });
        if (!response.ok) {
          result = {
            success: false,
            error: "Log off failed. Please try again.",
          };
        }
      } catch {
        result = {
          success: false,
          error: "Unable to log off right now. Please try again later.",
        };
      }
    }

    // Always clear local auth state, whether or not the API call succeeded
    setEmail("");
    setToken("");
    return result;
  };

  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
