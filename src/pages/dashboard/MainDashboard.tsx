import React, { useState } from "react";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend,
} from "recharts";
import {
    ArrowUpRight, Zap, AlertTriangle, MapPin, Users, CheckCircle2,
    ChevronRight, RefreshCw, ExternalLink, Star, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Data ──────────────────────────────────────────────────────────────
const chartData = [
    { month: "Jan", reach: 42, growth: 28 },
    { month: "Feb", reach: 55, growth: 35 },
    { month: "Mar", reach: 48, growth: 40 },
    { month: "Apr", reach: 70, growth: 52 },
    { month: "May", reach: 88, growth: 61 },
    { month: "Jun", reach: 95, growth: 74 },
    { month: "Jul", reach: 110, growth: 88 },
    { month: "Aug", reach: 130, growth: 105 },
    { month: "Sep", reach: 98, growth: 78 },
    { month: "Oct", reach: 75, growth: 60 },
    { month: "Nov", reach: 118, growth: 92 },
    { month: "Dec", reach: 140, growth: 115 },
];

const urgentNeeds = [
    {
        id: 1,
        region: "Omo Valley",
        resource: "Antibiotics (500 units)",
        status: "DETECTED",
        statusColor: "text-red-600",
        statusDot: "bg-red-500",
        confidence: "88% Confidence",
        tag: "CRITICAL NEED",
        tagColor: "bg-red-100 text-red-700",
        signal: "UNCLAIMED",
        signalColor: "text-foreground/50",
        volunteer: "David M. (Lead) & 2 others available",
    },
    {
        id: 2,
        region: "Tana River",
        resource: "Water Filters (1.2k units)",
        status: "VERIFIED",
        statusColor: "text-blue-600",
        statusDot: "bg-blue-500",
        confidence: "Cluster Detected",
        tag: "HIGH PRIORITY",
        tagColor: "bg-primary/20 text-primary-foreground",
        signal: "CLAIMED",
        signalColor: "text-green-600",
        volunteer: "Sarah K. & team confirmed",
    },
    {
        id: 3,
        region: "Marsabit",
        resource: "Solar Panels (12 arrays)",
        status: "DISPATCHED",
        statusColor: "text-green-600",
        statusDot: "bg-green-500",
        confidence: "Est. Arrival 4H",
        tag: "MEDIUM",
        tagColor: "bg-yellow-100 text-yellow-700",
        signal: "DUPLICATE DETECTED",
        signalColor: "text-orange-500",
        volunteer: "Auto-dispatched unit",
    },
];

const predictedNeeds = [
    { region: "Coastal Sector", status: "STABLE", statusColor: "text-green-600 bg-green-100" },
    { region: "South Sector", status: "RISING TREND", statusColor: "text-red-600 bg-red-100" },
    { region: "Rift Valley", status: "MONITORING", statusColor: "text-yellow-700 bg-yellow-100" },
];

// ── Sub-components ────────────────────────────────────────────────────
const FilterBtn = ({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) => (
    <button
        onClick={onClick}
        className={cn(
            "px-5 py-1.5 rounded-full text-sm font-bold border-2 border-foreground transition-all",
            active
                ? "bg-foreground text-background shadow-pop-sm"
                : "bg-card text-foreground hover:bg-accent"
        )}
    >
        {label}
    </button>
);

// ── Main Component ────────────────────────────────────────────────────
const MainDashboard = () => {
    const [activeFilter, setActiveFilter] = useState("Today");
    const filters = ["Today", "This Month", "YTD"];

    return (
        <div className="min-h-screen bg-background pb-16">
            <div className="w-full max-w-[1400px] mx-auto px-6 lg:px-10 py-8 space-y-7">

                {/* ── Row 1: Header + AI Insights ─────────────────────── */}
                <div className="flex flex-col lg:flex-row gap-6 items-start">

                    {/* Left: Title + filters */}
                    <div className="flex-1 space-y-3">
                        <p className="text-xs font-bold uppercase tracking-widest text-foreground/50">Regional Performance</p>
                        <div className="flex items-center gap-4 flex-wrap">
                            <h1 className="text-5xl font-extrabold tracking-tight leading-none">Dashboard Overview</h1>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 border-2 border-green-400 text-green-700 text-sm font-black">
                                <ArrowUpRight size={15} /> +14.2%
                            </span>
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                            {filters.map(f => (
                                <FilterBtn key={f} label={f} active={activeFilter === f} onClick={() => setActiveFilter(f)} />
                            ))}
                        </div>
                    </div>

                    {/* Right: AI Insights card */}
                    <div className="w-full lg:w-80 bg-card border-2 border-foreground rounded-2xl shadow-pop p-5 shrink-0">
                        <div className="flex items-center gap-2 mb-4">
                            <Zap size={16} className="text-primary" />
                            <span className="text-xs font-black uppercase tracking-widest text-primary">AI Insights</span>
                        </div>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <div className="w-1 rounded-full bg-primary shrink-0" />
                                <p className="text-sm font-medium text-foreground/80 leading-snug">
                                    <span className="font-black text-foreground">New Need Detected:</span> Sudden 20% surge in water requirements at Omo Valley sector.
                                </p>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-1 rounded-full bg-red-500 shrink-0" />
                                <p className="text-sm font-medium text-foreground/80 leading-snug">
                                    <span className="font-black text-foreground">High-Risk Zone:</span> Predicted medical shortage in Northern Sector within 48h.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Row 2: KPI Cards ─────────────────────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                    {/* Hero KPI */}
                    <div className="md:col-span-1 bg-card border-2 border-foreground rounded-2xl shadow-pop p-8 flex flex-col justify-between min-h-[180px]">
                        <p className="text-sm font-bold text-foreground/60">Total Lives Impacted</p>
                        <div>
                            <p className="text-6xl font-black tracking-tight mt-2">1,248,302</p>
                            <div className="mt-5">
                                <div className="w-full bg-foreground/10 rounded-full h-2.5 border border-foreground/20">
                                    <div className="h-2.5 rounded-full bg-foreground" style={{ width: "75%" }} />
                                </div>
                                <p className="text-xs font-bold text-foreground/50 mt-2">75% of goal</p>
                            </div>
                        </div>
                    </div>

                    {/* Active Volunteers */}
                    <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-8 flex flex-col justify-between min-h-[180px]">
                        <div className="flex items-center gap-2">
                            <Users size={20} className="text-primary" />
                            <p className="text-sm font-bold text-foreground/60">Active Volunteers</p>
                        </div>
                        <div>
                            <p className="text-5xl font-black tracking-tight mt-3">24,810</p>
                            <p className="mt-3 text-sm font-bold text-green-600 flex items-center gap-1">
                                <ArrowUpRight size={15} /> 422 this week
                            </p>
                        </div>
                    </div>

                    {/* High Priority Needs — accent card */}
                    <div className="bg-foreground text-background border-2 border-foreground rounded-2xl shadow-pop p-8 flex flex-col justify-between min-h-[180px]">
                        <div className="flex items-center gap-2">
                            <Star size={18} className="text-primary" fill="currentColor" />
                            <p className="text-sm font-bold opacity-70">High Priority Needs</p>
                        </div>
                        <div>
                            <p className="text-6xl font-black tracking-tight mt-3">14</p>
                        </div>
                        <button className="mt-4 w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-black border-2 border-background/30 hover:brightness-105 transition-all">
                            Review Now <ChevronRight size={16} />
                        </button>
                    </div>
                </div>

                {/* ── Row 3: KPI stat strip ───────────────────────────── */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { label: "Active Needs", value: "124", icon: <AlertTriangle size={18} className="text-red-500" /> },
                        { label: "NGOs Connected", value: "15", icon: <CheckCircle2 size={18} className="text-primary" /> },
                        { label: "Avg Response Time", value: "14m", icon: <Clock size={18} className="text-yellow-500" /> },
                        { label: "Tasks Completed", value: "892", icon: <CheckCircle2 size={18} className="text-green-500" /> },
                    ].map(({ label, value, icon }) => (
                        <div key={label} className="bg-card border-2 border-foreground rounded-xl shadow-pop-sm p-5 flex items-center gap-4">
                            <div className="shrink-0 h-10 w-10 rounded-full bg-background border-2 border-foreground flex items-center justify-center shadow-pop-sm">
                                {icon}
                            </div>
                            <div>
                                <p className="text-xs font-bold text-foreground/50 uppercase tracking-wide">{label}</p>
                                <p className="text-2xl font-black mt-0.5">{value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Row 4: Chart + Predicted Needs ──────────────────── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                    {/* Bar Chart */}
                    <div className="lg:col-span-2 bg-card border-2 border-foreground rounded-2xl shadow-pop p-7">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-black">Impact Over Time</h2>
                            <div className="flex items-center gap-5 text-xs font-bold text-foreground/60">
                                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-foreground inline-block" /> Reach</span>
                                <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary inline-block" /> Growth</span>
                            </div>
                        </div>
                        <ResponsiveContainer width="100%" height={260}>
                            <BarChart data={chartData} barGap={3} barCategoryGap="28%">
                                <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 8% / 0.08)" vertical={false} />
                                <XAxis
                                    dataKey="month"
                                    tick={{ fontSize: 11, fontWeight: 700, fill: "hsl(0 0% 8% / 0.5)" }}
                                    axisLine={false} tickLine={false}
                                />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{
                                        background: "hsl(48 100% 97%)",
                                        border: "2px solid hsl(0 0% 8%)",
                                        borderRadius: "12px",
                                        fontWeight: 700,
                                        fontSize: 12,
                                        boxShadow: "3px 3px 0 hsl(0 0% 8%)",
                                    }}
                                    cursor={{ fill: "hsl(0 0% 8% / 0.04)" }}
                                />
                                <Bar dataKey="reach" fill="hsl(0 0% 8%)" radius={[4, 4, 0, 0]} name="Reach" />
                                <Bar dataKey="growth" fill="hsl(205 85% 68%)" radius={[4, 4, 0, 0]} name="Growth" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Predicted Needs */}
                    <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-7 flex flex-col">
                        <div className="flex items-center justify-between mb-5">
                            <h2 className="text-lg font-black uppercase tracking-wide text-primary">Predicted Needs</h2>
                            <RefreshCw size={16} className="text-foreground/40 cursor-pointer hover:text-foreground transition-colors" />
                        </div>

                        {/* Geo-risk map placeholder */}
                        <div className="flex-1 rounded-xl border-2 border-foreground/20 bg-gradient-to-br from-primary/10 via-background to-red-100/40 mb-5 min-h-[130px] flex items-center justify-center relative overflow-hidden">
                            <div className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-widest text-foreground/40">Geo-Risk Map</div>
                            <div className="h-20 w-20 rounded-full bg-red-300/30 blur-2xl" />
                            <div className="absolute h-10 w-10 rounded-full bg-primary/30 blur-xl top-8 right-10" />
                            <MapPin size={22} className="text-red-500 relative z-10" />
                        </div>

                        <div className="space-y-3">
                            {predictedNeeds.map(({ region, status, statusColor }) => (
                                <div key={region} className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-foreground">{region}</span>
                                    <span className={cn("text-[11px] font-black px-2.5 py-1 rounded-full border border-current", statusColor)}>
                                        {status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Row 5: Urgent Local Needs table ─────────────────── */}
                <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop overflow-hidden">

                    {/* Table header */}
                    <div className="flex items-center justify-between px-7 py-5 border-b-2 border-foreground">
                        <div className="flex items-center gap-3">
                            <h2 className="text-lg font-black">Urgent Local Needs</h2>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border-2 border-primary/40 text-primary-foreground text-xs font-black">
                                <Zap size={11} /> AI OPTIMIZED
                            </span>
                        </div>
                        <button className="flex items-center gap-1.5 text-sm font-black text-primary hover:underline">
                            View All Field Reports <ExternalLink size={13} />
                        </button>
                    </div>

                    {/* Column labels */}
                    <div className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_1.5fr] px-7 py-3 border-b border-foreground/20 bg-background/50">
                        {["Region & Resource", "Workflow Status", "AI Intelligence", "Signals", "Actions"].map(h => (
                            <span key={h} className="text-[10px] font-black uppercase tracking-widest text-foreground/40">{h}</span>
                        ))}
                    </div>

                    {/* Rows */}
                    <div className="divide-y-2 divide-foreground/10">
                        {urgentNeeds.map(row => (
                            <div key={row.id} className="px-7 py-5 hover:bg-accent/30 transition-colors">
                                <div className="grid grid-cols-[2fr_1.5fr_2fr_1.5fr_1.5fr] items-center gap-4">

                                    {/* Region */}
                                    <div className="flex items-start gap-2.5">
                                        <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                                        <div>
                                            <p className="font-black text-sm">{row.region}</p>
                                            <p className="text-xs text-foreground/50 font-medium">{row.resource}</p>
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div className="flex items-center gap-2">
                                        <span className={cn("h-2 w-2 rounded-full shrink-0", row.statusDot)} />
                                        <span className={cn("text-xs font-black", row.statusColor)}>{row.status}</span>
                                    </div>

                                    {/* AI Intelligence */}
                                    <div className="space-y-1">
                                        <p className="text-xs font-bold text-foreground/70">{row.confidence}</p>
                                        <span className={cn("inline-block text-[10px] font-black px-2 py-0.5 rounded-full", row.tagColor)}>
                                            {row.tag}
                                        </span>
                                    </div>

                                    {/* Signals */}
                                    <p className={cn("text-xs font-black", row.signalColor)}>{row.signal}</p>

                                    {/* Actions */}
                                    <div className="flex gap-2 flex-wrap">
                                        <button className="px-4 py-1.5 bg-foreground text-background rounded-lg text-xs font-black border-2 border-foreground hover:bg-foreground/80 shadow-pop-sm transition-all">
                                            Dispatch
                                        </button>
                                        <button className="px-3 py-1.5 bg-card text-foreground rounded-lg text-xs font-bold border-2 border-foreground hover:bg-accent shadow-pop-sm transition-all">
                                            Auto-Assign
                                        </button>
                                    </div>
                                </div>

                                {/* Volunteers sub-row */}
                                {row.volunteer && (
                                    <div className="mt-3 ml-6 flex items-center gap-2">
                                        <div className="flex -space-x-1.5">
                                            {["A", "B"].map((l, i) => (
                                                <div key={i} className="h-6 w-6 rounded-full bg-primary border-2 border-card flex items-center justify-center text-primary-foreground text-[9px] font-black">{l}</div>
                                            ))}
                                        </div>
                                        <p className="text-xs text-foreground/50 font-medium">{row.volunteer}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MainDashboard;
