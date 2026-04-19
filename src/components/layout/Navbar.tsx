import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
    Menu, X, LogOut, Bell, Plus, User,
    ChevronDown, LayoutDashboard, ClipboardList, HeartHandshake
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const { isLoggedIn, logout, currentUser, userRole } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const publicLinks = [
        { name: "Home", path: "/" },
        { name: "How It Works", path: "/how-it-works" },
        { name: "Impact", path: "/impact" },
        { name: "Join Us", path: "/join-us" },
        { name: "About", path: "/about" },
    ];

    const protectedLinks = [
        { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} /> },
        { name: "Needs", path: "/dashboard/needs", icon: <ClipboardList size={18} /> },
        { name: "Impact", path: "/dashboard/impact", icon: <HeartHandshake size={18} /> },
    ];

    const activeLinks = isLoggedIn ? protectedLinks : publicLinks;

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
            <div className="container-tight flex items-center justify-between h-16 gap-4 mt-2 px-4 sm:px-6 lg:px-8 mx-auto">
                {/* Logo */}
                <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex items-center gap-3 shrink-0">
                    <span className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm text-base font-black">
                        HC
                    </span>
                    <span className="text-lg font-extrabold tracking-tight text-foreground hidden sm:inline">
                        HopeConnect
                    </span>
                </Link>

                {/* Main Nav (Capsule) */}
                <nav
                    className={cn(
                        "hidden lg:flex items-center gap-1 rounded-full border-2 border-foreground bg-background/90 backdrop-blur px-2 py-1.5 transition-all duration-300",
                        scrolled ? "shadow-pop" : "shadow-pop-sm",
                    )}
                >
                    {activeLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            end={link.path === "/" || link.path === "/dashboard"}
                            className={({ isActive }) => cn(
                                "px-4 py-2 text-sm font-bold rounded-full transition-all duration-200 flex items-center gap-2",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-pop-sm border-2 border-foreground"
                                    : "text-foreground hover:bg-accent",
                            )}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3 shrink-0">
                    {!isLoggedIn ? (
                        <div className="hidden lg:flex items-center gap-3">
                            <Button variant="outline" className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                <Link to="/login">Sign in</Link>
                            </Button>
                            <Button className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                <Link to="/login">Join Us</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            {/* Quick Action Button */}
                            <button className="hidden sm:flex items-center gap-2 bg-yellow-400 text-foreground px-4 py-2 rounded-full border-2 border-foreground shadow-pop-sm hover:-translate-y-0.5 active:translate-y-0 transition-all font-black text-sm">
                                <Plus size={18} strokeWidth={3} />
                                New
                            </button>

                            {/* Notifications */}
                            <button className="relative p-2.5 rounded-full border-2 border-foreground shadow-pop-sm bg-background text-foreground hover:bg-accent transition-all group">
                                <Bell size={20} />
                                <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 border-2 border-foreground rounded-full" />
                            </button>

                            {/* Profile Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                    className="flex items-center gap-2 p-1.5 pr-3 rounded-full border-2 border-foreground shadow-pop-sm bg-background hover:bg-accent transition-all"
                                >
                                    <div className="h-8 w-8 rounded-full border-2 border-foreground overflow-hidden bg-primary shrink-0">
                                        {currentUser?.avatarUrl ? (
                                            <img src={currentUser.avatarUrl} alt="User" className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="h-full w-full flex items-center justify-center text-xs font-black text-primary-foreground">
                                                {currentUser?.name?.slice(0, 2).toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                    <ChevronDown size={14} className={cn("text-foreground/60 transition-transform", showProfileMenu && "rotate-180")} />
                                </button>

                                {showProfileMenu && (
                                    <div className="absolute right-0 mt-3 w-56 bg-card border-2 border-foreground rounded-2xl shadow-pop p-2 z-[60]">
                                        <div className="px-3 py-2 border-b-2 border-foreground/10 mb-2">
                                            <p className="text-sm font-black truncate">{currentUser?.name}</p>
                                            <p className="text-[10px] font-bold text-foreground/50 uppercase tracking-widest">{userRole || 'User'}</p>
                                        </div>
                                        <button className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold rounded-xl hover:bg-accent transition-colors">
                                            <User size={18} /> Profile Settings
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-bold rounded-xl hover:bg-red-50 text-red-600 transition-colors"
                                        >
                                            <LogOut size={18} /> Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full bg-background border-2 border-foreground shadow-pop-sm text-foreground hover:bg-accent transition-all"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden mx-6 mt-2 rounded-2xl border-2 border-foreground bg-background shadow-pop animate-in slide-in-from-top duration-200">
                    <div className="p-4 flex flex-col gap-1">
                        {activeLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/" || link.path === "/dashboard"}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) => cn(
                                    "flex items-center px-4 py-3 text-sm font-bold rounded-xl transition-all",
                                    isActive ? "bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm" : "text-foreground hover:bg-accent"
                                )}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        {!isLoggedIn ? (
                            <div className="space-y-2 mt-4 pt-4 border-t-2 border-foreground/10">
                                <Button variant="outline" className="w-full h-12 text-base border-2 border-foreground shadow-pop-sm font-black" asChild>
                                    <Link to="/login" onClick={() => setIsOpen(false)}>Sign In</Link>
                                </Button>
                                <Button className="w-full h-12 text-base border-2 border-foreground shadow-pop-sm font-black" asChild>
                                    <Link to="/login" onClick={() => setIsOpen(false)}>Join Us</Link>
                                </Button>
                            </div>
                        ) : (
                            <div className="mt-4 pt-4 border-t-2 border-foreground/10">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center justify-center gap-2 h-12 text-sm font-black rounded-xl bg-red-50 text-red-600 border-2 border-red-200 hover:bg-red-100 transition-all"
                                >
                                    <LogOut size={18} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
