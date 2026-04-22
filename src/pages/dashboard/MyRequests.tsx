import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
    ChevronLeft, Settings, Filter, Download, Zap, 
    AlertCircle, CheckCircle2, Clock, Wrench, ChevronRight,
    MapPin, Camera, Search, Trash2, Edit3, MessageCircle, Check,
    Image as ImageIcon, Calendar, FileText, ArrowRight, TrendingUp, Plus, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

// Dummy data setup
const summaryCards = [
    { label: "Active Requests", count: 12, trend: "+2 this week", icon: AlertCircle, bg: "bg-[#E0F2FE]", border: "border-blue-400", text: "text-blue-900" },
    { label: "Verified", count: 5, trend: "Pending Action", icon: CheckCircle2, bg: "bg-[#F3E8FF]", border: "border-purple-400", text: "text-purple-900" },
    { label: "In Progress", count: 3, trend: "Active Work", icon: Wrench, bg: "bg-[#FEF08A]", border: "border-yellow-400", text: "text-yellow-900" },
    { label: "Resolved", count: 34, trend: "All Time", icon: CheckCircle2, bg: "bg-[#DCFCE7]", border: "border-green-400", text: "text-green-900" },
];

const mockRequests = [
    { id: "CS-9281", category: "Road", icon: "🛣️", date: "Oct 24, 2026", status: "In Progress", title: "Dangerous Pothole", location: "Elm Street, downtown edge", timelineState: 3, expectedResolution: "48 Hours", views: 42, upvotes: 15 },
    { id: "CS-9244", category: "Garbage", icon: "🗑️", date: "Oct 22, 2026", status: "Verified", title: "Overflowing Dumpster", location: "Sector 4 Park", timelineState: 2, expectedResolution: "3 Days", views: 18, upvotes: 4 },
    { id: "CS-9102", category: "Water", icon: "💧", date: "Oct 15, 2026", status: "Resolved", title: "Leaking Fire Hydrant", location: "Grand & 4th Avenue", timelineState: 5, expectedResolution: "Completed", views: 104, upvotes: 27 },
    { id: "CS-9400", category: "Safety", icon: "🛡️", date: "Oct 26, 2026", status: "Pending", title: "Broken Streetlight", location: "Maple Drive", timelineState: 1, expectedResolution: "Unassigned", views: 5, upvotes: 1 },
];

const timelineSteps = [
    { step: 1, label: "Report Received", desc: "System logged your issue." },
    { step: 2, label: "Site Verified", desc: "NGO/Official validated the claim." },
    { step: 3, label: "Work Order", desc: "Contractor assigned to fix." },
    { step: 4, label: "In Progress", desc: "Teams are on site working." },
    { step: 5, label: "Resolved", desc: "Issue completely fixed." }
];

const MyRequests = () => {
    const navigate = useNavigate();
    const [selectedId, setSelectedId] = useState(mockRequests[0].id);
    const [searchTerm, setSearchTerm] = useState("");

    const filteredRequests = mockRequests.filter(r => 
        r.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
        r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const selectedRequest = mockRequests.find(r => r.id === selectedId) || mockRequests[0];

    const getStatusTheme = (status: string) => {
        switch(status) {
            case "Resolved": return { bg: "bg-green-100", text: "text-green-800", check: true };
            case "In Progress": return { bg: "bg-yellow-100", text: "text-yellow-800", check: false };
            case "Verified": return { bg: "bg-purple-100", text: "text-purple-800", check: false };
            default: return { bg: "bg-gray-100", text: "text-gray-800", check: false };
        }
    };

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Dynamic Header */}
                <div className="mb-10 relative">
                    {/* Decorative blurred blob */}
                    <div className="absolute -top-10 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                    
                    <button 
                        onClick={() => navigate("/dashboard/member")}
                        className="text-sm font-bold flex items-center gap-1.5 text-foreground/60 hover:text-foreground mb-4 transition-colors"
                    >
                        <ChevronLeft size={16} /> Back to Dashboard
                    </button>
                    
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-6xl font-black text-foreground tracking-tight mb-3">
                                My Requests Hub
                            </h1>
                            <p className="text-foreground/70 font-bold text-lg">
                                Monitor the real-time status of the issues you've reported to the community.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <button className="flex-1 md:flex-none h-12 px-6 bg-background border-2 border-foreground rounded-xl text-sm font-black shadow-[4px_4px_0_0_hsl(0,0%,8%)] hover:-translate-y-1 transition-transform flex items-center justify-center gap-2">
                                <Filter size={18} /> Advanced Filter
                            </button>
                            <button className="flex-1 md:flex-none h-12 px-6 bg-foreground text-background border-2 border-foreground rounded-xl text-sm font-black shadow-[4px_4px_0_0_hsl(var(--primary))] hover:-translate-y-1 transition-transform flex items-center justify-center gap-2">
                                <Plus size={18} /> New Request
                            </button>
                        </div>
                    </div>
                </div>

                {/* Enhanced Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
                    {summaryCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div key={i} className={cn("relative overflow-hidden rounded-2xl border-2 shadow-pop p-5 xl:p-6 hover:-translate-y-1 transition-transform duration-300 group cursor-pointer", card.bg, card.border)}>
                                <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-125 transition-transform duration-500 pointer-events-none">
                                    <Icon size={120} />
                                </div>
                                <div className="flex items-center justify-between mb-4 relative z-10">
                                    <div className={cn("p-2 rounded-xl bg-white border-2 border-foreground shadow-sm", card.text)}>
                                        <Icon size={20} />
                                    </div>
                                    <p className={cn("text-[10px] font-black uppercase tracking-widest bg-white/50 px-2 py-1 rounded-md border border-foreground/10", card.text)}>
                                        {card.trend}
                                    </p>
                                </div>
                                <div className="relative z-10">
                                    <span className={cn("text-4xl font-black block leading-none mb-1", card.text)}>{card.count}</span>
                                    <h3 className={cn("text-sm font-black uppercase tracking-wider opacity-80", card.text)}>{card.label}</h3>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* LEFT COLUMN: Rich Ticket List (60-65%) */}
                    <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
                        
                        {/* Search Bar */}
                        <div className="flex items-center gap-3">
                            <div className="relative flex-1">
                                <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" />
                                <input 
                                    type="text" 
                                    placeholder="Search by ID, Title, or Category..." 
                                    className="w-full pl-12 pr-4 py-4 border-2 border-foreground rounded-2xl text-base font-black focus:outline-none focus:ring-4 focus:ring-primary/20 shadow-sm transition-shadow" 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <button className="h-14 w-14 flex items-center justify-center bg-card border-2 border-foreground rounded-2xl shadow-sm hover:bg-accent/20 transition-colors shrink-0">
                                <Calendar size={20} />
                            </button>
                        </div>

                        {/* List Area */}
                        <div className="space-y-4">
                            <h2 className="font-black text-lg flex items-center gap-2 px-1">
                                <FileText className="text-primary-foreground" size={20} /> Your Submissions 
                                <span className="bg-primary px-2 py-0.5 rounded-full text-xs text-primary-foreground ml-2">{filteredRequests.length}</span>
                            </h2>
                            
                            {filteredRequests.length > 0 ? filteredRequests.map((req) => {
                                const theme = getStatusTheme(req.status);
                                const isSelected = selectedId === req.id;
                                return (
                                    <div 
                                        key={req.id}
                                        onClick={() => setSelectedId(req.id)}
                                        className={cn(
                                            "bg-card border-2 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center justify-between cursor-pointer transition-all duration-300",
                                            isSelected ? "border-primary shadow-[6px_6px_0_0_hsl(var(--primary))] -translate-y-1 scale-[1.01]" : "border-foreground shadow-sm hover:shadow-pop hover:-translate-y-0.5"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            {/* Big Icon */}
                                            <div className="w-14 h-14 bg-accent/30 border-2 border-foreground/10 rounded-2xl flex items-center justify-center text-2xl shrink-0 shadow-inner">
                                                {req.icon}
                                            </div>
                                            
                                            {/* Details */}
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-[10px] font-black tracking-widest uppercase bg-foreground text-background px-2 py-0.5 rounded-md">{req.id}</span>
                                                    <span className="text-[10px] font-bold text-foreground/50">{req.date}</span>
                                                </div>
                                                <h3 className="text-lg font-black leading-tight text-foreground">{req.title}</h3>
                                                <p className="text-sm font-bold text-foreground/60 flex items-center gap-1 mt-1">
                                                    <MapPin size={12} /> {req.location}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Status & Stats */}
                                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3">
                                            <div className={cn("px-3 py-1.5 rounded-xl border-2 border-transparent font-black text-xs flex items-center gap-1.5", theme.bg, theme.text, isSelected && "border-current")}>
                                                {theme.check && <CheckCircle2 size={14} />}
                                                {req.status}
                                            </div>
                                            <div className="flex items-center gap-3 text-[10px] font-black text-foreground/40 uppercase tracking-widest">
                                                <span className="flex items-center gap-1"><TrendingUp size={12} /> {req.upvotes}</span>
                                                <span className="flex items-center gap-1"><MessageCircle size={12} /> {req.views}</span>
                                            </div>
                                        </div>
                                    </div>
                                )
                            }) : (
                                <div className="bg-card border-2 border-foreground border-dashed rounded-3xl p-12 flex flex-col items-center justify-center text-center shadow-sm">
                                    <div className="bg-accent/20 p-4 rounded-full mb-4">
                                        <Search size={32} className="text-foreground/30" />
                                    </div>
                                    <h3 className="text-xl font-black mb-2">No Reports Found</h3>
                                    <p className="text-sm font-bold text-foreground/60 max-w-sm">We couldn't find any issues matching "{searchTerm}". Try adjusting your filters.</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Enhanced Request Inspector (35-40%) */}
                    <div className="lg:col-span-5 xl:col-span-4 transition-all duration-500">
                        <div className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-6 lg:p-8 sticky top-32">
                            
                            {/* Inspector Header */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex gap-3">
                                    <div className="text-4xl mt-1">{selectedRequest.icon}</div>
                                    <div>
                                        <h2 className="text-2xl font-black leading-none mb-2">{selectedRequest.title}</h2>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] uppercase font-black tracking-widest bg-primary text-primary-foreground px-2 py-0.5 rounded-md border-2 border-foreground shrink-0">{selectedRequest.category}</span>
                                            <span className="text-xs font-bold text-foreground/50 truncate w-32">{selectedRequest.id}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mini Map Visualizer */}
                            <div className="h-32 w-full rounded-2xl border-2 border-foreground overflow-hidden mb-6 relative shadow-sm group">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" alt="Map View" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-primary/10"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full text-red-500 drop-shadow-md animate-bounce">
                                    <MapPin size={32} fill="currentColor" stroke="black" strokeWidth={1} />
                                </div>
                                <div className="absolute bottom-2 left-2 bg-background border-2 border-foreground text-[10px] font-black px-2 py-1 rounded-md shadow-sm">
                                    {selectedRequest.location}
                                </div>
                            </div>

                            {/* Live Tracking Timeline */}
                            <div className="mb-8">
                                <div className="flex items-center justify-between mb-5">
                                    <h3 className="font-black text-sm uppercase tracking-widest flex items-center gap-2">
                                        <Activity size={16} className="text-primary-foreground" /> Investigation Trail
                                    </h3>
                                    <span className="text-[10px] font-black text-foreground/50 bg-accent px-2 py-1 rounded border border-foreground/10">ETA: {selectedRequest.expectedResolution}</span>
                                </div>
                                
                                <div className="space-y-0 relative ml-2">
                                    {/* Thicker connecting path */}
                                    <div className="absolute top-4 bottom-8 left-[11px] w-1 bg-foreground/10 -z-10 rounded-full overflow-hidden">
                                        {/* Filled progress within the line */}
                                        <div className="bg-primary w-full transition-all duration-1000" style={{ height: `${((selectedRequest.timelineState - 1) / (timelineSteps.length - 1)) * 100}%` }}></div>
                                    </div>
                                    
                                    {timelineSteps.map((t, idx) => {
                                        const isCompleted = selectedRequest.timelineState > t.step;
                                        const isCurrent = selectedRequest.timelineState === t.step;
                                        const isPending = selectedRequest.timelineState < t.step;
                                        
                                        return (
                                            <div key={t.step} className={cn("flex gap-4 relative py-3", isCurrent ? "opacity-100" : isCompleted ? "opacity-70" : "opacity-40 grayscale")}>
                                                <div className={cn(
                                                    "w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all z-10",
                                                    isCompleted || isCurrent ? "bg-primary border-foreground text-primary-foreground" : "bg-card border-foreground/30",
                                                    isCurrent && "ring-4 ring-primary/20 scale-125 my-1 ml-0.5",
                                                    isCompleted && "scale-90"
                                                )}>
                                                    {(isCompleted || isCurrent) && <Check size={12} strokeWidth={4} />}
                                                </div>
                                                <div className="flex flex-col pt-0.5">
                                                    <span className="text-sm font-black leading-none">
                                                        {t.label} 
                                                        {isCurrent && <span className="ml-2 text-[9px] uppercase tracking-widest text-primary-foreground bg-primary px-1.5 py-0.5 rounded-sm">Current</span>}
                                                    </span>
                                                    <span className="text-xs font-bold mt-1 text-foreground/70">{t.desc}</span>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Evidence Box */}
                            <div className="bg-accent/20 border-2 border-dashed border-foreground/30 rounded-2xl p-4 flex gap-3 mb-8 items-center">
                                <div className="w-16 h-16 rounded-xl border-2 border-foreground overflow-hidden shadow-sm shrink-0">
                                    <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=150" alt="Issue photo" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest mb-0.5">Attachment Validated</p>
                                    <p className="text-[10px] font-bold text-foreground/60">GPS metadata matches the reported location coordinates.</p>
                                </div>
                            </div>

                            {/* Massive Action Buttons */}
                            <div className="flex flex-col gap-3">
                                {selectedRequest.timelineState === 1 ? (
                                    <>
                                        <button className="w-full h-14 bg-foreground text-background rounded-xl text-sm font-black shadow-[4px_4px_0_0_hsl(var(--primary))] hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                                            <Edit3 size={18} className="group-hover:rotate-12 transition-transform" /> Modify Report Details
                                        </button>
                                        <button className="w-full py-3 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl text-xs font-black transition-colors border-2 border-transparent hover:border-red-200">
                                            Withdraw Request
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button className="w-full h-14 bg-background border-2 border-foreground rounded-xl text-sm font-black shadow-[4px_4px_0_0_hsl(0,0%,8%)] hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                                            <MessageCircle size={18} /> Contact Assigned Official
                                        </button>
                                        <div className="text-center">
                                            <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest">Responses typically within 24 hours</span>
                                        </div>
                                    </>
                                )}
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MyRequests;
