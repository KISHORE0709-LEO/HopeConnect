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
  loginWithEmail: (email: string, password: string, role: Role) => Promise<void>;
  signupWithEmail: (email: string, password: string, name: string, role: Role, extra?: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Store each role as users/{uid}/roles/{role} — same email can have NGO + VOLUNTEER + COMMUNITY
const saveRoleProfile = async (user: User, role: Role, extra?: Record<string, unknown>) => {
  const roleRef = doc(db, "users", user.uid, "roles", role);
  const snap = await getDoc(roleRef);
  if (!snap.exists()) {
    await setDoc(roleRef, {
      uid: user.uid,
      name: user.displayName ?? "User",
      email: user.email,
      role,
      avatarUrl: user.photoURL ?? "",
      createdAt: new Date().toISOString(),
      ...extra,
    });
  }
  // Base identity doc
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: user.email,
    name: user.displayName ?? "User",
    avatarUrl: user.photoURL ?? "",
  }, { merge: true });
};

const fetchRoleProfile = async (user: User, role: Role): Promise<AppUser | null> => {
  const snap = await getDoc(doc(db, "users", user.uid, "roles", role));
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
        const lastRole = sessionStorage.getItem("activeRole") as Role | null;
        if (lastRole) {
          const appUser = await fetchRoleProfile(user, lastRole);
          setCurrentUser(appUser);
        } else {
          setCurrentUser(null);
        }
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const loginWithGoogle = async (role: Role) => {
    const result = await signInWithPopup(auth, googleProvider);
    await saveRoleProfile(result.user, role);
    sessionStorage.setItem("activeRole", role);
    const appUser = await fetchRoleProfile(result.user, role);
    setCurrentUser(appUser);
  };

  const loginWithEmail = async (email: string, password: string, role: Role) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const appUser = await fetchRoleProfile(result.user, role);
    if (!appUser) throw new Error("No account found for this role. Please sign up first.");
    sessionStorage.setItem("activeRole", role);
    setCurrentUser(appUser);
  };

  const signupWithEmail = async (
    email: string,
    password: string,
    name: string,
    role: Role,
    extra?: Record<string, unknown>
  ) => {
    let firebaseUser: User;
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      firebaseUser = result.user;
      await updateProfile(firebaseUser, { displayName: name });
    } catch (e: unknown) {
      // Email already exists — sign in and add new role profile
      if ((e as { code?: string }).code === "auth/email-already-in-use") {
        throw new Error("EMAIL_EXISTS");
      }
      throw e;
    }
    await saveRoleProfile(firebaseUser, role, { name, ...extra });
    sessionStorage.setItem("activeRole", role);
    const appUser = await fetchRoleProfile(firebaseUser, role);
    setCurrentUser(appUser);
  };

  const logout = async () => {
    await signOut(auth);
    sessionStorage.removeItem("activeRole");
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!currentUser, currentUser, loading, loginWithGoogle, loginWithEmail, signupWithEmail, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
