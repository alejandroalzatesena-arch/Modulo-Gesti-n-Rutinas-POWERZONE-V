import { useState, useCallback } from "react";
import { authService } from "../services/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("powerzone_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await authService.login(email, password);
      localStorage.setItem("powerzone_token", result.token);
      localStorage.setItem("powerzone_user", JSON.stringify(result.user));
      setUser(result.user);
      return result.user;
    } catch (err: any) {
      const message =
        err.response?.data?.message || "Error al iniciar sesión";
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("powerzone_token");
    localStorage.removeItem("powerzone_user");
    setUser(null);
  }, []);

  const isAuthenticated = !!user;
  const isTrainer = user?.role === "ENTRENADOR";

  return { user, login, logout, loading, error, isAuthenticated, isTrainer };
}
