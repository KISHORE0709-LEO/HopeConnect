import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";

export const Layout = () => {
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
            <Navbar />
            <main className={`flex-grow flex flex-col ${isHome ? "" : "pt-20"}`}>
                <Outlet />
            </main>
        </div>
    );
};
