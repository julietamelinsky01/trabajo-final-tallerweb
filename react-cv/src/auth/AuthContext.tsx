import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import axios from "axios";

type User = { id: number; name: string; email: string };
type AuthContextType = {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // persistencia
  useEffect(() => {
    const raw = localStorage.getItem("user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = async (email: string, password: string) => {
    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

    try {
      // 1) intento real contra backend
      const { data } = await axios.post(`${apiUrl}/auth/login`, { email, password });
      const u: User = data.user ?? { id: 1, name: data.user?.name ?? "Usuario", email };
      const token: string = data.token ?? "token-real";
      setUser(u);
      localStorage.setItem("user", JSON.stringify(u));
      localStorage.setItem("token", token);
      return;
    } catch (err) {
      // 2) fallback de desarrollo (sin backend)
      const okDemo =
        (email === "admin" && password === "1234") ||
        (email === "juli@example.com" && password === "123456");

      if (okDemo) {
        const u = { id: 1, name: "Julieta", email };
        setUser(u);
        localStorage.setItem("user", JSON.stringify(u));
        localStorage.setItem("token", "demo-token-123");
        console.warn("⚠️ Login en modo DEMO (sin backend).");
        return;
      }

      // si no coincide, tiro error
      throw new Error("Usuario o contraseña incorrectos");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
