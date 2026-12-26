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

        if (resp.ok) {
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

    if (!resp.ok) {
      const data = await resp.json();
      throw new Error(`error on login: ${data.error}`);
    }

    const meResp = await usersAPI.me();

    if (!meResp.ok) {
      throw new Error("Ошибка получения пользователя");
    }

    setUser(await meResp.json());
  };

  const logout = async () => {
    const resp = await usersAPI.logout();

    if (!resp.ok) {
      const data = await resp.json();
      throw new Error(`error on logout: ${data.error}`);
    }

    setUser(null);
  };

  const invalidateSession = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoading, login, logout, invalidateSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}
