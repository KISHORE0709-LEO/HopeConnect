import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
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
  // role-specific extra data stored in the role doc
  extra?: Record<string, any>;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: AppUser | null;
  loading: boolean;
  // Step 1: OAuth only — returns raw Firebase user for extra-details collection
  googleSignInOnly: () => Promise<{ uid: string; name: string; email: string; avatarUrl: string }>;
  // Step 2: Save profile after extra details collected
  saveGoogleProfile: (uid: string, role: Role, extra?: Record<string, unknown>) => Promise<void>;
  loginWithEmail: (email: string, password: string, role: Role, rememberMe?: boolean) => Promise<void>;
  signupWithEmail: (email: string, password: string, name: string, role: Role, extra?: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
  updateRoleProfile: (uid: string, role: Role, updates: Partial<AppUser> | Record<string, unknown>) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const saveRoleProfile = async (user: User | { uid: string; displayName?: string | null; email?: string | null; photoURL?: string | null }, role: Role, extra?: Record<string, unknown>) => {
  const roleRef = doc(db, "users", user.uid, "roles", role);
  await setDoc(roleRef, {
    uid: user.uid,
    name: (user as User).displayName ?? "User",
    email: (user as User).email ?? "",
    role,
    avatarUrl: (user as User).photoURL ?? "",
    createdAt: new Date().toISOString(),
    ...extra,
  }, { merge: true });
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: (user as User).email ?? "",
    name: (user as User).displayName ?? "User",
    avatarUrl: (user as User).photoURL ?? "",
  }, { merge: true });
};

const fetchRoleProfile = async (uid: string, role: Role): Promise<AppUser | null> => {
  const snap = await getDoc(doc(db, "users", uid, "roles", role));
  if (!snap.exists()) return null;
  const data = snap.data();
  const { name, email, avatarUrl } = data as any;
  // keep any additional fields in `extra`
  const extra = { ...data };
  delete extra.name;
  delete extra.email;
  delete extra.avatarUrl;
  delete extra.role;
  return { uid, name: name ?? "User", email: email ?? "", role: role, avatarUrl: avatarUrl ?? "", extra };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const lastRole = sessionStorage.getItem("activeRole") as Role | null;
        if (lastRole) {
          const appUser = await fetchRoleProfile(user.uid, lastRole);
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

  // Step 1: Just do OAuth, return basic info — don't save yet
  const googleSignInOnly = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return {
      uid: result.user.uid,
      name: result.user.displayName ?? "User",
      email: result.user.email ?? "",
      avatarUrl: result.user.photoURL ?? "",
    };
  };

  // Step 2: Called after extra details form is filled
  const saveGoogleProfile = async (uid: string, role: Role, extra?: Record<string, unknown>) => {
    const user = auth.currentUser;
    if (!user) throw new Error("Not authenticated");
    await saveRoleProfile(user, role, extra);
    sessionStorage.setItem("activeRole", role);
    const appUser = await fetchRoleProfile(uid, role);
    setCurrentUser(appUser);
  };

  const loginWithEmail = async (email: string, password: string, role: Role, rememberMe: boolean = false) => {
    // Set persistence before signing in
    const persistence = rememberMe ? browserLocalPersistence : browserSessionPersistence;
    await setPersistence(auth, persistence);

    const result = await signInWithEmailAndPassword(auth, email, password);
    const appUser = await fetchRoleProfile(result.user.uid, role);
    if (!appUser) {
      await signOut(auth); // Sign out if role mismatch
      throw new Error(`You are not registered as a ${role.toLowerCase()}.`);
    }
    sessionStorage.setItem("activeRole", role);
    setCurrentUser(appUser);
  };

  const signupWithEmail = async (email: string, password: string, name: string, role: Role, extra?: Record<string, unknown>) => {
    let firebaseUser: User;
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      firebaseUser = result.user;
      await updateProfile(firebaseUser, { displayName: name });
    } catch (e: unknown) {
      if ((e as { code?: string }).code === "auth/email-already-in-use") {
        throw new Error("EMAIL_EXISTS");
      }
      throw e;
    }
    await saveRoleProfile(firebaseUser, role, { name, ...extra });
    sessionStorage.setItem("activeRole", role);
    const appUser = await fetchRoleProfile(firebaseUser.uid, role);
    setCurrentUser(appUser);
  };

  const logout = async () => {
    await signOut(auth);
    sessionStorage.removeItem("activeRole");
    setCurrentUser(null);
  };

  const updateRoleProfile = async (uid: string, role: Role, updates: Partial<AppUser> | Record<string, unknown>) => {
    const roleRef = doc(db, "users", uid, "roles", role);
    await setDoc(roleRef, { ...updates }, { merge: true });
    // refresh current user
    const appUser = await fetchRoleProfile(uid, role);
    setCurrentUser(appUser);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn: !!currentUser, currentUser, loading, googleSignInOnly, saveGoogleProfile, loginWithEmail, signupWithEmail, logout, updateRoleProfile, resetPassword }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
