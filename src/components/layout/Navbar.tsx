import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, LogOut, LayoutDashboard, Map as MapIcon, Users, CheckSquare, HeartHandshake } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { isLoggedIn, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 8);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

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
        { name: "Matching", path: "/dashboard/matching", icon: <Users size={18} className="mr-2" /> },
        { name: "Directory", path: "/dashboard/directory", icon: <User size={18} className="mr-2" /> },
        { name: "Tasks", path: "/dashboard/tasks", icon: <CheckSquare size={18} className="mr-2" /> },
    ];

    const activeLinks: { name: string; path: string; icon?: React.ReactNode }[] = isLoggedIn ? protectedLinks : publicLinks;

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

                {/* Capsule nav */}
                <nav
                    className={cn(
                        "hidden lg:flex items-center gap-1 rounded-full border-2 border-foreground bg-background/90 backdrop-blur px-2 py-1.5 transition-all duration-300",
                        scrolled ? "shadow-pop" : "shadow-pop-sm",
                    )}
                >
                    {activeLinks.map((link) => {
                        return (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/"}
                                className={({ isActive }) => cn(
                                    "px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 flex items-center whitespace-nowrap",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-pop-sm border-2 border-foreground"
                                        : "text-foreground hover:bg-accent",
                                )}
                            >
                                {link.icon}
                                {link.name}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Auth buttons */}
                <div className="hidden lg:flex items-center gap-3 shrink-0">
                    {!isLoggedIn ? (
                        <>
                            <Button variant="outline" className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                <Link to="/login">Sign in</Link>
                            </Button>
                            <Button className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                <Link to="/login">Login</Link>
                            </Button>
                        </>
                    ) : (
                        <>
                            <button className="flex items-center justify-center p-2.5 rounded-full border-2 border-foreground shadow-pop-sm bg-background text-foreground hover:bg-accent transition-colors">
                                <User size={20} />
                            </button>
                            <Button variant="default" className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" onClick={handleLogout}>
                                <LogOut size={18} className="mr-2" />
                                Logout
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile toggle */}
                <button
                    type="button"
                    className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-background border-2 border-foreground shadow-pop-sm text-foreground hover:bg-accent transition-colors"
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                    onClick={toggleMenu}
                >
                    {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden mx-6 mt-2 rounded-2xl border-2 border-foreground bg-background shadow-pop">
                    <div className="p-4 flex flex-col gap-1">
                        {activeLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                end={link.path === "/"}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) => cn(
                                    "flex items-center px-4 py-3 text-sm font-semibold rounded-lg transition-colors",
                                    isActive ? "bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm" : "text-foreground hover:bg-accent"
                                )}
                            >
                                {link.icon}
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="pt-3 mt-2 border-t-2 border-foreground flex flex-col gap-3">
                            {!isLoggedIn ? (
                                <>
                                    <Button variant="outline" className="w-full justify-center px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                        <Link to="/login" onClick={() => setIsOpen(false)}>Sign in</Link>
                                    </Button>
                                    <Button className="w-full justify-center px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                        <Link to="/login" onClick={() => setIsOpen(false)}>Login</Link>
                                    </Button>
                                </>
                            ) : (
                                <Button className="w-full justify-center px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" onClick={() => { handleLogout(); setIsOpen(false); }}>
                                    <LogOut size={18} className="mr-2" />
                                    Logout
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
