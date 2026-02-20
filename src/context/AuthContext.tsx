import { createContext, useState } from "react";
import type { ReactNode } from "react";

type User = {
  role: string;
};

type AuthContextType = {
  user: User | null;
  login: (role: string) => void;
  logout: () => void;
};

// 👇 IMPORTANT CHANGE: undefined instead of null
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// exports needed by the hook in a separate file
export type { AuthContextType };
export { AuthContext };

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  const login = (role: string) => {
    const userData = { role };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
