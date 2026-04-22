import React from "react";
import { 
    MapPin, AlertCircle, CheckCircle2, ChevronRight, 
    MessageSquare, Users, Target, Clock, Plus, Zap
} from "lucide-react";
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar 
} from "recharts";
import { cn } from "@/lib/utils";

const activityData = [
    { name: 'Mon', reported: 4, resolved: 2 },
    { name: 'Tue', reported: 6, resolved: 4 },
    { name: 'Wed', reported: 5, resolved: 5 },
    { name: 'Thu', reported: 8, resolved: 6 },
    { name: 'Fri', reported: 12, resolved: 8 },
    { name: 'Sat', reported: 15, resolved: 12 },
    { name: 'Sun', reported: 9, resolved: 14 },
];

const categoryData = [
    { name: 'Sanitation', value: 45 },
    { name: 'Roads', value: 30 },
    { name: 'Safety', value: 15 },
    { name: 'Water', value: 10 },
];

const MemberDashboard = () => {
    return (
        <div className="min-h-screen bg-background pb-16">
            <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                
                {/* HERO SECTION */}
                <div className="bg-primary text-primary-foreground rounded-2xl overflow-hidden flex flex-col md:flex-row relative shadow-pop border-2 border-foreground hover:-translate-y-1 transition-transform duration-300">
                    <div className="p-8 md:p-12 md:w-3/5 flex flex-col justify-center space-y-6 z-10">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-primary-foreground">
                            Welcome to your Community Hub
                        </h1>
                        <p className="text-primary-foreground/80 font-bold md:text-lg max-w-lg leading-relaxed">
                            Manage neighborhood reports, coordinate with local leaders, and track the impact of collective actions in real-time.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <button className="px-6 py-3 bg-secondary text-secondary-foreground font-black rounded-xl border-2 border-foreground hover:bg-secondary/80 transition-all flex items-center gap-2 shadow-pop-sm hover:-translate-y-0.5">
                                <AlertCircle size={18} /> Report an Issue
                            </button>
                            <button className="px-6 py-3 bg-secondary text-secondary-foreground font-black rounded-xl border-2 border-foreground hover:bg-secondary/80 transition-all shadow-pop-sm hover:-translate-y-0.5">
                                View Map
                            </button>
                        </div>
                    </div>
                    {/* Right Side Image */}
                    <div className="hidden md:block md:w-2/5 p-6 relative">
                        <div className="w-full h-full min-h-[280px] rounded-xl overflow-hidden relative border-2 border-foreground shadow-pop-sm">
                             <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80" alt="Community Building" className="w-full h-full object-cover opacity-90 absolute inset-0" />
                        </div>
                        {/* Decorative floating badge */}
                        <div className="absolute top-10 -left-6 bg-yellow-400 text-yellow-950 font-black px-4 py-2 rounded-lg border-2 border-foreground shadow-pop animate-float-slow flex items-center gap-2">
                           <MapPin size={16} /> 12 Active Initiatives
                        </div>
                    </div>
                </div>

                {/* 3-STEP PROCESS */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Step 1 */}
                    <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                        <div className="bg-primary/20 text-primary-foreground p-3 rounded-xl border-2 border-foreground shrink-0 shadow-pop-sm">
                            <Plus size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">1. Submit a Report</h3>
                            <p className="text-sm text-foreground/60 mt-1 font-medium leading-snug">Notice something? Pin it on the map with a photo.</p>
                        </div>
                    </div>
                    {/* Step 2 */}
                    <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                        <div className="bg-blue-200 text-blue-800 p-3 rounded-xl border-2 border-foreground shrink-0 shadow-pop-sm">
                            <Users size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">2. Community Vote</h3>
                            <p className="text-sm text-foreground/60 mt-1 font-medium leading-snug">Neighbors upvote urgent issues to prioritize them.</p>
                        </div>
                    </div>
                    {/* Step 3 */}
                    <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                        <div className="bg-green-200 text-green-800 p-3 rounded-xl border-2 border-foreground shrink-0 shadow-pop-sm">
                            <CheckCircle2 size={24} />
                        </div>
                        <div>
                            <h3 className="font-bold text-foreground">3. Action Taken</h3>
                            <p className="text-sm text-foreground/60 mt-1 font-medium leading-snug">Track the city's progress until the issue is resolved.</p>
                        </div>
                    </div>
                </div>

                {/* YOUR IMPACT & CHARTS (Side by Side) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left: Overall Impact Cards */}
                    <div className="lg:col-span-1 bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <h2 className="text-lg font-black text-foreground">Your Impact</h2>
                            <div className="px-3 py-1 bg-primary/20 border-2 border-foreground rounded-full text-foreground text-xs font-black flex items-center gap-1.5 shadow-pop-sm">
                                <Target size={14} className="text-primary-foreground" /> Lvl 4
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 flex-1">
                            <div className="bg-background border-2 border-foreground rounded-xl p-4 flex flex-col justify-center shadow-pop-sm">
                                <p className="text-[10px] font-black text-foreground/50 uppercase tracking-widest mb-1">Reports</p>
                                <p className="text-3xl font-black text-foreground">12</p>
                            </div>
                            <div className="bg-green-100 border-2 border-foreground rounded-xl p-4 flex flex-col justify-center shadow-pop-sm">
                                <p className="text-[10px] font-black text-green-800/60 uppercase tracking-widest mb-1">Resolved</p>
                                <p className="text-3xl font-black text-green-800">8</p>
                            </div>
                            <div className="bg-background border-2 border-foreground rounded-xl p-4 flex flex-col justify-center shadow-pop-sm">
                                <p className="text-[10px] font-black text-foreground/50 uppercase tracking-widest mb-1">Votes Given</p>
                                <p className="text-3xl font-black text-foreground">45</p>
                            </div>
                            <div className="bg-yellow-100 border-2 border-foreground rounded-xl p-4 flex flex-col justify-center shadow-pop-sm">
                                <p className="text-[10px] font-black text-yellow-800/60 uppercase tracking-widest mb-1">Impact Pts</p>
                                <p className="text-3xl font-black text-yellow-700">240</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Charts Section */}
                    <div className="lg:col-span-2 bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 flex flex-col hover:-translate-y-1 transition-transform duration-300">
                         <div className="flex items-center justify-between mb-6">
                            <h2 className="text-lg font-black">Community Issue Trends</h2>
                            <div className="flex items-center gap-5 text-xs font-bold text-foreground/60">
                                <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-md bg-red-400 border border-foreground inline-block" /> Reported</span>
                                <span className="flex items-center gap-1.5"><span className="h-3 w-3 rounded-md bg-green-400 border border-foreground inline-block" /> Resolved</span>
                            </div>
                        </div>
                        <div className="h-56 w-full mt-2">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f87171" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                                        </linearGradient>
                                        <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4ade80" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 8% / 0.1)" vertical={false} />
                                    <XAxis dataKey="name" tick={{ fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 12, fontWeight: 700 }} axisLine={false} tickLine={false} />
                                    <Tooltip 
                                        contentStyle={{ background: "hsl(48 100% 97%)", border: "2px solid hsl(0 0% 8%)", borderRadius: "12px", boxShadow: "4px 4px 0 hsl(0 0% 8%)", fontWeight: 700 }} 
                                        itemStyle={{ color: "hsl(0 0% 8%)", fontWeight: 900 }}
                                    />
                                    <Area type="monotone" dataKey="reported" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorReported)" />
                                    <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorResolved)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* BOTTOM COLUMNS */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left: Recent Local Activity (2/3 width) */}
                    <div className="lg:col-span-2 bg-card border-2 border-foreground rounded-2xl shadow-pop overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300">
                        <div className="flex items-center justify-between p-6 md:p-8 border-b-2 border-foreground bg-white/50">
                            <h2 className="text-lg font-black text-foreground">Recent Local Activity</h2>
                            <button className="text-sm font-black text-primary-foreground hover:underline flex items-center gap-1">
                                View All
                            </button>
                        </div>
                        
                        <div className="divide-y-2 divide-foreground/10 flex-1">
                            {[
                                {
                                    title: "Pothole Repair - Elm Street",
                                    desc: "City maintenance finished repairs after 24 community votes.",
                                    time: "2 hours ago \u2022 Sector 4G",
                                    status: "RESOLVED",
                                    statusBg: "bg-green-100 text-green-800 border-green-300",
                                    icon: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=150"
                                },
                                {
                                    title: "Waste Management Alert",
                                    desc: "Oak Park recycling bins are overflowing. 14 neighbors reported.",
                                    time: "5 hours ago \u2022 North Park",
                                    status: "CRITICAL",
                                    statusBg: "bg-red-100 text-red-800 border-red-300",
                                    icon: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=150"
                                },
                                {
                                    title: "Street Light Flickering",
                                    desc: "Submitted by Marcus J. Awaiting technician assignment.",
                                    time: "1 day ago \u2022 Downtown",
                                    status: "UNDER REVIEW",
                                    statusBg: "bg-yellow-100 text-yellow-800 border-yellow-300",
                                    icon: "https://images.unsplash.com/photo-1549463567-c1d428fa6b0c?auto=format&fit=crop&q=80&w=150"
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="p-6 md:p-8 flex items-start gap-5 hover:bg-black/5 transition-colors">
                                    <div className="w-14 h-14 rounded-xl border-2 border-foreground overflow-hidden shrink-0 shadow-pop-sm">
                                        <img src={item.icon} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-1">
                                            <h4 className="font-bold text-foreground">{item.title}</h4>
                                            <span className={cn("text-[10px] font-black w-max px-3 py-1 rounded-full border-2 border-foreground/20", item.statusBg)}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-foreground/80 font-medium mb-2">{item.desc}</p>
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-foreground/50">
                                            <Clock size={14} className="opacity-70" /> {item.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Cards (1/3 width, stacked) */}
                    <div className="space-y-8 flex flex-col h-full">
                        
                        {/* Nearby Issues Map Preview */}
                        <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                            <div className="p-5 border-b-2 border-foreground flex items-center justify-between bg-white/50">
                                <h3 className="font-bold flex items-center gap-2"><MapPin size={18} className="text-primary-foreground" /> Nearby Issues</h3>
                            </div>
                            <div className="h-40 relative bg-primary/20">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover opacity-70 mix-blend-multiply" alt="Map" />
                                
                                {/* Map Pins */}
                                <div className="absolute top-[30%] left-[40%] bg-red-500 text-white p-1.5 rounded-full border-2 border-foreground shadow-pop-sm hover:scale-110 transition-transform">
                                    <AlertCircle size={14} />
                                </div>
                                <div className="absolute top-[60%] left-[60%] bg-primary-foreground text-background p-1.5 rounded-full border-2 border-foreground shadow-pop-sm hover:scale-110 transition-transform">
                                    <MessageSquare size={14} />
                                </div>
                                <div className="absolute top-[50%] left-[80%] bg-green-500 text-white p-1.5 rounded-full border-2 border-foreground shadow-pop-sm hover:scale-110 transition-transform">
                                    <CheckCircle2 size={14} />
                                </div>
                            </div>
                            <div className="p-5 flex flex-col gap-4">
                                <div className="flex items-center justify-between text-xs font-bold text-foreground/60">
                                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-foreground"></span> CRITICAL: 3</span>
                                    <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-primary-foreground border border-foreground"></span> ACTIVE: 12</span>
                                </div>
                                <button className="w-full py-3 bg-white border-2 border-foreground rounded-xl text-sm font-black hover:bg-gray-100 transition-colors shadow-pop-sm">
                                    Open Interactive Map
                                </button>
                            </div>
                        </div>

                        {/* Coordination Insight */}
                        <div className="bg-yellow-50 border-2 border-foreground rounded-2xl shadow-pop p-6 hover:-translate-y-1 transition-transform duration-300">
                            <div className="flex gap-4">
                                <div className="shrink-0 mt-0.5">
                                    <Zap size={20} className="text-yellow-600" />
                                </div>
                                <div>
                                    <h4 className="font-black text-yellow-900 mb-1">Coordination Insight</h4>
                                    <p className="text-sm font-medium text-yellow-800/80 mb-3 leading-snug">There is a <span className="font-black text-yellow-900">40% increase</span> in waste reports near Central Park. We suggest scheduling a collective clean-up this Saturday.</p>
                                    <button className="text-xs font-black text-yellow-700 hover:underline flex items-center gap-1 w-max">
                                        Create Event <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* COMMUNITY ENGAGEMENT */}
                        <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-2xl shadow-pop p-6 hover:-translate-y-1 transition-transform duration-300">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-primary-foreground/60 mb-6">Community Engagement</h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <div className="flex items-end justify-between mb-2">
                                        <p className="text-sm font-bold text-primary-foreground/80">Active Members</p>
                                        <p className="text-xl font-black">1,248</p>
                                    </div>
                                    <div className="h-2.5 w-full bg-primary-foreground/10 rounded-full overflow-hidden border border-primary-foreground/10 relative">
                                        <div className="absolute left-0 top-0 h-full bg-secondary w-[65%] rounded-full border-r-2 border-foreground"></div>
                                    </div>
                                </div>
                                
                                <div>
                                    <div className="flex items-end justify-between mb-2">
                                        <p className="text-sm font-bold text-primary-foreground/80">Response Rate</p>
                                        <p className="text-xl font-black">92%</p>
                                    </div>
                                    <div className="h-2.5 w-full bg-primary-foreground/10 rounded-full overflow-hidden border border-primary-foreground/10 relative">
                                        <div className="absolute left-0 top-0 h-full bg-green-400 w-[92%] rounded-full border-r-2 border-foreground"></div>
                                    </div>
                                </div>

                                <div className="pt-5 border-t border-primary-foreground/20">
                                    <p className="text-xs font-medium italic text-primary-foreground/80 leading-relaxed">
                                        "Small acts, when multiplied by millions of people, can transform the world."
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default MemberDashboard;
