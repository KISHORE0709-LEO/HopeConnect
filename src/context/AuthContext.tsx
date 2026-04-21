import React, { createContext, useContext, useState, ReactNode } from "react";

export interface GoogleUser {
  name: string;
  email: string;
  role: 'NGO' | 'VOLUNTEER' | 'COMMUNITY';
  avatarUrl?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: GoogleUser | null;
  login: (role: 'NGO' | 'VOLUNTEER' | 'COMMUNITY') => void;
  loginWithGoogle: (role: string) => Promise<GoogleUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulate a Google OAuth pop-up returning a fake profile
const MOCK_GOOGLE_USERS: Record<string, GoogleUser> = {
  NGO: { name: "Priya Sharma", email: "priya.sharma@redcross.org", role: 'NGO', avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=PS" },
  VOLUNTEER: { name: "Arjun Mehta", email: "arjun.mehta@gmail.com", role: 'VOLUNTEER', avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=AM" },
  COMMUNITY: { name: "Sneha Rao", email: "sneha.rao@gmail.com", role: 'COMMUNITY', avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=SR" },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<GoogleUser | null>(null);

  const login = (role: 'NGO' | 'VOLUNTEER' | 'COMMUNITY') => {
    setIsLoggedIn(true);
    setCurrentUser(MOCK_GOOGLE_USERS[role]);
  };

  const loginWithGoogle = (role: string): Promise<GoogleUser> => {
    return new Promise((resolve) => {
      // Simulate OAuth pop-up delay
      setTimeout(() => {
        const user = MOCK_GOOGLE_USERS[role] ?? MOCK_GOOGLE_USERS["COMMUNITY"];
        setCurrentUser(user);
        resolve(user);
      }, 900);
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, login, loginWithGoogle, logout }}>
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
