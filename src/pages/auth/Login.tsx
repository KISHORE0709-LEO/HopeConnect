import React, { useState } from "react";
import { useAuth, Role } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Building2, Heart, Users } from "lucide-react";
import { cn } from "@/lib/utils";

// A mock SVG for the Google icon
const GoogleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 48 48" className="mr-2">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
);

const Login = () => {
    const { loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const [isAuthenticating, setIsAuthenticating] = useState<Role>(null);

    const handleGoogleAuth = async (role: Role) => {
        setIsAuthenticating(role);
        const success = await loginWithGoogle(role);
        if (success) {
            if (role === 'COMMUNITY') {
                navigate("/dashboard");
            } else {
                navigate("/onboarding");
            }
        }
        setIsAuthenticating(null);
    };

    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex flex-col items-center justify-center py-12 px-4 sm:px-6">
            <div className="text-center mb-10 transition-all duration-300">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-foreground">Join HopeConnect</h1>
                <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">Select your role to access the AI-powered coordination hub.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full">
                {/* NGO Admin Card */}
                <div className="group flex flex-col items-center justify-between p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm transition-all text-center text-foreground bg-white dark:bg-zinc-900 h-full">
                    <div className="flex flex-col items-center">
                        <div className="h-20 w-20 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                            <Building2 size={36} />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">NGO Admin</h3>
                        <p className="text-base text-foreground/70 font-medium mb-8">Manage operations, create tasks, and verify volunteers in the system.</p>
                    </div>
                    <button
                        onClick={() => handleGoogleAuth('NGO')}
                        disabled={isAuthenticating !== null}
                        className={cn(
                            "w-full flex items-center justify-center bg-white dark:bg-zinc-800 text-foreground font-bold py-3 px-6 rounded-xl border-2 border-foreground shadow-sm hover:shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all",
                            isAuthenticating === 'NGO' && "opacity-70 pointer-events-none"
                        )}
                    >
                        <GoogleIcon />
                        {isAuthenticating === 'NGO' ? "Signing in..." : "Continue with Google"}
                    </button>
                </div>

                {/* Volunteer Card */}
                <div className="group flex flex-col items-center justify-between p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm transition-all text-center text-foreground bg-white dark:bg-zinc-900 h-full">
                    <div className="flex flex-col items-center">
                        <div className="h-20 w-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                            <Heart size={36} />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Volunteer</h3>
                        <p className="text-base text-foreground/70 font-medium mb-8">Onboard your skills, let AI match you to tasks, and make an impact.</p>
                    </div>
                    <button
                        onClick={() => handleGoogleAuth('VOLUNTEER')}
                        disabled={isAuthenticating !== null}
                        className={cn(
                            "w-full flex items-center justify-center bg-white dark:bg-zinc-800 text-foreground font-bold py-3 px-6 rounded-xl border-2 border-foreground shadow-sm hover:shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all",
                            isAuthenticating === 'VOLUNTEER' && "opacity-70 pointer-events-none"
                        )}
                    >
                        <GoogleIcon />
                        {isAuthenticating === 'VOLUNTEER' ? "Signing in..." : "Continue with Google"}
                    </button>
                </div>

                {/* Community Member Card */}
                <div className="group flex flex-col items-center justify-between p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm transition-all text-center text-foreground bg-white dark:bg-zinc-900 h-full">
                    <div className="flex flex-col items-center">
                        <div className="h-20 w-20 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                            <Users size={36} />
                        </div>
                        <h3 className="text-2xl font-bold mb-3">Community Member</h3>
                        <p className="text-base text-foreground/70 font-medium mb-8">Quickly report incidents, see local alerts, and request help seamlessly.</p>
                    </div>
                    <button
                        onClick={() => handleGoogleAuth('COMMUNITY')}
                        disabled={isAuthenticating !== null}
                        className={cn(
                            "w-full flex items-center justify-center bg-white dark:bg-zinc-800 text-foreground font-bold py-3 px-6 rounded-xl border-2 border-foreground shadow-sm hover:shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all",
                            isAuthenticating === 'COMMUNITY' && "opacity-70 pointer-events-none"
                        )}
                    >
                        <GoogleIcon />
                        {isAuthenticating === 'COMMUNITY' ? "Signing in..." : "Continue with Google"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
