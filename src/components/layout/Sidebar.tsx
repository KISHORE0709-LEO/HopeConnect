import React from "react";
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard, Map, Users, CheckSquare,
    HeartHandshake, ClipboardList, Briefcase,
    History, AlertCircle, FileText, BellRing
} from "lucide-react";
import { useAuth, UserRole } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface SidebarLink {
    name: string;
    path: string;
    icon: React.ReactNode;
}

const ROLE_LINKS: Record<UserRole, SidebarLink[]> = {
    NGO: [
        { name: "Community Needs", path: "/dashboard/needs", icon: <ClipboardList size={20} /> },
        { name: "Matching Engine", path: "/dashboard/matching", icon: <Briefcase size={20} /> },
        { name: "Volunteers", path: "/dashboard/directory", icon: <Users size={20} /> },
        { name: "Task Management", path: "/dashboard/tasks", icon: <CheckSquare size={20} /> },
    ],
    VOLUNTEER: [
        { name: "My Matches", path: "/dashboard/matches", icon: <HeartHandshake size={20} /> },
        { name: "Tasks", path: "/dashboard/tasks", icon: <CheckSquare size={20} /> },
        { name: "History", path: "/dashboard/history", icon: <History size={20} /> },
    ],
    COMMUNITY: [
        { name: "Report Issue", path: "/dashboard/report", icon: <AlertCircle size={20} /> },
        { name: "My Reports", path: "/dashboard/my-reports", icon: <FileText size={20} /> },
        { name: "Updates", path: "/dashboard/updates", icon: <BellRing size={20} /> },
    ],
};

const Sidebar = () => {
    const { userRole } = useAuth();

    if (!userRole) return null;

    const links = ROLE_LINKS[userRole] || [];

    return (
        <aside className="w-64 bg-background border-r-2 border-foreground hidden md:flex flex-col h-[calc(100vh-5rem)] sticky top-20">
            <div className="p-6 flex flex-col gap-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-2 px-4 italic">
                    {userRole.replace('_', ' ')} Navigation
                </p>
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => cn(
                            "flex items-center gap-3 px-4 py-3 text-sm font-bold rounded-xl transition-all duration-200 border-2 border-transparent",
                            isActive
                                ? "bg-primary text-primary-foreground border-foreground shadow-pop-sm translate-x-1"
                                : "text-foreground hover:bg-accent hover:border-foreground/10"
                        )}
                    >
                        <span className="shrink-0">{link.icon}</span>
                        <span>{link.name}</span>
                    </NavLink>
                ))}
            </div>

            <div className="mt-auto p-6">
                <div className="bg-foreground text-background rounded-2xl p-4 border-2 border-foreground shadow-pop-sm">
                    <p className="text-xs font-black uppercase tracking-tight">Pro Tip</p>
                    <p className="text-[11px] font-medium mt-1 leading-tight opacity-80">
                        Use the "+ New" button at the top to quickly add resources or report needs.
                    </p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
