import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  User,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

export type Role = "NGO" | "VOLUNTEER" | "COMMUNITY";

export interface AppUser {
  uid: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: AppUser | null;
  loading: boolean;
  loginWithGoogle: (role: Role) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (email: string, password: string, name: string, role: Role, extra?: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const saveUserToFirestore = async (user: User, role: Role, extra?: Record<string, unknown>) => {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      uid: user.uid,
      name: user.displayName ?? "User",
      email: user.email,
      role,
      avatarUrl: user.photoURL ?? "",
      createdAt: new Date().toISOString(),
      ...extra,
    });
  }
};

const fetchAppUser = async (user: User): Promise<AppUser | null> => {
  const snap = await getDoc(doc(db, "users", user.uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    uid: user.uid,
    name: data.name,
    email: data.email,
    role: data.role as Role,
    avatarUrl: data.avatarUrl,
  };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const appUser = await fetchAppUser(user);
        setCurrentUser(appUser);
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const loginWithGoogle = async (role: Role) => {
    const result = await signInWithPopup(auth, googleProvider);
    await saveUserToFirestore(result.user, role);
    const appUser = await fetchAppUser(result.user);
    setCurrentUser(appUser);
  };

  const loginWithEmail = async (email: string, password: string) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const appUser = await fetchAppUser(result.user);
    setCurrentUser(appUser);
  };

  const signupWithEmail = async (
    email: string,
    password: string,
    name: string,
    role: Role,
    extra?: Record<string, unknown>
  ) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });
    await saveUserToFirestore(result.user, role, { name, ...extra });
    const appUser = await fetchAppUser(result.user);
    setCurrentUser(appUser);
  };

  const logout = async () => {
    await signOut(auth);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!currentUser,
        currentUser,
        loading,
        loginWithGoogle,
        loginWithEmail,
        signupWithEmail,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
