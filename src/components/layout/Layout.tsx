import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";
import { useAuth } from "@/context/AuthContext";

export const Layout = () => {
    const { isLoggedIn } = useAuth();

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
            <Navbar />
            <div className="flex-grow flex pt-20">
                {isLoggedIn && <Sidebar />}
                <main className="flex-grow flex flex-col overflow-x-hidden">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
