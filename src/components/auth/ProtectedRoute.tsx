import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth, Role } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Role[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { isLoggedIn, currentUser, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-background text-foreground">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <h2 className="text-2xl font-black">Loading...</h2>
      </div>
    );
  }

  if (!isLoggedIn || !currentUser) {
    // Determine the login path based on what they were trying to access
    let loginPath = "/login";
    if (location.pathname.startsWith("/dashboard/ngo")) {
      loginPath = "/auth/ngo";
    } else if (location.pathname.startsWith("/dashboard/member")) {
      loginPath = "/auth/community";
    }
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    // Return an unauthorized view
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-background p-4">
        <div className="max-w-md w-full bg-red-50 border-2 border-red-500 rounded-xl p-8 shadow-pop text-center">
          <h1 className="text-2xl font-black text-red-700 mb-4">Access Denied</h1>
          <p className="text-red-600 font-bold mb-6">
            You are not registered with the required role to access this page.
            Your current role is: <span className="uppercase">{currentUser.role}</span>.
          </p>
          <a href="/" className="inline-block bg-foreground text-background font-black px-6 py-3 rounded-xl border-2 border-foreground shadow-pop-sm hover:-translate-y-1 transition-transform">
            Return to Home
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
