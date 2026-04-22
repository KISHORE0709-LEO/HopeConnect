import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
    ChevronLeft, Activity, MapPin, Search, Filter, 
    ArrowUpRight, ArrowDownRight, Award, Zap, Camera, PlayCircle, Image as ImageIcon,
    CheckCircle2, Wrench, Clock, Users, ArrowRight, ShieldCheck, Flame, TrendingUp
} from "lucide-react";
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { cn } from "@/lib/utils";

// Dummy Chart Data
const impactData = [
    { day: 'M', value: 12 }, { day: 'T', value: 19 }, { day: 'W', value: 15 }, 
    { day: 'T', value: 25 }, { day: 'F', value: 32 }, { day: 'S', value: 40 }, { day: 'S', value: 38 }
];

const feedData = [
    {
        id: 1, type: "resolved", title: "Pothole Repair Finalized",
        desc: "City maintenance finished repairs on the massive crater after 24 community upvotes and 3 critical escalations.",
        time: "10 mins ago", location: "Elm Street",
        image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=600",
        aiPrediction: null, isLive: true, isNearby: true, isMyIssue: false, progressPct: 100, team: "Public Works Dept"
    },
    {
        id: 2, type: "started", title: "Park Cleanup Drive Started",
        desc: "Over 40 volunteers have checked in and begun clearing debris from the storm.",
        time: "1 hour ago", location: "Sector 4 Park",
        image: null,
        aiPrediction: "95% chance of completion before sunset based on volunteer count.",
        isLive: true, isNearby: true, isMyIssue: true, progressPct: 35, team: "Local Volunteers"
    },
    {
        id: 3, type: "assigned", title: "NGO Verified Toxic Dump",
        desc: "'Green Earth' NGO has officially verified the illegal dumping case and dispatched an inspection team.",
        time: "3 hours ago", location: "North Highway Exit",
        image: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=600",
        aiPrediction: "Expected to be upgraded to 'Critical Response' within 12 hours.",
        isLive: false, isNearby: false, isMyIssue: true, progressPct: 60, team: "Green Earth NGO"
    },
    {
        id: 4, type: "started", title: "Streetlight Technician Dispatched",
        desc: "Technician en route to resolve the continuously flickering light affecting neighborhood safety.",
        time: "5 hours ago", location: "Maple Drive",
        image: null,
        aiPrediction: "Estimated arrival in 15 mins. Fix usually takes 45 mins.",
        isLive: false, isNearby: true, isMyIssue: false, progressPct: 80, team: "City Electrical"
    }
];

const StatusUpdates = () => {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState("Live feed");

    const filteredFeed = feedData.filter(item => {
        if (activeFilter === "Nearby radar") return item.isNearby;
        if (activeFilter === "My reports") return item.isMyIssue;
        return true;
    });

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Ticker / Overview */}
                <div className="mb-8 border-b-2 border-foreground/10 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <button 
                            onClick={() => navigate("/dashboard/member")}
                            className="text-sm font-bold flex items-center gap-1.5 text-foreground/60 hover:text-foreground mb-4 transition-colors"
                        >
                            <ChevronLeft size={16} /> Back to Dashboard
                        </button>
                        <h1 className="text-4xl md:text-5xl font-black text-foreground tracking-tight flex items-center gap-3">
                            City Command Center <span className="relative flex h-4 w-4 mt-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span></span>
                        </h1>
                        <p className="text-foreground/70 font-bold mt-2">Real-time macro view of civic resolution progress.</p>
                    </div>
                </div>

                {/* 3-Column Layout Base */}
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* LEFT COLUMN: Controls & Mini Map (25%) */}
                    <div className="lg:col-span-3 flex flex-col gap-6 sticky top-28">
                        
                        {/* Control Panel */}
                        <div className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-6">
                            <h2 className="font-black text-sm uppercase tracking-widest mb-4 text-foreground/50">Radar Filters</h2>
                            <div className="flex flex-col gap-3 relative z-10">
                                {["Live feed", "Nearby radar", "My reports"].map(f => (
                                    <button
                                        key={f}
                                        onClick={() => setActiveFilter(f)}
                                        className={cn(
                                            "w-full text-left px-4 py-3 rounded-xl border-2 font-black transition-all duration-300",
                                            activeFilter === f 
                                                ? "bg-primary border-foreground text-primary-foreground shadow-[4px_4px_0_0_hsl(0,0%,8%)] -translate-y-1" 
                                                : "bg-background border-transparent text-foreground/60 hover:border-foreground/20 hover:bg-accent/20"
                                        )}
                                    >
                                        <div className="flex items-center justify-between">
                                            {f}
                                            {activeFilter === f && <ArrowRight size={16} />}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Top Responders Card */}
                        <div className="bg-gradient-to-br from-[#FEF08A] to-[#FDE047] border-2 border-foreground rounded-[2rem] shadow-pop p-6 relative overflow-hidden">
                            <Flame className="absolute -right-4 -bottom-4 text-yellow-600/20" size={120} />
                            <h3 className="font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                <Award size={16} /> Hot Zones
                            </h3>
                            <div className="space-y-4 relative z-10">
                                <div className="flex justify-between items-center text-sm font-bold border-b border-yellow-600/20 pb-2">
                                    <span>1. Sector 4 Park</span>
                                    <span className="bg-foreground text-background px-2 py-0.5 rounded-md text-[10px] font-black tracking-widest">12 ACTIVE</span>
                                </div>
                                <div className="flex justify-between items-center text-sm font-bold border-b border-yellow-600/20 pb-2">
                                    <span>2. Elm Street</span>
                                    <span className="bg-foreground/10 text-foreground px-2 py-0.5 rounded-md text-[10px] font-black tracking-widest">5 ACTIVE</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* MIDDLE COLUMN: Grand Feed (50%) */}
                    <div className="lg:col-span-6 flex flex-col">
                        
                        <div className="flex items-center justify-between px-2 mb-6">
                            <h2 className="font-black text-xl flex items-center gap-2">
                                <Activity size={24} /> Streaming Updates
                            </h2>
                            <div className="text-[10px] font-black uppercase tracking-widest bg-accent px-3 py-1.5 rounded-full border border-foreground/10 flex items-center gap-2">
                                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div> System Online
                            </div>
                        </div>

                        <div className="relative">
                            {/* The core timeline backbone */}
                            <div className="absolute left-7 top-6 bottom-0 w-1 bg-foreground/10 rounded-full z-0 hidden sm:block"></div>

                            <div className="space-y-8 relative z-10">
                                {filteredFeed.length > 0 ? filteredFeed.map((update, idx) => (
                                    <div key={update.id} className="relative flex min-w-0">
                                        
                                        {/* Timeline Node */}
                                        <div className="w-14 shrink-0 flex justify-center hidden sm:flex">
                                            <div className="w-14 h-14 bg-background border-2 border-foreground rounded-2xl flex items-center justify-center p-1 shadow-sm mt-4 z-10 transition-transform hover:scale-110">
                                                {update.type === "resolved" ? (
                                                    <div className="w-full h-full bg-green-100 rounded-xl flex items-center justify-center"><CheckCircle2 className="text-green-700" size={20} /></div>
                                                ) : update.type === "assigned" ? (
                                                    <div className="w-full h-full bg-purple-100 rounded-xl flex items-center justify-center"><ShieldCheck className="text-purple-700" size={20} /></div>
                                                ) : (
                                                    <div className="w-full h-full bg-yellow-100 rounded-xl flex items-center justify-center"><Wrench className="text-yellow-700" size={20} /></div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Feed Card */}
                                        <div className="flex-1 sm:pl-6 min-w-0">
                                            <div className="bg-card border-2 border-foreground rounded-[2rem] p-6 shadow-pop hover:shadow-[8px_8px_0_0_hsl(0,0%,8%)] transition-all duration-300 group">
                                                
                                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                                    <div className="flex items-center gap-2">
                                                        {update.isLive && (
                                                            <span className="bg-red-500 text-white border-2 border-foreground text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md shadow-[2px_2px_0_0_hsl(0,0%,8%)] flex items-center gap-1.5 animate-pulse">
                                                                Live Focus
                                                            </span>
                                                        )}
                                                        <span className="bg-foreground text-background text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-md">
                                                            {update.team}
                                                        </span>
                                                    </div>
                                                    <span className="text-xs font-bold text-foreground/50 flex items-center gap-1"><Clock size={12} /> {update.time}</span>
                                                </div>

                                                <h3 className="text-2xl font-black text-foreground mb-3 leading-tight pr-4">
                                                    {update.title}
                                                </h3>
                                                
                                                <p className="text-[15px] font-bold text-foreground/70 mb-5 leading-relaxed">
                                                    {update.desc}
                                                </p>

                                                {update.image && (
                                                    <div className="w-full rounded-2xl border-2 border-foreground overflow-hidden mb-5 relative group/img shadow-sm h-64">
                                                        <img src={update.image} alt={update.title} className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-700" />
                                                        <div className="absolute top-3 left-3 bg-background/90 backdrop-blur-md border-2 border-foreground px-3 py-1 flex items-center gap-1.5 rounded-lg text-xs font-black uppercase tracking-wider">
                                                            <MapPin size={14} className="text-primary-foreground" /> {update.location}
                                                        </div>
                                                    </div>
                                                )}

                                                {!update.image && (
                                                    <div className="mb-5 flex items-center gap-1.5 text-xs font-bold text-foreground/50 border-l-4 border-foreground/20 pl-3">
                                                        <MapPin size={14} /> At {update.location}
                                                    </div>
                                                )}

                                                {update.aiPrediction && (
                                                    <div className="bg-[#FEF08A] border-2 border-foreground rounded-2xl p-4 shadow-[4px_4px_0_0_hsl(0,0%,8%)] relative overflow-hidden">
                                                        <div className="absolute right-0 top-0 opacity-10 blur-sm mix-blend-overlay">
                                                            <Zap size={100} />
                                                        </div>
                                                        <div className="relative z-10">
                                                            <div className="flex gap-3 items-start mb-3">
                                                                <div className="bg-white p-2 rounded-xl border-2 border-foreground shadow-sm">
                                                                    <Zap size={16} className="text-yellow-600" />
                                                                </div>
                                                                <div>
                                                                    <p className="text-[10px] font-black text-yellow-800 uppercase tracking-widest mt-0.5 mb-1">Deep AI Prediction</p>
                                                                    <p className="text-sm font-black text-yellow-900 leading-snug">
                                                                        {update.aiPrediction}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            {update.progressPct && (
                                                                <div>
                                                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-yellow-800 mb-1">
                                                                        <span>Projected Progress</span>
                                                                        <span>{update.progressPct}%</span>
                                                                    </div>
                                                                    <div className="w-full bg-white h-3 rounded-full border-2 border-foreground overflow-hidden">
                                                                        <div className="bg-foreground h-full relative" style={{ width: `${update.progressPct}%` }}>
                                                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/30 truncate"></div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                )) : (
                                    <div className="bg-card border-4 border-foreground border-dashed rounded-[2rem] p-16 text-center shadow-sm">
                                        <Activity size={48} className="mx-auto text-foreground/20 mb-4" />
                                        <h3 className="text-2xl font-black mb-2">Radar Empty</h3>
                                        <p className="text-foreground/50 font-bold max-w-sm mx-auto">No immediate pulses detected matching your current surveillance filters.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Analytics (25%) */}
                    <div className="lg:col-span-3 flex flex-col gap-6 sticky top-28 mt-8 lg:mt-0">
                        
                        {/* Resolution Velocity Chart */}
                        <div className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-6">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h3 className="font-black text-sm uppercase tracking-widest text-foreground/50">Velocity</h3>
                                    <p className="text-3xl font-black mt-1">112<span className="text-sm text-foreground/50 font-bold tracking-normal ml-1">avg/week</span></p>
                                </div>
                                <div className="bg-green-100 text-green-700 p-2 rounded-xl border border-green-300">
                                    <TrendingUp size={20} />
                                </div>
                            </div>
                            
                            <div className="h-32 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={impactData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <Tooltip 
                                            contentStyle={{ background: "var(--card)", border: "2px solid hsl(0 0% 8%)", borderRadius: "12px", boxShadow: "4px 4px 0 hsl(0 0% 8%)", fontWeight: 900 }} 
                                            itemStyle={{ color: "hsl(0 0% 8%)" }}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Impact Level Profile */}
                        <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-[2rem] shadow-pop relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4">
                                <div className="bg-primary-foreground text-primary px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase border border-foreground/10">
                                    Top 10%
                                </div>
                            </div>
                            <div className="p-6">
                                <Award size={32} className="mb-4 text-primary-foreground" />
                                <h3 className="font-black text-2xl mb-1">Impact Level 8</h3>
                                <p className="text-sm font-bold text-primary-foreground/80 mb-6">You've actively assisted in verifying 14 local issues.</p>
                                
                                <div className="h-3 w-full bg-background/20 rounded-full border border-foreground/20 overflow-hidden mb-2">
                                    <div className="h-full bg-foreground" style={{ width: "85%" }}></div>
                                </div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/70 text-right">
                                    4 points to Level 9
                                </p>
                            </div>
                            <button className="w-full py-4 bg-foreground text-background font-black text-xs uppercase tracking-widest hover:bg-foreground/90 transition-colors flex justify-center gap-2 items-center">
                                View Leaderboard <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default StatusUpdates;
