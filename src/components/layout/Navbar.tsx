import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard, Map as MapIcon, Users, CheckSquare, HeartHandshake } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { isLoggedIn, login, logout } = useAuth();
    const navigate = useNavigate();

    const toggleMenu = () => setIsOpen(!isOpen);

    const publicLinks = [
        { name: "Home", path: "/" },
        { name: "How It Works", path: "/how-it-works" },
        { name: "Impact", path: "/impact" },
        { name: "Join Us", path: "/join-us" },
        { name: "About", path: "/about" },
    ];

    const protectedLinks = [
        { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} className="mr-2" /> },
        { name: "Impact", path: "/dashboard/impact", icon: <HeartHandshake size={18} className="mr-2" /> },
        { name: "Map", path: "/dashboard/map", icon: <MapIcon size={18} className="mr-2" /> },
        { name: "Matching Engine", path: "/dashboard/matching", icon: <Users size={18} className="mr-2" /> },
        { name: "Directory", path: "/dashboard/directory", icon: <User size={18} className="mr-2" /> },
        { name: "Tasks", path: "/dashboard/tasks", icon: <CheckSquare size={18} className="mr-2" /> },
    ];

    const activeLinks: { name: string; path: string; icon?: React.ReactNode }[] = isLoggedIn ? protectedLinks : publicLinks;

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border shadow-sm">
            <div className="container-tight mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Link to={isLoggedIn ? "/dashboard" : "/"} className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-pop-sm">
                                HC
                            </div>
                            <span className="font-bold text-xl tracking-tight text-foreground">HopeConnect</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-1">
                        {activeLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${isActive
                                        ? "text-primary bg-primary/10"
                                        : "text-foreground/70 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5"
                                    }`
                                }
                            >
                                {link.icon}
                                {link.name}
                            </NavLink>
                        ))}
                    </div>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-4">
                        {!isLoggedIn ? (
                            <>
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-lg shadow-pop hover:-translate-y-0.5 active:translate-y-0 active:shadow-pop-sm transition-all"
                                >
                                    Log In
                                </Link>
                            </>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <button className="p-2 rounded-full text-foreground/70 hover:bg-black/5 hover:text-foreground transition-colors">
                                    <User size={20} />
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center px-4 py-2 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg shadow-pop hover:-translate-y-0.5 active:translate-y-0 active:shadow-pop-sm transition-all"
                                >
                                    <LogOut size={16} className="mr-2" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={toggleMenu}
                            className="p-2 rounded-md text-foreground/70 hover:text-foreground hover:bg-black/5 focus:outline-none"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-t border-border">
                    {activeLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `block px-3 py-2 rounded-md text-base font-medium ${isActive
                                    ? "text-primary bg-primary/10"
                                    : "text-foreground/70 hover:text-foreground hover:bg-black/5"
                                }`
                            }
                        >
                            <div className="flex items-center">
                                {link.icon}
                                {link.name}
                            </div>
                        </NavLink>
                    ))}
                    <div className="mt-4 pt-4 border-t border-border/50">
                        {!isLoggedIn ? (
                            <div className="flex flex-col space-y-2">
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 text-center rounded-md font-medium text-foreground hover:bg-black/5"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-2 text-center rounded-lg font-medium bg-primary text-primary-foreground shadow-pop"
                                >
                                    Log In
                                </Link>
                            </div>
                        ) : (
                            <div className="flex flex-col space-y-2">
                                <button
                                    onClick={() => {
                                        handleLogout();
                                        setIsOpen(false);
                                    }}
                                    className="flex items-center justify-center px-3 py-2 rounded-lg font-medium bg-secondary text-secondary-foreground shadow-pop"
                                >
                                    <LogOut size={18} className="mr-2" />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
