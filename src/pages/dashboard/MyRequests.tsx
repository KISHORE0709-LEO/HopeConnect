import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ChevronLeft, Settings, Filter, Download, Zap,
    AlertCircle, CheckCircle2, Clock, Wrench, ChevronRight,
    MapPin, Camera, Search, Trash2, Edit3, MessageCircle, Check,
    Image as ImageIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

// Dummy data setup
const summaryCards = [
    { label: "Active Requests", count: 12, icon: AlertCircle, bg: "bg-blue-100", border: "border-blue-400", text: "text-blue-900" },
    { label: "Verified", count: 5, icon: CheckCircle2, bg: "bg-purple-100", border: "border-purple-400", text: "text-purple-900" },
    { label: "In Progress", count: 3, icon: Wrench, bg: "bg-yellow-100", border: "border-yellow-400", text: "text-yellow-900" },
    { label: "Resolved", count: 4, icon: CheckCircle2, bg: "bg-green-100", border: "border-green-400", text: "text-green-900" },
];

const mockRequests = [
    { id: "CS-9281", category: "Road", icon: "🛣️", date: "Oct 24, 2026", status: "In Progress", title: "Pothole Repair", location: "Elm Street, downtown edge", timelineState: 3 },
    { id: "CS-9244", category: "Garbage", icon: "🗑️", date: "Oct 22, 2026", status: "Verified", title: "Overflowing Dumpster", location: "Sector 4 Park", timelineState: 2 },
    { id: "CS-9102", category: "Water", icon: "💧", date: "Oct 15, 2026", status: "Resolved", title: "Leaking Fire Hydrant", location: "Grand & 4th Avenue", timelineState: 5 },
    { id: "CS-9400", category: "Safety", icon: "🛡️", date: "Oct 26, 2026", status: "Pending", title: "Broken Streetlight", location: "Maple Drive", timelineState: 1 },
];

const timelineSteps = [
    { step: 1, label: "Report Received" },
    { step: 2, label: "Site Verified" },
    { step: 3, label: "Work Order Issued" },
    { step: 4, label: "Work In Progress" },
    { step: 5, label: "Resolved" }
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

    const getStatusStyle = (status: string) => {
        switch (status) {
            case "Resolved": return "bg-green-200 text-green-900 border-green-500";
            case "In Progress": return "bg-yellow-200 text-yellow-900 border-yellow-500";
            case "Verified": return "bg-purple-200 text-purple-900 border-purple-500";
            default: return "bg-gray-200 text-gray-900 border-gray-400";
        }
    };

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h1 className="text-3xl md:text-5xl font-black text-foreground tracking-tight">
                            My Requests
                        </h1>
                        <div className="flex items-center gap-3">
                            <button className="h-10 px-4 bg-background border-2 border-foreground rounded-xl text-sm font-bold shadow-pop-sm flex items-center gap-2 hover:-translate-y-0.5 transition-transform">
                                <Filter size={16} /> Filter
                            </button>
                            <button className="h-10 px-4 bg-primary text-primary-foreground border-2 border-foreground rounded-xl text-sm font-bold shadow-pop-sm flex items-center gap-2 hover:-translate-y-0.5 transition-transform">
                                <Download size={16} /> Export
                            </button>
                        </div>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {summaryCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div key={i} className={cn("rounded-2xl border-2 shadow-pop p-4 hover:-translate-y-1 transition-transform", card.bg, card.border)}>
                                <div className="flex items-center justify-between mb-2">
                                    <Icon size={20} className={card.text} />
                                    <span className={cn("text-2xl font-black", card.text)}>{card.count}</span>
                                </div>
                                <h3 className={cn("text-sm font-black uppercase tracking-wider", card.text)}>{card.label}</h3>
                            </div>
                        )
                    })}
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">

                    {/* LEFT COLUMN: Request List (60-65%) */}
                    <div className="lg:col-span-7 xl:col-span-8 bg-card border-2 border-foreground rounded-3xl shadow-pop overflow-hidden">
                        <div className="p-5 border-b-2 border-foreground/10 bg-accent/20 flex items-center justify-between">
                            <h2 className="font-black text-lg">All Submissions</h2>
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
                                <input 
                                    type="text" 
                                    placeholder="Search ID or Issue" 
                                    className="pl-9 pr-4 py-2 border-2 border-foreground rounded-xl text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary shadow-sm" 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-background border-b-2 border-foreground/20 text-xs uppercase tracking-widest text-foreground/50">
                                        <th className="p-4 font-black">Issue ID</th>
                                        <th className="p-4 font-black w-1/3">Category</th>
                                        <th className="p-4 font-black hidden sm:table-cell">Date</th>
                                        <th className="p-4 font-black">Status</th>
                                        <th className="p-4 font-black text-right"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredRequests.length > 0 ? filteredRequests.map((req) => (
                                        <tr
                                            key={req.id}
                                            onClick={() => setSelectedId(req.id)}
                                            className={cn(
                                                "border-b-2 border-foreground/10 transition-colors cursor-pointer group",
                                                selectedId === req.id ? "bg-primary/10 border-primary" : "hover:bg-accent/20"
                                            )}
                                        >
                                            <td className="p-4">
                                                <span className="font-black text-sm">{req.id}</span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xl">{req.icon}</span>
                                                    <div>
                                                        <p className="font-bold text-sm leading-tight">{req.title}</p>
                                                        <p className="text-[10px] font-black text-foreground/50 uppercase tracking-widest mt-0.5">{req.category}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4 hidden sm:table-cell">
                                                <span className="text-xs font-bold text-foreground/70">{req.date}</span>
                                            </td>
                                            <td className="p-4">
                                                <span className={cn("text-[10px] uppercase font-black px-2.5 py-1 rounded-full border-2", getStatusStyle(req.status))}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <button className="p-1.5 rounded-lg border-2 border-transparent group-hover:border-foreground/20 group-hover:bg-background transition-all">
                                                    <ChevronRight size={16} className={selectedId === req.id ? "text-primary translate-x-1" : "text-foreground/40 group-hover:text-foreground"} />
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan={5} className="p-8 text-center text-sm font-bold text-foreground/50">
                                                No requests found matching your search.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Request Details Panel (35-40%) */}
                    <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6">

                        {/* Selected Issue Info */}
                        <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">{selectedRequest.id}</span>
                                    <h2 className="text-xl font-black mt-2 leading-tight">{selectedRequest.title}</h2>
                                    <p className="text-sm font-bold text-foreground/60 flex items-center gap-1.5 mt-1">
                                        <MapPin size={14} /> {selectedRequest.location}
                                    </p>
                                </div>
                                <span className="text-3xl">{selectedRequest.icon}</span>
                            </div>

                            <hr className="border-foreground/10 my-6 border-b-2" />

                            {/* Timeline */}
                            <div className="mb-8">
                                <h3 className="font-black text-sm uppercase tracking-widest mb-5">Progress Timeline</h3>
                                <div className="space-y-4 relative">
                                    {/* Line connecting the dots */}
                                    <div className="absolute top-2 bottom-2 left-[13px] w-[3px] bg-foreground/10 -z-10 rounded-full"></div>

                                    {timelineSteps.map((t, idx) => {
                                        const isCompleted = selectedRequest.timelineState >= t.step;
                                        const isCurrent = selectedRequest.timelineState === t.step;

                                        return (
                                            <div key={t.step} className="flex gap-4 relative">
                                                <div className={cn(
                                                    "w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors z-10",
                                                    isCompleted ? "bg-primary border-foreground text-primary-foreground" : "bg-card border-foreground/20 text-foreground/20",
                                                    isCurrent && "shadow-pop-sm scale-110"
                                                )}>
                                                    {isCompleted ? <Check size={14} strokeWidth={4} /> : null}
                                                </div>
                                                <div className="flex flex-col pb-1">
                                                    <span className={cn(
                                                        "text-sm font-black transition-colors leading-tight",
                                                        isCompleted ? "text-foreground" : "text-foreground/40"
                                                    )}>
                                                        {t.label}
                                                    </span>
                                                    {isCurrent && (
                                                        <span className="text-[10px] font-bold uppercase tracking-widest text-primary mt-1">Current Status</span>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Attached Photos */}
                            <div className="mb-6">
                                <h3 className="font-black text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                                    <Camera size={14} /> Attached Photos
                                </h3>
                                <div className="flex gap-3">
                                    <div className="w-20 h-20 rounded-xl border-2 border-foreground overflow-hidden hover:scale-105 transition-transform cursor-pointer relative shadow-sm">
                                        <img src="https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=150" alt="Issue photo" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="w-20 h-20 rounded-xl border-2 border-dashed border-foreground/30 bg-accent/30 flex justify-center items-center">
                                        <ImageIcon size={20} className="text-foreground/30" />
                                    </div>
                                </div>
                            </div>

                            {/* AI Insight */}
                            <div className="bg-yellow-50 border-2 border-foreground rounded-xl p-4 shadow-pop-sm relative overflow-hidden mb-6">
                                <div className="absolute -right-4 -top-4 opacity-10">
                                    <Zap size={60} className="text-yellow-600 rotate-12" />
                                </div>
                                <div className="relative z-10 flex gap-3 items-start">
                                    <div className="bg-yellow-400 p-1.5 rounded-lg border-2 border-foreground mt-0.5">
                                        <Zap size={14} className="text-yellow-900" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-yellow-900 uppercase tracking-widest mb-1">AI Insight</p>
                                        <p className="text-sm font-bold text-yellow-900/80 leading-snug">
                                            Based on current workload, this issue is expected to be resolved within <span className="text-yellow-900 font-black">48 hours</span>.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="space-y-3 pt-2">
                                {/* Only show edit/cancel if timeline state is exactly 1 (just reported/pending) */}
                                {selectedRequest.timelineState === 1 && (
                                    <>
                                        <button className="w-full py-3 bg-background border-2 border-foreground rounded-xl text-sm font-black shadow-[2px_2px_0_0_hsl(0,0%,8%)] hover:-translate-y-0.5 transition-transform flex items-center justify-center gap-2">
                                            <Edit3 size={16} /> Edit Details
                                        </button>
                                        {/* Cancel is optional, making it subdued */}
                                        <button className="w-full py-3 bg-red-50 text-red-700 border-2 border-red-200 rounded-xl text-sm font-black hover:border-red-500 hover:text-red-900 transition-colors flex items-center justify-center gap-2">
                                            <Trash2 size={16} /> Cancel Request
                                        </button>
                                    </>
                                )}

                                {/* If delayed or later stage */}
                                {selectedRequest.timelineState > 1 && selectedRequest.timelineState < 5 && (
                                    <button className="w-full py-3 bg-blue-50 text-blue-900 border-2 border-blue-200 rounded-xl text-sm font-black hover:border-blue-500 shadow-sm transition-colors flex items-center justify-center gap-2">
                                        <MessageCircle size={16} /> Raise Concern
                                    </button>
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
