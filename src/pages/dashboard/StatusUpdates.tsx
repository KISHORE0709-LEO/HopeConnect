import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ChevronLeft, Activity, MapPin, Search, Filter,
    ArrowUpRight, ArrowDownRight, Award, Zap, Camera, PlayCircle, Image as ImageIcon,
    CheckCircle2, Wrench, Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

const feedData = [
    {
        id: 1,
        type: "resolved",
        title: "Pothole Repair Completed",
        desc: "City maintenance finished repairs after 24 community votes.",
        time: "10 mins ago",
        location: "Elm Street",
        image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400",
        aiPrediction: null,
        isLive: true,
        isNearby: true,
        isMyIssue: false,
        progressPct: 100
    },
    {
        id: 2,
        type: "started",
        title: "Park Cleanup Drive Started",
        desc: "Over 40 volunteers have checked in and begun clearing debris.",
        time: "1 hour ago",
        location: "Sector 4 Park",
        image: null,
        aiPrediction: "95% chance of completion before sunset based on volunteer count.",
        isLive: false,
        isNearby: true,
        isMyIssue: true,
        progressPct: 35
    },
    {
        id: 3,
        type: "assigned",
        title: "NGO Verified Report",
        desc: "'Green Earth' NGO has officially verified the illegal dumping case.",
        time: "3 hours ago",
        location: "North Highway Exit",
        image: null,
        aiPrediction: null,
        isLive: false,
        isNearby: false,
        isMyIssue: true,
        progressPct: 60
    },
    {
        id: 4,
        type: "started",
        title: "Streetlight Technician Dispatched",
        desc: "Technician en route to resolve flickering light.",
        time: "5 hours ago",
        location: "Maple Drive",
        image: null,
        aiPrediction: "Estimated arrival in 15 mins. Fix usually takes 45 mins.",
        isLive: false,
        isNearby: true,
        isMyIssue: false,
        progressPct: 80
    }
];

const StatusUpdates = () => {
    const navigate = useNavigate();
    const [filter, setFilter] = useState("All");

    const filteredFeed = feedData.filter(item => {
        if (filter === "Nearby") return item.isNearby;
        if (filter === "My Issues") return item.isMyIssue;
        return true;
    });

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8 border-b-2 border-foreground/10 pb-8 relative">
                    {/* Decorative Pulse (Notification feeling) */}
                    <div className="absolute right-0 top-0 w-24 h-24 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-red-100 rounded-lg border-2 border-red-300">
                                    <Activity size={24} className="text-red-600 animate-pulse" />
                                </div>
                                <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight">
                                    Status Updates
                                </h1>
                            </div>
                            <p className="text-foreground/70 font-bold md:text-lg max-w-lg">
                                Track real-time progress of issues directly impacting your community.
                            </p>
                        </div>

                        {/* Filters */}
                        <div className="flex bg-card border-2 border-foreground rounded-xl shadow-pop-sm overflow-hidden w-full md:w-auto">
                            {["All", "Nearby", "My Issues"].map(f => (
                                <button
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={cn(
                                        "flex-1 md:px-6 py-2.5 text-sm font-black border-r-2 border-foreground last:border-0 transition-colors",
                                        filter === f ? "bg-primary text-primary-foreground" : "bg-card text-foreground/60 hover:bg-accent/20"
                                    )}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">

                    {/* LEFT COLUMN: Live Activity Feed (65%) */}
                    <div className="lg:col-span-8 flex flex-col gap-6">

                        <div className="flex items-center justify-between px-2">
                            <h2 className="font-black text-xl flex items-center gap-2">
                                Activity Feed <span className="flex h-2 w-2 rounded-full bg-red-500 animate-ping"></span>
                            </h2>
                            <button className="text-sm font-bold text-foreground/60 hover:text-foreground flex items-center gap-1">
                                <Filter size={14} /> Sort by Newest
                            </button>
                        </div>

                        <div className="space-y-6">
                            {filteredFeed.length > 0 ? filteredFeed.map((update) => (
                                <div key={update.id} className="bg-card border-2 border-foreground rounded-2xl p-5 md:p-6 shadow-pop hover:-translate-y-1 transition-transform relative group">

                                    {/* Live Badge */}
                                    {update.isLive && (
                                        <div className="absolute -top-3 -right-3 md:top-4 md:right-4 z-10">
                                            <span className="bg-red-500 text-white border-2 border-foreground text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-[2px_2px_0_0_hsl(0,0%,8%)] flex items-center gap-1.5 animate-bounce">
                                                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span> Live
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex gap-4 md:gap-6">
                                        <div className="shrink-0 pt-1 hidden sm:block">
                                            {update.type === "resolved" ? (
                                                <div className="w-12 h-12 bg-green-100 border-2 border-green-400 rounded-[1rem] flex items-center justify-center">
                                                    <CheckCircle2 className="text-green-700" size={24} />
                                                </div>
                                            ) : update.type === "assigned" ? (
                                                <div className="w-12 h-12 bg-purple-100 border-2 border-purple-400 rounded-[1rem] flex items-center justify-center">
                                                    <Award className="text-purple-700" size={24} />
                                                </div>
                                            ) : (
                                                <div className="w-12 h-12 bg-yellow-100 border-2 border-yellow-400 rounded-[1rem] flex items-center justify-center">
                                                    <Wrench className="text-yellow-700" size={24} />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="mb-1 flex flex-wrap items-center gap-2 text-xs font-bold text-foreground/50">
                                                <span className="flex items-center gap-1"><Clock size={12} /> {update.time}</span>
                                                <span>•</span>
                                                <span className="flex items-center gap-1"><MapPin size={12} /> {update.location}</span>
                                            </div>

                                            <h3 className="text-lg md:text-xl font-black text-foreground mb-2 leading-tight pr-12">
                                                {update.title}
                                            </h3>

                                            <p className="text-sm font-medium text-foreground/80 mb-4 leading-relaxed">
                                                {update.desc}
                                            </p>

                                            {update.image && (
                                                <div className="w-full h-40 md:h-56 rounded-xl border-2 border-foreground overflow-hidden mb-4 relative shadow-sm group-hover:shadow-[4px_4px_0_0_hsl(0,0%,8%)] transition-shadow">
                                                    <img src={update.image} alt={update.title} className="w-full h-full object-cover" />
                                                    <div className="absolute top-2 left-2 bg-background/90 backdrop-blur-sm border-2 border-foreground px-2 py-1 flex items-center gap-1 rounded-md text-[10px] font-black uppercase tracking-wider">
                                                        <ImageIcon size={12} /> After
                                                    </div>
                                                </div>
                                            )}

                                            {update.aiPrediction && (
                                                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-3 flex flex-col gap-2 shadow-sm mt-3 group-hover:bg-yellow-100 transition-colors">
                                                    <div className="flex gap-3 items-start">
                                                        <Zap size={16} className="text-yellow-700 shrink-0 mt-0.5" />
                                                        <p className="text-xs font-bold text-yellow-900 leading-tight">
                                                            <span className="font-black">AI Prediction:</span> {update.aiPrediction}
                                                        </p>
                                                    </div>
                                                    {update.progressPct && (
                                                        <div className="mt-1 w-full bg-yellow-200 h-2 rounded-full border border-yellow-400 overflow-hidden">
                                                            <div className="bg-yellow-600 h-full transition-all duration-1000 ease-in-out" style={{ width: `${update.progressPct}%` }}></div>
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="bg-card border-2 border-foreground border-dashed rounded-2xl p-10 text-center shadow-sm">
                                    <p className="text-foreground/50 font-bold">No active updates matching your set filter.</p>
                                </div>
                            )}

                            <button className="w-full py-4 rounded-xl border-2 border-dashed border-foreground/30 text-sm font-black text-foreground/60 hover:text-foreground hover:border-foreground hover:bg-black/5 transition-colors">
                                Load Earlier Updates
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Insights & Stats (35%) */}
                    <div className="lg:col-span-4 flex flex-col gap-6">

                        {/* 1. Community Impact Card */}
                        <div className="bg-card border-2 border-foreground rounded-2xl p-6 shadow-pop">
                            <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                                <Activity size={18} className="text-primary-foreground" /> Community Impact
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 text-center">
                                    <p className="text-3xl font-black text-green-700">128</p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-green-900/70 mt-1">Resolved</p>
                                    <p className="text-xs font-bold text-green-700 flex items-center justify-center gap-0.5 mt-2">
                                        <ArrowUpRight size={14} /> 12% this week
                                    </p>
                                </div>
                                <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 text-center">
                                    <p className="text-3xl font-black text-yellow-700">14</p>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-yellow-900/70 mt-1">In Progress</p>
                                    <p className="text-xs font-bold text-yellow-700 flex items-center justify-center gap-0.5 mt-2">
                                        <ArrowDownRight size={14} /> 5% this week
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 2. Your Contribution */}
                        <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-2xl p-6 shadow-pop relative overflow-hidden">
                            <div className="absolute right-[-20px] bottom-[-20px] opacity-10 pointer-events-none">
                                <Award size={120} />
                            </div>
                            <h3 className="font-black text-lg mb-2 relative z-10">Your Contribution</h3>
                            <p className="text-sm font-bold text-primary-foreground/90 mb-5 relative z-10">
                                You ranked in the top 15% of active citizens this month!
                            </p>

                            <div className="relative z-10 mb-2">
                                <div className="flex justify-between text-xs font-black mb-1">
                                    <span>Active Citizen Level</span>
                                    <span>75%</span>
                                </div>
                                <div className="h-3 w-full bg-background/20 rounded-full border-2 border-foreground overflow-hidden">
                                    <div className="h-full bg-foreground" style={{ width: "75%" }}></div>
                                </div>
                                <p className="text-[10px] font-bold text-primary-foreground/70 mt-2 text-right">
                                    Only 2 reports left to unlock next tier
                                </p>
                            </div>
                        </div>

                        {/* 3. Local Map View */}
                        <div className="bg-card border-2 border-foreground rounded-2xl p-5 shadow-pop">
                            <h3 className="font-black text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                                <MapPin size={16} className="text-primary-foreground" /> Area Overview
                            </h3>
                            <div className="h-36 w-full rounded-xl border-2 border-foreground overflow-hidden mb-4 relative bg-accent">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" alt="Mini Map" className="w-full h-full object-cover opacity-80 mix-blend-multiply" />

                                {/* Mock map pings */}
                                <div className="absolute top-1/3 left-1/4 h-3 w-3 bg-red-500 rounded-full border border-foreground shadow-sm">
                                    <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>
                                </div>
                                <div className="absolute top-1/2 left-1/2 h-3 w-3 bg-green-500 rounded-full border border-foreground shadow-sm"></div>
                                <div className="absolute bottom-1/3 right-1/4 h-3 w-3 bg-yellow-500 rounded-full border border-foreground shadow-sm"></div>
                            </div>
                            <button className="w-full py-3 bg-background border-2 border-foreground rounded-xl text-sm font-black shadow-[2px_2px_0_0_hsl(0,0%,8%)] hover:-translate-y-0.5 transition-transform hover:bg-black/5 flex items-center justify-center gap-2">
                                Open Interactive Map
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default StatusUpdates;
