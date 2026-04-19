import React from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login();
        navigate("/dashboard");
    };

    return (
        <div className="container-tight py-20 mx-auto flex items-center justify-center min-h-[calc(100vh-4rem)]">
            <div className="max-w-md w-full bg-card p-8 rounded-2xl shadow-pop border border-border">
                <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                <p className="text-foreground/70 mb-8">Sign in to coordinate and manage volunteer tasks.</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input type="email" required className="w-full px-4 py-2 rounded-lg border border-border bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="name@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input type="password" required className="w-full px-4 py-2 rounded-lg border border-border bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="••••••••" />
                    </div>
                    <button type="submit" className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg shadow-pop hover:-translate-y-0.5 active:translate-y-0 active:shadow-pop-sm transition-all mt-4">
                        Sign In to Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
