import React, { createContext, useContext, useState, ReactNode } from "react";

export type UserRole = 'NGO' | 'VOLUNTEER' | 'COMMUNITY';

export interface GoogleUser {
  name: string;
  email: string;
  avatarUrl?: string;
  role?: UserRole;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: GoogleUser | null;
  userRole: UserRole | null;
  login: (role: UserRole) => void;
  loginWithGoogle: (role: UserRole) => Promise<GoogleUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulate a Google OAuth pop-up returning a fake profile
const MOCK_GOOGLE_USERS: Record<string, GoogleUser> = {
  NGO: { name: "Priya Sharma", email: "priya.sharma@redcross.org", avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=PS" },
  VOLUNTEER: { name: "Arjun Mehta", email: "arjun.mehta@gmail.com", avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=AM" },
  COMMUNITY: { name: "Sneha Rao", email: "sneha.rao@gmail.com", avatarUrl: "https://api.dicebear.com/7.x/initials/svg?seed=SR" },
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<GoogleUser | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  const login = (role: UserRole) => {
    setIsLoggedIn(true);
    setUserRole(role);
    // Set a dummy user if none exists
    if (!currentUser) {
      setCurrentUser({
        name: role === 'NGO' ? "Admin User" : role === 'VOLUNTEER' ? "Volunteer User" : "Community Member",
        email: "user@example.com"
      });
    }
  };

  const loginWithGoogle = (role: UserRole): Promise<GoogleUser> => {
    return new Promise((resolve) => {
      // Simulate OAuth pop-up delay
      setTimeout(() => {
        const user = { ...MOCK_GOOGLE_USERS[role], role };
        setCurrentUser(user);
        setUserRole(role);
        setIsLoggedIn(true);
        resolve(user);
      }, 900);
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setUserRole(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, userRole, login, loginWithGoogle, logout }}>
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
