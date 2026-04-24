import React, { useState } from "react";
import { 
  Users, Target, Clock, TrendingUp, Search, Filter, 
  MapPin, Star, MessageSquare, ExternalLink, Zap, 
  ShieldAlert, Send, LayoutDashboard, Download, 
  Settings2, ChevronDown, CheckCircle2, AlertCircle,
  BarChart3, PieChart as PieChartIcon, Map as MapIcon,
  Search as SearchIcon, X, SlidersHorizontal, Info,
  Mail, Phone, Award, ShieldCheck, Plus
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from "recharts";
import { toast } from "sonner";
import { 
  Dialog, DialogContent, DialogDescription, 
  DialogHeader, DialogTitle, DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ── Mock Data ─────────────────────────────────────────────────────────

const analyticsData = [
  { region: "North", count: 45 },
  { region: "South", count: 32 },
  { region: "East", count: 28 },
  { region: "West", count: 39 },
  { region: "Central", count: 52 },
];

const availabilityData = [
  { name: "Available", value: 124, color: "#22c55e" },
  { name: "Busy", value: 45, color: "#f59e0b" },
  { name: "On Mission", value: 27, color: "#3b82f6" },
];

const volunteers = [
  {
    id: "V-1201",
    name: "Rahul Sharma",
    avatar: "/avatars/rahul.png",
    location: "MG Road (0.5 km)",
    skills: ["Medical", "Languages"],
    tasksCompleted: 48,
    rating: 4.9,
    experience: "Expert",
    status: "Available",
    isTopPerformer: true
  },
  {
    id: "V-1205",
    name: "Priya Singh",
    avatar: "/avatars/priya.png",
    location: "Indira Nagar (1.2 km)",
    skills: ["Logistics", "Driver"],
    tasksCompleted: 32,
    rating: 4.8,
    experience: "Intermediate",
    status: "On Mission",
    isTopPerformer: false
  },
  {
    id: "V-1210",
    name: "Amit Patel",
    avatar: "/avatars/amit.png",
    location: "Koramangala (2.1 km)",
    skills: ["Technical", "Organization"],
    tasksCompleted: 15,
    rating: 4.5,
    experience: "Beginner",
    status: "Busy",
    isTopPerformer: false
  },
  {
    id: "V-1215",
    name: "Sneha Reddy",
    avatar: "/avatars/sneha.png",
    location: "Lake View (0.8 km)",
    skills: ["First Aid", "Cooking"],
    tasksCompleted: 64,
    rating: 5.0,
    experience: "Expert",
    status: "Available",
    isTopPerformer: true
  },
  {
    id: "V-1220",
    name: "Vikram Malhotra",
    avatar: "/avatars/vikram.png",
    location: "Electronic City (3.5 km)",
    skills: ["Management", "Tech"],
    tasksCompleted: 12,
    rating: 4.2,
    experience: "Intermediate",
    status: "Available",
    isTopPerformer: false
  },
  {
    id: "V-1225",
    name: "Anjali Gupta",
    avatar: "/avatars/anjali.png",
    location: "Whitefield (4.2 km)",
    skills: ["Medical", "Logistics"],
    tasksCompleted: 23,
    rating: 4.7,
    experience: "Expert",
    status: "On Mission",
    isTopPerformer: false
  }
];

const issuesForQuickDeploy = [
  { id: "ISS-1023", title: "Flood Relief Distribution", location: "Zone 4", priority: "Critical" },
  { id: "ISS-1024", title: "Medical Camp Setup", location: "Zone 1", priority: "High" },
  { id: "ISS-1025", title: "Infrastructure Repair", location: "Zone 3", priority: "Medium" }
];

// ── Helpers ───────────────────────────────────────────────────────────

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Available": return "bg-green-500 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "On Mission": return "bg-blue-400 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Busy": return "bg-orange-500 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "bg-accent border-2 border-foreground text-foreground";
  }
};

const VolunteerPool = () => {
  const [isQuickDeployOpen, setIsQuickDeployOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState(issuesForQuickDeploy[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");

  const handleBroadcast = () => {
    if (!broadcastMessage.trim()) return;
    toast.success("Broadcast Alert Sent!", {
      description: "Emergency teams have been notified via SMS and App Push."
    });
    setBroadcastMessage("");
  };

  const handleExport = () => {
    toast.info("Exporting Volunteer Pool...", {
      description: "Generating CSV report with the latest metrics."
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* 1. HEADER SECTION (Neo-Brutalist Primary Blue) */}
        <div className="bg-primary border-4 border-foreground rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] relative overflow-hidden mb-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="px-8 py-10 relative z-10 flex flex-col xl:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-2xl flex items-center justify-center -rotate-3 shrink-0">
                <Users size={32} />
              </div>
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">Volunteer Command Center</h1>
                <p className="text-white/90 font-bold bg-black px-3 py-1 rounded inline-block border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-sm">
                  <Target className="inline-block mr-2 text-yellow-400" size={16} />
                  Manage and deploy volunteers based on skills, availability, and location.
                </p>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={handleExport}
                className="bg-white text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] px-6 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              >
                <Download size={20} /> Export Pool
              </button>
              
              <button 
                onClick={() => setIsQuickDeployOpen(true)}
                className="bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] px-6 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              >
                <Zap size={20} /> Quick Deploy
              </button>

              <button 
                onClick={() => toast.warning("Accessing Emergency Control Panel...")}
                className="bg-red-600 text-white border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] px-6 py-3 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              >
                <ShieldAlert size={20} /> Broadcast Alert
              </button>
            </div>
          </div>
        </div>

        {/* 2. SUMMARY METRICS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Active Volunteers", val: "1,280", icon: <Users />, sub: "65 new today", color: "bg-primary", text: "text-white" },
            { label: "Skill Match %", val: "94%", icon: <Target />, sub: "+2% from yesterday", color: "bg-yellow-400", text: "text-black" },
            { label: "Avg Deployment", val: "12min", icon: <Clock />, sub: "-5min optimization", color: "bg-green-500", text: "text-white" },
            { label: "Engagement Score", val: "8.9", icon: <Award />, sub: "Top 5% NGOs", color: "bg-white", text: "text-black" }
          ].map((stat, i) => (
            <div key={i} className={cn(
              "border-4 border-foreground p-6 rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-all hover:scale-[1.02] min-h-[160px]",
              stat.color,
              stat.text
            )}>
              <div className="flex justify-between items-start">
                 <div className="bg-foreground/10 p-2.5 rounded-xl border-2 border-foreground/20">
                   {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
                 </div>
                 <div className="flex items-center gap-1 text-[10px] font-black uppercase opacity-60">
                    <TrendingUp size={12} /> {stat.sub}
                 </div>
              </div>
              <div className="mt-4">
                 <p className="text-4xl font-black tracking-tighter leading-none mb-1">{stat.val}</p>
                 <p className="text-xs font-black uppercase tracking-widest opacity-80">{stat.label}</p>
              </div>
              <div className="w-full bg-foreground/10 h-2 rounded-full mt-4 border border-foreground/20 overflow-hidden">
                 <div className="bg-foreground h-full opacity-30" style={{ width: '70%' }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. FILTERS BAR */}
        <div className="bg-white border-4 border-foreground rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] p-4 mb-8 flex flex-col lg:flex-row items-center gap-4 relative z-20">
          <div className="relative flex-1 w-full">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={20} />
            <input 
              type="text" 
              placeholder="Search by name, skill, or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-accent border-2 border-foreground rounded-xl font-black text-sm focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            {["Available Now", "Logistics", "Rating 4+", "MG Road"].map(filter => (
              <div key={filter} className="bg-white border-2 border-foreground px-4 py-3 rounded-xl text-[10px] font-black uppercase flex items-center gap-2 cursor-pointer hover:bg-primary hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                {filter} <X size={14} />
              </div>
            ))}
            <button className="bg-yellow-400 text-black border-2 border-foreground p-3 rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95">
              <SlidersHorizontal size={20} />
            </button>
            <button className="text-xs font-black uppercase underline decoration-2 underline-offset-4 hover:text-primary transition-colors">Clear All</button>
          </div>
        </div>

        {/* 4. MAIN ACTION GRID (80/20) */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-10 items-start">
          
          {/* VOLUNTEER GRID (80%) */}
          <div className="xl:col-span-4 grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
            {volunteers.map((vol) => (
              <div key={vol.id} className="bg-white border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] group hover:-translate-y-2 transition-all">
                <div className="flex justify-between items-start mb-6">
                  <div className="relative">
                    <Avatar className="w-16 h-16 border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                      <AvatarImage src={vol.avatar} />
                      <AvatarFallback className="bg-primary text-white font-black text-xl">{vol.name[0]}</AvatarFallback>
                    </Avatar>
                    {vol.isTopPerformer && (
                      <div className="absolute -top-3 -right-3 bg-yellow-400 border-2 border-foreground p-1 rounded-lg rotate-12 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        <Award size={16} className="text-black" />
                      </div>
                    )}
                  </div>
                  <div className={cn("px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest", getStatusStyles(vol.status))}>
                    {vol.status}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight text-black leading-none mb-1">{vol.name}</h3>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50 flex items-center gap-1">
                      <MapPin size={12} className="text-primary" /> {vol.location}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {vol.skills.map(skill => (
                      <span key={skill} className="bg-accent border-2 border-foreground px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-widest shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-3 bg-accent/30 p-3 rounded-xl border-2 border-foreground border-dashed">
                    <div className="text-center">
                      <p className="text-lg font-black leading-none text-black">{vol.tasksCompleted}</p>
                      <p className="text-[8px] font-black uppercase opacity-60">Tasks</p>
                    </div>
                    <div className="text-center border-x-2 border-foreground/10">
                      <p className="text-lg font-black leading-none text-black flex items-center justify-center gap-1"><Star size={14} className="fill-yellow-400 text-yellow-400" /> {vol.rating}</p>
                      <p className="text-[8px] font-black uppercase opacity-60">Rating</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-black leading-none text-black">{vol.experience[0]}</p>
                      <p className="text-[8px] font-black uppercase opacity-60">Rank</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4 border-t-2 border-foreground/5">
                    <button className="bg-white border-2 border-foreground py-2.5 rounded-xl text-[10px] font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all text-black">
                      <MessageSquare size={14} /> Message
                    </button>
                    <button 
                      onClick={() => toast.info(`Accessing profile for ${vol.name}`)}
                      className="bg-primary text-white border-2 border-foreground py-2.5 rounded-xl text-[10px] font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 hover:translate-y-0.5 hover:shadow-none transition-all"
                    >
                      <Info size={14} /> Bio
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="col-span-full bg-white border-4 border-foreground border-dashed p-10 rounded-2xl flex flex-col items-center justify-center text-center group cursor-pointer hover:bg-accent/20 transition-all">
              <div className="w-16 h-16 bg-accent border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Plus size={32} className="text-black" />
              </div>
              <h4 className="text-2xl font-black uppercase tracking-tight text-black">Invite Volunteers</h4>
              <p className="text-sm font-bold opacity-60 max-w-xs mx-auto mt-2 italic">Add volunteers to your command pool via email or SMS invitation codes.</p>
            </div>
          </div>

          {/* RIGHT PANEL (20%) */}
          <div className="space-y-10">
            
            {/* AI COORDINATION INSIGHT */}
            <div className="bg-primary border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] text-white relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 opacity-10 group-hover:scale-110 transition-transform">
                <Zap size={100} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest text-yellow-400 mb-4 flex items-center gap-2">
                <ShieldCheck size={18} /> AI Ops Feedback
              </h3>
              <p className="text-sm font-black italic leading-relaxed mb-6">
                "Critical shortage of logistics volunteers in Indiranagar. Recommend deploying 3 volunteers within 5km for current flood distribution."
              </p>
              <button 
                onClick={() => toast.success("Strategy review initialized. Analyzing local resource density...")}
                className="w-full bg-yellow-400 text-black border-2 border-foreground py-3 rounded-xl font-black uppercase text-xs shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all"
              >
                Review Strategy
              </button>
            </div>

            {/* PRIORITY BROADCAST */}
            <div className="bg-white border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xs font-black uppercase tracking-widest text-foreground/50 mb-4 flex items-center gap-2">
                <Zap size={18} className="text-primary" /> Rapid Broadcast
              </h3>
              <div className="space-y-4">
                <textarea 
                  placeholder="Enter emergency message..."
                  className="w-full bg-accent border-2 border-foreground rounded-xl p-3 text-xs font-bold focus:outline-none min-h-[100px] text-black"
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2 bg-accent rounded-lg border-2 border-foreground/10">
                    <input type="checkbox" id="sms" className="w-4 h-4 border-2 border-foreground accent-primary" defaultChecked />
                    <label htmlFor="sms" className="text-[10px] font-black uppercase text-black cursor-pointer">SMS</label>
                  </div>
                  <div className="flex items-center gap-2 p-2 bg-accent rounded-lg border-2 border-foreground/10">
                    <input type="checkbox" id="push" className="w-4 h-4 border-2 border-foreground accent-primary" defaultChecked />
                    <label htmlFor="push" className="text-[10px] font-black uppercase text-black cursor-pointer">Push</label>
                  </div>
                </div>
                <button 
                  onClick={handleBroadcast}
                  className="w-full bg-primary text-white border-4 border-foreground py-4 rounded-xl font-black uppercase text-sm shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2"
                >
                  <Send size={18} /> Send Alert
                </button>
              </div>
            </div>

            {/* REGIONAL MAP BOX */}
            <div className="bg-white border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <h3 className="text-xs font-black uppercase tracking-widest text-foreground/50 mb-4 flex items-center gap-2">
                <MapIcon size={18} className="text-primary" /> Coverage Insight
              </h3>
              <div className="h-48 bg-accent rounded-xl border-2 border-foreground shadow-inner relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/77.5946,12.9716,11,0/400x300?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTAwM2Yyd3BsdG5nY2p2Z3IifQ.m_6_7_8_9')] bg-cover bg-center group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center">
                  <div className="bg-white p-3 rounded-2xl border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] text-black font-black uppercase text-[10px] tracking-widest rotate-2">
                    Open Full Map
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full border border-foreground shadow-[1px_1px_0px_rgba(0,0,0,1)]"></div>
                  <span className="text-[9px] font-black uppercase opacity-60 text-black">High Density</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-600 rounded-full border border-foreground shadow-[1px_1px_0px_rgba(0,0,0,1)]"></div>
                  <span className="text-[9px] font-black uppercase opacity-60 text-black">Coverage Gap</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 5. BOTTOM SECTION: ANALYTICS */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          <div className="bg-white border-4 border-foreground rounded-2xl p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)]">
            <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-8 flex items-center gap-3">
              <BarChart3 size={28} className="text-primary" /> Regional Distribution
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="region" tick={{ fontWeight: 'bold' }} stroke="#000" />
                  <YAxis stroke="#000" tick={{ fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '4px solid #000', 
                      borderRadius: '12px',
                      fontWeight: 'bold',
                      boxShadow: '4px 4px 0px rgba(0,0,0,1)'
                    }} 
                  />
                  <Bar 
                    dataKey="count" 
                    fill="#3b82f6" 
                    stroke="#000" 
                    strokeWidth={2}
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white border-4 border-foreground rounded-2xl p-8 shadow-[12px_12px_0px_rgba(0,0,0,1)]">
            <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-8 flex items-center gap-3">
              <PieChartIcon size={28} className="text-primary" /> Availability Metrics
            </h3>
            <div className="h-[300px] flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={availabilityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="#000"
                    strokeWidth={4}
                  >
                    {availabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '4px solid #000', 
                      borderRadius: '12px',
                      fontWeight: 'bold',
                      boxShadow: '4px 4px 0px rgba(0,0,0,1)'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-4 ml-6 shrink-0">
                {availabilityData.map((d, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded border-2 border-foreground shadow-[1px_1px_0px_rgba(0,0,0,1)]" style={{ backgroundColor: d.color }}></div>
                    <div className="flex-1">
                      <p className="text-[10px] font-black uppercase text-black leading-none">{d.name}</p>
                      <p className="text-lg font-black text-black">{d.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* 6. QUICK DEPLOY MODAL */}
      <Dialog open={isQuickDeployOpen} onOpenChange={setIsQuickDeployOpen}>
        <DialogContent className="max-w-2xl bg-white border-4 border-foreground rounded-3xl shadow-[12px_12px_0px_rgba(0,0,0,1)] p-0 overflow-hidden">
          <DialogHeader className="p-8 bg-yellow-400 border-b-4 border-foreground">
            <DialogTitle className="text-3xl font-black uppercase tracking-tight text-black">Quick Team Deployment</DialogTitle>
            <DialogDescription className="text-black font-bold text-lg opacity-80">
              Auto-match the best volunteers for priority issues.
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-8">
            <div className="mb-8">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground/50 mb-3">Select Active Issue</h4>
              <div className="grid grid-cols-1 gap-3">
                {issuesForQuickDeploy.map(iss => (
                  <div 
                    key={iss.id} 
                    onClick={() => setSelectedIssue(iss)}
                    className={cn(
                      "flex items-center justify-between p-4 border-2 border-foreground rounded-2xl cursor-pointer transition-all",
                      selectedIssue.id === iss.id ? "bg-primary text-white shadow-[4px_4px_0px_rgba(0,0,0,1)]" : "bg-accent/50 hover:bg-accent shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-10 h-10 rounded-xl border-2 border-foreground flex items-center justify-center font-black",
                        selectedIssue.id === iss.id ? "bg-white text-primary" : "bg-primary text-white"
                      )}>
                        {iss.id.slice(-2)}
                      </div>
                      <div>
                        <p className="font-black uppercase text-sm leading-tight">{iss.title}</p>
                        <p className="text-[10px] font-black uppercase opacity-60 flex items-center gap-1"><MapPin size={10} /> {iss.location}</p>
                      </div>
                    </div>
                    <Badge className={cn(
                      "bg-white border-2 border-foreground text-[8px] font-black uppercase shadow-[1px_1px_0px_rgba(0,0,0,1)]",
                      iss.priority === "Critical" ? "text-red-600" : "text-black"
                    )}>
                      {iss.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 border-4 border-foreground border-dashed p-6 rounded-2xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-black uppercase tracking-wider text-primary">AI Match Result</h4>
                <Badge className="bg-green-500 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">98% Match</Badge>
              </div>
              <p className="text-sm font-bold text-black mb-4 italic">"Recommended team: Rahul S. (Medic), Sneha R. (Medic), and Vikram M. (Logistics) for this 0.8km mission."</p>
              <div className="flex -space-x-3">
                {volunteers.slice(0, 3).map((v, i) => (
                  <Avatar key={i} className="border-2 border-foreground w-12 h-12 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    <AvatarFallback className="bg-yellow-400 text-black font-black">{v.name[0]}</AvatarFallback>
                  </Avatar>
                ))}
                <div className="w-12 h-12 rounded-full bg-white border-2 border-foreground flex items-center justify-center text-[10px] font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] relative z-10 text-black">+2</div>
              </div>
            </div>
          </div>

          <DialogFooter className="p-8 bg-accent border-t-4 border-foreground gap-4 flex sm:justify-between items-center">
             <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 bg-white border-2 border-foreground px-3 py-1.5 rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] font-black text-[10px] text-black">
                   <Clock size={14} className="text-primary"/> ETA: 8min
                </div>
             </div>
             <div className="flex gap-4">
                <Button 
                  variant="outline" 
                  onClick={() => setIsQuickDeployOpen(false)}
                  className="border-2 border-foreground font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-primary text-white border-2 border-foreground font-black uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all px-8 active:scale-95"
                  onClick={() => {
                    setIsQuickDeployOpen(false);
                    toast.success(`Team successfully deployed to ${selectedIssue.location}!`);
                  }}
                >
                  Confirm Deployment
                </Button>
             </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VolunteerPool;
