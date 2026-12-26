import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { usersAPI } from "../api/users";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const resp = await usersAPI.me();

        if (resp) {
          const data = await resp.json();
          setUser(data);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials) => {
    const resp = await usersAPI.login(credentials);
    const data = await resp.json();

    if (!resp.ok) {
      throw new Error(`error on login: ${data.error}`);
    }

    setUser(data);
  };

  const logout = async () => {
    const resp = await usersAPI.logout();
    const data = await resp.json();

    if (!resp.ok) {
        throw new Error(`error on logout: ${data.error}`);
    }

    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
