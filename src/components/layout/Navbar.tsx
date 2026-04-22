import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import {
    Menu, X, User, LogOut, LayoutDashboard, Users, CheckSquare,
    Bell, Inbox, Database, BarChart3, Search, Target, History,
    FileText, ListTodo, Activity
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavLinkItem {
    name: string;
    path: string;
    icon?: React.ReactNode;
}

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { isLoggedIn, logout, currentUser } = useAuth();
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

    const publicLinks: NavLinkItem[] = [
        { name: "Home", path: "/" },
        { name: "How It Works", path: "/how-it-works" },
        { name: "About", path: "/about" },
    ];

    const ngoLinks: NavLinkItem[] = [
        { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} className="mr-2" /> },
        { name: "Incoming Reports", path: "/dashboard/reports", icon: <Inbox size={18} className="mr-2" /> },
        { name: "Data Sources", path: "/dashboard/data-sources", icon: <Database size={18} className="mr-2" /> },
        { name: "Task Management", path: "/dashboard/tasks", icon: <CheckSquare size={18} className="mr-2" /> },
        { name: "Volunteer Pool", path: "/dashboard/volunteers", icon: <Users size={18} className="mr-2" /> },
        { name: "Insights", path: "/dashboard/insights", icon: <BarChart3 size={18} className="mr-2" /> },
    ];

    const volunteerLinks: NavLinkItem[] = [
        { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={18} className="mr-2" /> },
        { name: "Opportunities", path: "/dashboard/opportunities", icon: <Search size={18} className="mr-2" /> },
        { name: "My Missions", path: "/dashboard/missions", icon: <Target size={18} className="mr-2" /> },
        { name: "Activity Log", path: "/dashboard/activity", icon: <History size={18} className="mr-2" /> },
    ];

    const communityLinks: NavLinkItem[] = [
        { name: "Dashboard", path: "/dashboard/member", icon: <LayoutDashboard size={18} className="mr-2" /> },
        { name: "Report Issue", path: "/dashboard/report", icon: <FileText size={18} className="mr-2" /> },
        { name: "My Requests", path: "/dashboard/requests", icon: <ListTodo size={18} className="mr-2" /> },
        { name: "Status Updates", path: "/dashboard/status", icon: <Activity size={18} className="mr-2" /> },
    ];

    const getProtectedLinks = (): NavLinkItem[] => {
        if (!currentUser) return [];
        switch (currentUser.role) {
            case 'NGO': return ngoLinks;
            case 'VOLUNTEER': return volunteerLinks;
            case 'COMMUNITY': return communityLinks;
            default: return [];
        }
    };

    const activeLinks: NavLinkItem[] = isLoggedIn ? getProtectedLinks() : publicLinks;

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
            <div className="container-tight flex items-center h-20 gap-4 mt-2 px-4 sm:px-6 lg:px-8 mx-auto">
                {/* Logo Section - Anchor Left */}
                <div className="flex-1 flex items-center justify-start">
                    <Link to={isLoggedIn ? (currentUser?.role === 'COMMUNITY' ? '/dashboard/member' : '/dashboard') : "/"} className="flex items-center gap-3 shrink-0 group transition-all hover:opacity-90">
                        <img
                            src="/favicon.ico"
                            alt="HopeConnect Logo"
                            className="h-14 w-auto object-contain transition-all"
                        />
                        <span className="text-2xl font-black tracking-tight flex items-center text-foreground">
                            HopeConnect
                        </span>
                    </Link>
                </div>

                {/* Center Section - Navigation Capsule */}
                <nav
                    className={cn(
                        "hidden lg:flex items-center gap-2 rounded-full border-2 border-foreground bg-background/90 backdrop-blur px-4 py-1.5 transition-all duration-300 overflow-x-auto no-scrollbar",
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
                                    "px-6 py-2 text-sm font-bold rounded-full transition-all duration-200 flex items-center whitespace-nowrap",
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
                    {isLoggedIn && (
                        <NavLink
                            to="/dashboard/notifications"
                            className={({ isActive }) => cn(
                                "px-4 py-2 text-sm font-bold rounded-full transition-all duration-200 flex items-center whitespace-nowrap",
                                isActive
                                    ? "bg-primary text-primary-foreground shadow-pop-sm border-2 border-foreground"
                                    : "text-foreground hover:bg-accent",
                            )}
                        >
                            <Bell size={20} />
                        </NavLink>
                    )}
                </nav>

                {/* Auth Section - Anchor Right */}
                <div className="flex-1 flex items-center justify-end">
                    <div className="hidden lg:flex items-center gap-3">
                        {!isLoggedIn ? (
                            <Button className="px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                <Link to="/login">Sign in</Link>
                            </Button>
                        ) : (
                            <>
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border-2 border-foreground shadow-pop-sm bg-background">
                                    <div className="h-8 w-8 rounded-full border-2 border-foreground overflow-hidden">
                                        <img src={currentUser?.avatarUrl} alt={currentUser?.name} className="h-full w-full object-cover" />
                                    </div>
                                    <span className="text-sm font-bold text-foreground truncate max-w-[100px]">{currentUser?.name.split(' ')[0]}</span>
                                </div>
                                <Button variant="default" className="px-5 h-11 text-base border-2 border-foreground shadow-pop-sm font-bold" onClick={handleLogout}>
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
                                <span className="mr-3">{link.icon}</span>
                                {link.name}
                            </NavLink>
                        ))}
                        {isLoggedIn && (
                            <NavLink
                                to="/dashboard/notifications"
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) => cn(
                                    "flex items-center px-4 py-3 text-sm font-semibold rounded-lg transition-colors",
                                    isActive ? "bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm" : "text-foreground hover:bg-accent"
                                )}
                            >
                                <span className="mr-3"><Bell size={18} /></span>
                                Notifications
                            </NavLink>
                        )}
                        <div className="pt-3 mt-2 border-t-2 border-foreground flex flex-col gap-3">
                            {!isLoggedIn ? (
                                <Button className="w-full justify-center px-5 text-base border-2 border-foreground shadow-pop-sm font-bold" asChild>
                                    <Link to="/login" onClick={() => setIsOpen(false)}>Sign in</Link>
                                </Button>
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
