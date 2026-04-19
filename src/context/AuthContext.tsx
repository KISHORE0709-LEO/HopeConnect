import React, { createContext, useContext, useState, ReactNode } from "react";

export type Role = 'NGO' | 'VOLUNTEER' | 'COMMUNITY' | null;

export interface User {
  email: string;
  name: string;
  role: Role;
}

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  loginWithGoogle: (role: Role) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Start with a default state, usually you'd check localStorage or a token here.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const loginWithGoogle = async (role: Role): Promise<boolean> => {
    // Simulate Firebase Google Auth Popup
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoggedIn(true);
        setUser({
          email: "user@example.com",
          name: "Jane Doe",
          role,
        });
        resolve(true);
      }, 600);
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, loginWithGoogle, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
