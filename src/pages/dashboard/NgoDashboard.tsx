import React, { useState } from "react";
import { 
  AlertTriangle, CheckCircle2, Clock, MapPin, Search, Filter,
  Users, Activity, Zap, BarChart2, Plus, Megaphone,
  UserPlus, FileWarning, Calendar, ChevronRight, Crosshair, 
  TrendingUp, TrendingDown, Target, ShieldAlert, Bell
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

// ── Mock Data ─────────────────────────────────────────────────────────
const issues = [
  { id: "ISS-091", title: "Large Pothole on Main St", category: "Infrastructure", icon: <AlertTriangle size={20} />, location: "MG Road, Zone 3", time: "10 mins ago", priority: "Critical", status: "Pending", desc: "A massive pothole causing traffic buildup and minor accidents since morning. Emergency repairs required.", lat: 12.9716, lng: 77.5946, img: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800" },
  { id: "ISS-090", title: "Garbage Dump Overflow", category: "Sanitation", icon: <FileWarning size={20} />, location: "Park Avenue", time: "1 hour ago", priority: "High", status: "Verified", desc: "Garbage bins are overflowing near the community park, causing terrible smell and hygiene issues.", lat: 12.9720, lng: 77.5950, img: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=800" },
  { id: "ISS-089", title: "Broken Streetlight", category: "Safety", icon: <Zap size={20} />, location: "Lake View Rd", time: "2 hours ago", priority: "Low", status: "In Progress", desc: "Streetlight 45 is flickering and completely off sometimes, making the road unsafe at night.", lat: 12.9730, lng: 77.5960, img: "https://images.unsplash.com/photo-1579201948842-1264eb783510?auto=format&fit=crop&q=80&w=800" },
  { id: "ISS-088", title: "Stray Dog Pack Menace", category: "Animal Control", icon: <AlertTriangle size={20} />, location: "Market Square", time: "3 hours ago", priority: "High", status: "Pending", desc: "A pack of aggressive stray dogs chasing two-wheelers in the market area.", lat: 12.9740, lng: 77.5970, img: "" },
  { id: "ISS-087", title: "Water Pipe Leakage", category: "Water Supply", icon: <Activity size={20} />, location: "Station Road", time: "5 hours ago", priority: "Critical", status: "Verified", desc: "Major clean drinking water pipe burst, thousand of liters wasting on the road.", lat: 12.9750, lng: 77.5980, img: "https://images.unsplash.com/photo-1542037104859-99bbcc2cd99a?auto=format&fit=crop&q=80&w=800" },
];

const volunteers = [
  { name: "Rahul S.", distance: "0.2 km", availability: "Available", statusColor: "bg-green-500", rating: 4.9 },
  { name: "Priya M.", distance: "1.5 km", availability: "In Transit", statusColor: "bg-yellow-500", rating: 4.7 },
  { name: "Amit K.", distance: "2.1 km", availability: "Busy", statusColor: "bg-red-500", rating: 4.5 }
];

const chartData = [
  { name: 'Mon', reported: 45, resolved: 30 },
  { name: 'Tue', reported: 52, resolved: 48 },
  { name: 'Wed', reported: 38, resolved: 45 },
  { name: 'Thu', reported: 65, resolved: 50 },
  { name: 'Fri', reported: 48, resolved: 60 },
  { name: 'Sat', reported: 30, resolved: 40 },
  { name: 'Sun', reported: 25, resolved: 35 },
];

const recentActivity = [
  { text: "New critical issue reported in MG Road", time: "10m ago", icon: <ShieldAlert className="text-red-500" size={14} />, bg: "bg-red-50 text-red-700" },
  { text: "Priya M. assigned to garbage clearance", time: "45m ago", icon: <UserPlus className="text-blue-500" size={14} />, bg: "bg-blue-50 text-blue-700" },
  { text: "Water pipe leakage verification completed", time: "1h ago", icon: <CheckCircle2 className="text-green-500" size={14} />, bg: "bg-green-50 text-green-700" },
  { text: "AI clustered 5 similar pothole reports", time: "2h ago", icon: <Zap className="text-primary" size={14} />, bg: "bg-primary/10 text-primary" }
];

// ── Helpers ───────────────────────────────────────────────────────────
const getPriorityStyles = (p: string) => {
  switch(p) {
    case "Critical": return "bg-red-50 text-red-700 border-red-300";
    case "High": return "bg-orange-50 text-orange-700 border-orange-300";
    case "Medium": return "bg-yellow-50 text-yellow-700 border-yellow-300";
    default: return "bg-blue-50 text-blue-700 border-blue-300";
  }
};

const getStatusStyles = (s: string) => {
  switch(s) {
    case "Pending": return "text-orange-700 bg-orange-50 border-orange-300 border-2";
    case "Verified": return "text-blue-700 bg-blue-50 border-blue-300 border-2";
    case "In Progress": return "text-purple-700 bg-purple-50 border-purple-300 border-2";
    case "Resolved": return "text-green-700 bg-green-50 border-green-300 border-2";
    default: return "text-foreground bg-accent border-foreground/20 border-2";
  }
};

export default function NgoDashboard() {
  const [selectedIssue, setSelectedIssue] = useState(issues[0]);
  const [activeTab, setActiveTab] = useState("Details");
  const [isHoveringMap, setIsHoveringMap] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-20 relative overflow-hidden">
      
      {/* ── Background decoration ── */}
      <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-primary/5 to-background pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-10 relative z-10">
        
        {/* ── Header Area ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-card border-2 border-foreground rounded-3xl p-8 shadow-pop relative overflow-hidden">
          
          <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent border border-foreground/10 text-foreground text-xs font-bold uppercase tracking-widest rounded-full mb-4">
                <Activity size={14} className="text-primary" /> Operations Center
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Admin Dashboard
              </h1>
              <p className="text-foreground/70 font-medium mt-3 max-w-xl text-lg">
                Manage community pulses, deploy resources cleanly, and resolve issues in real-time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 relative z-10 mt-6 md:mt-0 shrink-0">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-card border-2 border-foreground text-foreground rounded-xl shadow-pop-sm hover:-translate-y-[1px] hover:shadow-none transition-all font-bold text-sm">
                <Calendar size={16} /> Filters
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-background border-2 border-foreground rounded-xl shadow-pop-sm hover:-translate-y-[1px] hover:shadow-none transition-all font-black text-sm">
                <Target size={16} /> Export
              </button>
            </div>
          </div>
        </div>

        {/* ── 1. Top Summary Cards (Clean & Neat) ── */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { label: "New Alerts", val: "24", icon: <Bell className="text-blue-500" size={24} />, border: "border-blue-200", bg: "bg-blue-50" },
            { label: "Verifications", val: "12", icon: <ShieldAlert className="text-yellow-600" size={24} />, border: "border-yellow-200", bg: "bg-yellow-50" },
            { label: "Active Ops", val: "45", icon: <CheckCircle2 className="text-purple-500" size={24} />, border: "border-purple-200", bg: "bg-purple-50" },
            { label: "Resolved", val: "18", icon: <TrendingUp className="text-green-500" size={24} />, border: "border-green-200", bg: "bg-green-50" },
            { label: "Critical Priority", val: "3", icon: <AlertTriangle className="text-red-500" size={24} />, border: "border-red-500", bg: "bg-red-50", highlight: true },
          ].map((stat, i) => (
            <div key={i} className={cn(
              "group relative bg-card border-2 border-foreground p-6 rounded-2xl shadow-pop-sm flex flex-col justify-between transition-all hover:-translate-y-[1px] hover:shadow-none",
              stat.highlight ? "border-red-500 ring-2 ring-red-500/20" : ""
            )}>
              <div className="flex items-start justify-between mb-4">
                <div className={cn("p-2.5 rounded-xl border-2 shadow-sm", stat.border, stat.bg)}>
                  {stat.icon}
                </div>
              </div>
              <div className="mt-auto">
                <p className="text-4xl font-black tracking-tighter mb-1">{stat.val}</p>
                <p className="text-sm font-bold text-foreground/60">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── 2. Priority Alerts Banner (Refined) ── */}
        <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-4 shadow-pop-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center border-2 border-red-500 shrink-0">
              <Zap size={20} className="text-red-600" />
            </div>
            <div>
              <h3 className="text-base font-bold text-red-800">Cluster Detected: Pipeline Burst</h3>
              <p className="text-sm font-medium text-red-700/80">Multiple reports linked in MG Road causing severe traffic blocks.</p>
            </div>
          </div>
          <button className="px-5 py-2 bg-red-500 text-white rounded-xl font-bold shadow-sm hover:bg-red-600 transition-colors whitespace-nowrap border-2 border-red-700 text-sm">
            View Cluster
          </button>
        </div>

        {/* ── Main Grid Layout ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* ── 3. Left Section: Incoming Issues Map/Table (7 cols) ── */}
          <div className="xl:col-span-7 space-y-6">
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop overflow-hidden flex flex-col h-[850px]">
              
              {/* Header & Controls */}
              <div className="p-6 border-b-2 border-foreground bg-accent/30 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <h2 className="text-xl font-black">Field Reports</h2>
                  <span className="bg-foreground text-background px-3 py-1 rounded-full text-xs font-bold shadow-sm">124 Live</span>
                </div>
                
                <div className="flex w-full sm:w-auto gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 transition-colors" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search ID..." 
                      className="w-full pl-10 pr-4 py-2 bg-background border-2 border-foreground rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-all"
                    />
                  </div>
                  <button className="px-4 py-2 border-2 border-foreground rounded-xl flex items-center justify-center gap-2 font-bold text-sm bg-card hover:bg-accent shadow-sm transition-all">
                    <Filter size={16} />
                  </button>
                </div>
              </div>

              {/* Refined Table List */}
              <div className="flex-1 overflow-y-auto w-full custom-scrollbar bg-background">
                <table className="w-full text-left whitespace-nowrap border-collapse">
                  <thead className="bg-accent/30 sticky top-0 z-20 backdrop-blur-md">
                    <tr className="border-b-2 border-foreground font-bold text-foreground/60 uppercase text-[10px]">
                      <th className="p-4 px-6 pt-5 pb-3">Identity</th>
                      <th className="p-4 pt-5 pb-3">Location</th>
                      <th className="p-4 pt-5 pb-3 text-center">Status</th>
                      <th className="p-4 pt-5 pb-3 hidden md:table-cell text-right">Age</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-foreground/10">
                    {issues.map(iss => {
                      const isSelected = selectedIssue.id === iss.id;
                      return (
                      <tr 
                        key={iss.id} 
                        onClick={() => setSelectedIssue(iss)}
                        className={cn(
                          "cursor-pointer transition-all border-l-4",
                          isSelected 
                            ? "bg-accent/50 border-l-primary" 
                            : "hover:bg-accent/20 border-l-transparent"
                        )}
                      >
                        <td className="p-4 px-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl border border-foreground/20 bg-background flex items-center justify-center shrink-0">
                              <div className="text-foreground/70">{iss.icon}</div>
                            </div>
                            <div className="overflow-hidden">
                              <p className="font-bold text-sm text-foreground truncate w-[160px] md:w-[200px]">{iss.title}</p>
                              <p className="text-[11px] font-medium text-foreground/50">{iss.id} • {iss.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-foreground/80">
                            <MapPin size={12} className="text-primary"/>
                            {iss.location}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col items-center gap-1.5">
                             <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border", getPriorityStyles(iss.priority))}>
                               {iss.priority}
                             </span>
                             <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border", getStatusStyles(iss.status))}>
                               {iss.status}
                             </span>
                          </div>
                        </td>
                        <td className="p-4 hidden md:table-cell text-right">
                          <div className="inline-flex items-center gap-1 font-medium text-foreground/50 text-[11px]">
                             {iss.time}
                          </div>
                        </td>
                      </tr>
                    )})}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Action Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Dispatch Area Alert", icon: <Megaphone size={18} /> },
                { label: "Create Action Task", icon: <Crosshair size={18} /> },
                { label: "Assign Resources", icon: <UserPlus size={18} /> },
              ].map((btn, i) => (
                <button key={i} className="bg-card border-2 border-foreground p-4 rounded-xl shadow-pop-sm hover:-translate-y-[1px] hover:shadow-none transition-all flex items-center justify-center gap-3 text-center group">
                  <div className="p-2 rounded-lg bg-accent text-foreground group-hover:bg-foreground group-hover:text-background transition-colors border border-foreground/10">
                    {btn.icon}
                  </div>
                  <span className="text-xs font-bold">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── 4. Right Panel: Dynamic Intelligence (5 cols) ── */}
          <div className="xl:col-span-5 space-y-6">
            
            {/* Nav Tabs for Right Panel */}
            <div className="flex bg-accent/30 p-1.5 rounded-xl border border-foreground/10">
              {[
                 { name: "Details", icon: <Target size={14} /> }, 
                 { name: "Activity & Intel", icon: <BarChart2 size={14} /> }
              ].map(tab => (
                 <button 
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-bold text-xs transition-all",
                    activeTab === tab.name 
                       ? "bg-card text-foreground shadow-sm border border-foreground/10" 
                       : "bg-transparent text-foreground/60 hover:text-foreground"
                  )}
                 >
                   {tab.icon} {tab.name}
                 </button>
              ))}
            </div>

            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 min-h-[750px]">
              
              {activeTab === "Details" ? (
                // ── Issue Details Engine ──
                <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                  
                  {/* Image Block */}
                  <div className="w-full h-48 bg-accent/50 border border-foreground/10 rounded-xl overflow-hidden relative group">
                    {selectedIssue.img ? (
                      <img src={selectedIssue.img} alt="Issue" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center flex-col text-foreground/30 font-bold text-sm">
                         <AlertTriangle size={36} className="mb-2 opacity-50" />
                         <span>No Photo Attached</span>
                      </div>
                    )}
                    
                    <div className="absolute top-3 left-3 flex gap-2">
                       <span className={cn("px-3 py-1 rounded-md text-[10px] font-bold border bg-background/80 backdrop-blur-sm", getPriorityStyles(selectedIssue.priority).replace('bg-', 'text-'))}>
                         {selectedIssue.priority} Priority
                       </span>
                    </div>
                  </div>

                  {/* Header Text */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <span className="px-2 py-0.5 bg-accent rounded text-[10px] font-bold text-foreground/60 uppercase">{selectedIssue.category}</span>
                       <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border", getStatusStyles(selectedIssue.status))}>{selectedIssue.status}</span>
                    </div>
                    <h2 className="text-2xl font-black leading-tight">{selectedIssue.title}</h2>
                    <div className="flex items-center gap-4 mt-3 text-xs font-medium text-foreground/60">
                      <span className="flex items-center gap-1.5"><Clock size={14} /> {selectedIssue.time}</span>
                      <span className="flex items-center gap-1.5"><MapPin size={14} /> Lat: {selectedIssue.lat.toFixed(3)}, Lng: {selectedIssue.lng.toFixed(3)}</span>
                    </div>
                  </div>

                  {/* Description Box */}
                  <div className="bg-accent/20 border-l-4 border-foreground/20 p-4 rounded-r-xl">
                     <p className="text-sm text-foreground/80 leading-relaxed">
                       {selectedIssue.desc}
                     </p>
                  </div>

                  {/* Duplicate Detection AI Bonus */}
                  <div className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-xl relative overflow-hidden group">
                    <div className="flex items-center gap-3 text-primary">
                      <div className="bg-primary/10 p-1.5 rounded-lg"><Zap size={16} /></div>
                      <div>
                        <p className="font-bold text-xs">AI Match</p>
                        <p className="text-[11px] opacity-80">5 similar robust reports clustered nearby</p>
                      </div>
                    </div>
                    <button className="px-3 py-1.5 bg-background text-primary font-bold text-xs rounded-lg border border-primary/20 shadow-sm hover:bg-primary/5 transition-colors">Review Merge</button>
                  </div>

                  {/* Action Buttons */}
                  <div>
                    <h4 className="text-xs font-bold uppercase text-foreground/50 mb-3">Status Control</h4>
                    <div className="grid grid-cols-2 gap-2">
                       <button className="py-2.5 border border-foreground/20 bg-background text-foreground font-bold rounded-xl hover:bg-accent transition-colors shadow-sm text-xs">Acknowledge</button>
                       <button className="py-2.5 border border-purple-200 bg-purple-50 text-purple-700 font-bold rounded-xl hover:bg-purple-100 transition-colors shadow-sm text-xs">Initiate Fix</button>
                       <button className="py-2.5 border-2 border-green-500 bg-green-50 text-green-700 font-bold rounded-xl flex items-center justify-center gap-2 col-span-2 shadow-sm hover:bg-green-100 transition-colors text-xs">
                         <CheckCircle2 size={16} /> Resolve Issue
                       </button>
                    </div>
                  </div>

                  {/* Nearby Commandos (Volunteers) */}
                  <div className="pt-2 border-t border-foreground/10">
                     <h4 className="text-xs font-bold uppercase text-foreground/50 mb-4 flex justify-between items-center">
                       <span>Available Resources</span>
                     </h4>
                     <div className="space-y-2">
                        {volunteers.map((vol, i) => (
                          <div key={i} className="flex justify-between items-center bg-background border border-foreground/10 p-2.5 rounded-xl hover:border-foreground/30 transition-colors shadow-sm">
                            <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold">{vol.name[0]}</div>
                               <div>
                                 <p className="font-bold text-sm leading-none">{vol.name}</p>
                                 <div className="flex items-center gap-2 mt-1 -mb-1">
                                    <span className="text-[10px] font-medium text-foreground/50">{vol.distance}</span>
                                    <div className="flex items-center gap-1"><div className={cn("w-1.5 h-1.5 rounded-full", vol.statusColor)} /> <span className="text-[10px] text-foreground/50 font-medium">{vol.availability}</span></div>
                                 </div>
                               </div>
                            </div>
                            <button className="px-3 py-1.5 bg-foreground text-background text-[11px] font-bold rounded-lg hover:bg-foreground/90 transition-colors shadow-sm">
                              Assign
                            </button>
                          </div>
                        ))}
                     </div>
                  </div>

                </div>
              ) : (
                // ── Intelligence & Activity Engine ──
                <div className="space-y-6 animate-in slide-in-from-left-4 fade-in duration-300">
                  
                  {/* Super AI Insight Card */}
                  <div className="bg-primary/5 p-5 rounded-xl border border-primary/20 relative overflow-hidden group">
                     <h3 className="font-bold text-sm text-primary flex items-center gap-2 mb-2">
                       <Zap size={16} /> Data Insight
                     </h3>
                     <p className="text-sm font-medium text-foreground/80 leading-relaxed mb-4">
                       Garbage overflow reports increased by <span className="font-bold text-foreground">40%</span> in Central Zone over the last 3 days. High correlation with public market schedules.
                     </p>
                     <button className="text-xs bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold shadow-sm hover:opacity-90 transition-opacity">Schedule Cleanup Directive</button>
                  </div>

                  {/* Mega Chart */}
                  <div>
                     <h4 className="text-sm font-bold mb-4 flex items-center gap-2"><TrendingUp size={16}/> Resolution Trends</h4>
                     <div className="h-56 w-full bg-card border border-foreground/10 rounded-xl p-2 pt-4 shadow-sm relative">
                         <ResponsiveContainer width="100%" height="100%">
                           <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                             <defs>
                               <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                                 <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                               </linearGradient>
                               <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#22c55e" stopOpacity={0.2}/>
                                 <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                               </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(0 0% 50% / 0.1)" />
                             <XAxis dataKey="name" fontSize={11} fontWeight={600} axisLine={false} tickLine={false} tickMargin={10} stroke="hsl(0 0% 50%)" />
                             <YAxis fontSize={11} fontWeight={600} axisLine={false} tickLine={false} stroke="hsl(0 0% 50%)" />
                             <Tooltip 
                               contentStyle={{ borderRadius: '8px', border: '1px solid hsl(0 0% 50% / 0.2)', fontWeight: '600', fontSize: '12px' }} 
                             />
                             <Area type="monotone" dataKey="reported" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorReported)" />
                             <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} fillOpacity={1} fill="url(#colorResolved)" />
                           </AreaChart>
                         </ResponsiveContainer>
                     </div>
                  </div>

                  {/* Map & Activity Split */}
                  <div className="flex flex-col gap-6 pt-2">
                    {/* Activity Stream */}
                    <div>
                      <h4 className="text-sm font-bold mb-3 flex justify-between items-center text-foreground/80">
                        <span>Latest Actions</span>
                      </h4>
                      <div className="space-y-2">
                        {recentActivity.map((act, i) => (
                          <div key={i} className="flex gap-3 p-3 border border-foreground/10 rounded-xl bg-accent/20 items-center">
                            <div className={cn("p-1.5 rounded-lg shrink-0", act.bg)}>
                               {act.icon}
                            </div>
                            <div className="flex-1">
                               <p className="text-xs font-medium text-foreground">{act.text}</p>
                            </div>
                            <span className="text-[10px] font-bold text-foreground/40 shrink-0">{act.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button className="w-full py-3 border border-foreground/10 bg-accent/20 rounded-xl text-xs font-bold text-foreground/60 hover:bg-accent/40 transition-colors">
                      View Full Audit Log
                    </button>
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
