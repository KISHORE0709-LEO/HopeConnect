import React, { useState } from "react";
import { 
  AlertTriangle, CheckCircle2, Clock, MapPin, Search, Filter,
  Users, Activity, Zap, ChevronRight, BarChart2, Plus, Megaphone,
  UserPlus, FileWarning, Calendar, UserCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

// ── Mock Data ─────────────────────────────────────────────────────────
const issues = [
  { id: "ISS-091", title: "Large Pothole on Main St", category: "Infrastructure", icon: <AlertTriangle size={16} />, location: "MG Road, Zone 3", time: "10 mins ago", priority: "High", status: "Pending", desc: "A massive pothole causing traffic buildup and minor accidents since morning.", lat: 12.9716, lng: 77.5946, img: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=400" },
  { id: "ISS-090", title: "Garbage Dump Overflow", category: "Sanitation", icon: <FileWarning size={16} />, location: "Park Avenue", time: "1 hour ago", priority: "Medium", status: "Verified", desc: "Garbage bins are overflowing near the community park, causing terrible smell and hygiene issues.", lat: 12.9720, lng: 77.5950, img: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=400" },
  { id: "ISS-089", title: "Broken Streetlight", category: "Safety", icon: <Zap size={16} />, location: "Lake View Rd", time: "2 hours ago", priority: "Low", status: "In Progress", desc: "Streetlight 45 is flickering and completely off sometimes, making the road unsafe at night.", lat: 12.9730, lng: 77.5960, img: "" },
  { id: "ISS-088", title: "Stray Dog Pack Menace", category: "Animal Control", icon: <AlertTriangle size={16} />, location: "Market Square", time: "3 hours ago", priority: "High", status: "Pending", desc: "A pack of aggressive stray dogs chasing two-wheelers in the market area.", lat: 12.9740, lng: 77.5970, img: "" },
  { id: "ISS-087", title: "Water Pipe Leakage", category: "Water Supply", icon: <Activity size={16} />, location: "Station Road", time: "5 hours ago", priority: "Critical", status: "Verified", desc: "Major clean drinking water pipe burst, thousand of liters wasting on the road.", lat: 12.9750, lng: 77.5980, img: "https://images.unsplash.com/photo-1542037104859-99bbcc2cd99a?auto=format&fit=crop&q=80&w=400" },
];

const volunteers = [
  { name: "Rahul S.", distance: "0.2 km", availability: "Available", statusColor: "bg-green-500" },
  { name: "Priya M.", distance: "1.5 km", availability: "In Transit", statusColor: "bg-yellow-500" },
  { name: "Amit K.", distance: "2.1 km", availability: "Busy", statusColor: "bg-red-500" }
];

const chartData = [
  { name: 'Mon', reported: 12, resolved: 8 },
  { name: 'Tue', reported: 19, resolved: 15 },
  { name: 'Wed', reported: 15, resolved: 14 },
  { name: 'Thu', reported: 22, resolved: 18 },
  { name: 'Fri', reported: 18, resolved: 20 },
  { name: 'Sat', reported: 30, resolved: 22 },
  { name: 'Sun', reported: 25, resolved: 28 },
];

const recentActivity = [
  "New issue reported in MG Road (10m ago)",
  "Priya M. assigned to garbage clearance (45m ago)",
  "Issue #ISS-082 resolved by Team Alpha (1h ago)",
  "Critical water leak marked verified (2h ago)"
];

// ── Helpers ───────────────────────────────────────────────────────────
const getPriorityStyles = (p: string) => {
  switch(p) {
    case "Critical": return "bg-red-100 text-red-700 border-red-300";
    case "High": return "bg-orange-100 text-orange-700 border-orange-300";
    case "Medium": return "bg-yellow-100 text-yellow-700 border-yellow-300";
    default: return "bg-blue-100 text-blue-700 border-blue-300";
  }
};

const getStatusStyles = (s: string) => {
  switch(s) {
    case "Pending": return "text-orange-600 bg-orange-100";
    case "Verified": return "text-blue-600 bg-blue-100";
    case "In Progress": return "text-yellow-600 bg-yellow-100";
    case "Resolved": return "text-green-600 bg-green-100";
    default: return "text-gray-600 bg-gray-100";
  }
};

export default function NgoDashboard() {
  const [selectedIssue, setSelectedIssue] = useState(issues[0]);
  const [activeTab, setActiveTab] = useState("Details");

  return (
    <div className="min-h-screen bg-background pb-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* ── Top Header ── */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black tracking-tight">NGO Admin Center</h1>
            <p className="text-foreground/60 font-medium mt-1">Manage community reports, assign resources, and track field operations.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-card border-2 border-foreground rounded-xl shadow-pop-sm hover:translate-y-[1px] hover:shadow-none transition-all font-bold text-sm">
              <Calendar size={16} /> Filter by Date
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-foreground text-background border-2 border-foreground rounded-xl shadow-pop hover:translate-y-[2px] transition-all font-black text-sm">
              Export Report
            </button>
          </div>
        </div>

        {/* ── 1. Top Summary Cards ── */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "New Reports", val: "24", icon: <AlertTriangle className="text-blue-500" />, borderColor: "border-blue-500" },
            { label: "Pending Verification", val: "12", icon: <Clock className="text-yellow-500" />, borderColor: "border-yellow-500" },
            { label: "In Progress", val: "45", icon: <Activity className="text-purple-500" />, borderColor: "border-purple-500" },
            { label: "Resolved Today", val: "18", icon: <CheckCircle2 className="text-green-500" />, borderColor: "border-green-500" },
            { label: "Critical Issues", val: "3", icon: <Zap className="text-red-500" />, borderColor: "border-red-500", highlight: true },
          ].map((stat, i) => (
            <div key={i} className={cn("bg-card border-2 border-foreground p-5 rounded-2xl shadow-pop-sm flex flex-col justify-between", stat.highlight ? "bg-red-50" : "")}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase text-foreground/50 tracking-wider w-20">{stat.label}</span>
                <div className={cn("p-2 rounded-lg border-2 bg-background shadow-pop-sm", stat.borderColor)}>
                  {stat.icon}
                </div>
              </div>
              <p className="text-4xl font-black mt-2">{stat.val}</p>
            </div>
          ))}
        </div>

        {/* ── 2. Priority Alerts Section ── */}
        <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-5 shadow-pop-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center border-2 border-red-500 shrink-0">
              <Zap size={24} className="text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-black text-red-700">3 Critical Issues Need Immediate Attention</h3>
              <p className="text-sm font-bold text-red-600/80">High-priority cluster detected in MG Road area (Water Pipeline Burst & Traffic Block)</p>
            </div>
          </div>
          <button className="px-5 py-2.5 bg-red-600 text-white rounded-xl font-black shadow-pop-sm hover:translate-y-[2px] transition-all whitespace-nowrap border-2 border-red-800">
            View Critical Issues
          </button>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ── 3. Left Section: Incoming Issues (7 cols) ── */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop overflow-hidden flex flex-col h-[800px]">
              
              {/* Header & Controls */}
              <div className="p-5 border-b-2 border-foreground bg-background/50 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black">Incoming Reports</h2>
                  <span className="bg-foreground text-background px-3 py-1 rounded-full text-xs font-bold">124 Total</span>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search by ID, location, or keyword..." 
                      className="w-full pl-10 pr-4 py-2 border-2 border-foreground rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary shadow-pop-sm"
                    />
                  </div>
                  <button className="px-4 py-2 border-2 border-foreground rounded-xl flex items-center gap-2 font-bold text-sm bg-card hover:bg-accent shadow-pop-sm transition-colors">
                    <Filter size={16} /> Filter
                  </button>
                </div>
              </div>

              {/* Table List */}
              <div className="flex-1 overflow-y-auto w-full">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-accent/30 sticky top-0 z-10">
                    <tr className="border-b-2 border-foreground font-black text-foreground/60 uppercase tracking-wide text-[10px]">
                      <th className="p-4">Issue</th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Priority</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 hidden sm:table-cell">Reported</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-foreground/10">
                    {issues.map(iss => (
                      <tr 
                        key={iss.id} 
                        onClick={() => setSelectedIssue(iss)}
                        className={cn(
                          "cursor-pointer transition-colors border-l-4",
                          selectedIssue.id === iss.id 
                            ? "bg-accent/50 border-l-primary" 
                            : "hover:bg-accent/20 border-l-transparent"
                        )}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-background border-2 border-foreground rounded-lg shadow-sm w-9 h-9 flex items-center justify-center shrink-0">
                              {iss.icon}
                            </div>
                            <div className="overflow-hidden">
                              <p className="font-black text-foreground truncate w-[140px]">{iss.title}</p>
                              <p className="text-xs font-bold text-foreground/50">{iss.id} • {iss.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <p className="font-bold flex items-center gap-1"><MapPin size={12} className="text-primary"/> {iss.location}</p>
                        </td>
                        <td className="p-4">
                          <span className={cn("px-2 py-0.5 rounded border text-[10px] font-black uppercase", getPriorityStyles(iss.priority))}>
                            {iss.priority}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={cn("px-2 py-1 rounded-md text-[10px] font-black uppercase", getStatusStyles(iss.status))}>
                            {iss.status}
                          </span>
                        </td>
                        <td className="p-4 hidden sm:table-cell font-medium text-foreground/50 text-xs">
                          {iss.time}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quick Action Panel */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Create Task", icon: <Plus size={20} /> },
                { label: "Announce Event", icon: <Megaphone size={20} /> },
                { label: "Add Volunteer", icon: <UserPlus size={20} /> },
              ].map((btn, i) => (
                <button key={i} className="bg-card border-2 border-foreground p-4 rounded-xl shadow-pop flex flex-col items-center justify-center gap-2 hover:-translate-y-1 transition-all group">
                  <div className="p-2 rounded-full bg-accent group-hover:bg-primary group-hover:text-white transition-colors border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] group-hover:shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    {btn.icon}
                  </div>
                  <span className="text-xs font-black uppercase">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* ── Right Panel: Details, Actions, Analytics (5 cols) ── */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Nav Tabs for Right Panel */}
            <div className="flex gap-2">
              {["Details", "Insights & Activity"].map(tab => (
                 <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "flex-1 py-3 px-4 rounded-t-xl font-black text-sm border-2 border-b-0 border-foreground transition-colors",
                    activeTab === tab ? "bg-card text-foreground" : "bg-accent/40 text-foreground/50 hover:bg-accent/70"
                  )}
                 >
                   {tab}
                 </button>
              ))}
            </div>

            <div className="bg-card border-2 border-foreground rounded-2xl rounded-tl-none shadow-pop p-6 min-h-[700px] -mt-[26px] relative z-10">
              
              {activeTab === "Details" ? (
                // ── 4 & 5. Issue Details & Action ──
                <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                  
                  {/* Issue Header */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                       <span className="text-xs font-black uppercase text-primary border-2 border-primary bg-primary/10 px-2 py-0.5 rounded-md">
                         {selectedIssue.category}
                       </span>
                       <span className={cn("text-xs font-black uppercase px-2 py-1 rounded-md", getStatusStyles(selectedIssue.status))}>
                         {selectedIssue.status}
                       </span>
                    </div>
                    <h2 className="text-2xl font-black leading-tight tracking-tight mt-1">{selectedIssue.title}</h2>
                    <p className="text-sm font-medium text-foreground/60 mt-2 flex items-center gap-2">
                      <Clock size={14} /> Reported {selectedIssue.time} 
                      <span className="mx-1">•</span>
                      <span className="text-red-500 font-bold bg-red-100 px-2 py-0.5 rounded text-xs flex items-center gap-1">SLA: Pending for 12 hours</span>
                    </p>
                  </div>

                  {/* Duplicate Detection AI Bonus */}
                  <div className="flex items-center justify-between p-3 bg-yellow-50 border-2 border-yellow-400 rounded-xl">
                    <div className="flex items-center gap-2 text-yellow-800 font-bold text-sm">
                      <Zap size={16} /> <span>AI Detected constraint: 5 similar reports nearby</span>
                    </div>
                    <button className="text-xs border-b border-yellow-800 font-black text-yellow-800 hover:text-yellow-600">Merge</button>
                  </div>

                  {/* Map Preview & Description */}
                  {selectedIssue.img ? (
                    <div className="w-full h-40 bg-accent rounded-xl border-2 border-foreground overflow-hidden">
                      <img src={selectedIssue.img} alt="Issue" className="w-full h-full object-cover" />
                    </div>
                  ) : null}
                  
                  <div>
                     <h4 className="text-xs font-black uppercase text-foreground/50 mb-1">Description</h4>
                     <p className="text-sm font-medium leading-relaxed bg-accent/30 p-3 rounded-lg border border-foreground/10">
                       {selectedIssue.desc}
                     </p>
                  </div>

                  {/* Actions Area */}
                  <div>
                    <h4 className="text-xs font-black uppercase text-foreground/50 mb-3">Update Status</h4>
                    <div className="grid grid-cols-2 gap-2">
                       <button className="py-2 border-2 border-blue-500 bg-blue-50 text-blue-700 font-bold rounded-xl hover:bg-blue-100 transition-colors shadow-pop-sm text-sm">Verify Issue</button>
                       <button className="py-2 border-2 border-yellow-500 bg-yellow-50 text-yellow-700 font-bold rounded-xl hover:bg-yellow-100 transition-colors shadow-pop-sm text-sm">Mark In Progress</button>
                       <button className="py-2 border-2 border-green-500 bg-green-50 text-green-700 font-bold rounded-xl col-span-2 hover:bg-green-100 transition-colors shadow-pop-sm text-sm flex items-center justify-center gap-2">
                         <CheckCircle2 size={16} /> Resolve Issue
                       </button>
                    </div>
                  </div>

                  {/* Volunteer Assignment */}
                  <div className="pt-4 border-t-2 border-foreground/10">
                     <h4 className="text-xs font-black uppercase text-foreground/50 mb-3 flex items-center justify-between">
                       <span>Nearby Resources</span>
                       <span className="text-primary cursor-pointer hover:underline">View All</span>
                     </h4>
                     <div className="space-y-2 relative">
                        <div className="absolute left-[13px] top-6 bottom-4 w-0.5 bg-foreground/10" />
                        {volunteers.map((vol, i) => (
                          <div key={i} className="flex justify-between items-center bg-background border border-foreground/20 p-2.5 rounded-xl hover:border-foreground transition-all ml-1 relative z-10">
                            <div className="flex items-center gap-3">
                               <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center border border-foreground text-[10px] font-black">{vol.name[0]}</div>
                               <div>
                                 <p className="font-bold text-sm leading-none">{vol.name}</p>
                                 <div className="flex items-center gap-1.5 mt-1">
                                    <div className={cn("w-1.5 h-1.5 rounded-full", vol.statusColor)} />
                                    <span className="text-[10px] font-medium text-foreground/60">{vol.distance} • {vol.availability}</span>
                                 </div>
                               </div>
                            </div>
                            <button className="p-1.5 px-3 bg-foreground text-background text-xs font-black rounded-lg hover:bg-foreground/80 transition-colors shadow-pop-sm">
                              Assign
                            </button>
                          </div>
                        ))}
                     </div>
                  </div>

                </div>
              ) : (
                // ── 6 & 7. Analytics & Insights ──
                <div className="space-y-6 animate-in slide-in-from-left-4 fade-in duration-300">
                  
                  {/* AI Insights Card */}
                  <div className="bg-primary/10 border-2 border-primary rounded-xl p-4">
                     <div className="flex items-center justify-between mb-2">
                       <h3 className="font-black text-primary flex items-center gap-2"><Zap size={16} /> AI Insight Generator</h3>
                     </div>
                     <p className="text-sm font-bold opacity-80 leading-snug">
                       "Garbage overflow reports increased by 40% in Central Zone over the last 3 days. High correlation with local market events."
                     </p>
                     <div className="mt-3 flex justify-end">
                       <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded-lg text-xs font-black shadow-pop-sm border-2 border-background/20 hover:brightness-110">Take Action</button>
                     </div>
                  </div>

                  {/* Chart */}
                  <div>
                     <h4 className="text-sm font-black mb-4 flex items-center gap-2"><BarChart2 size={16}/> Resolution Trend (This Week)</h4>
                     <div className="h-44 w-full bg-background border-2 border-foreground/20 rounded-xl p-2 pt-4">
                         <ResponsiveContainer width="100%" height="100%">
                           <LineChart data={chartData}>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(0 0% 50% / 0.2)" />
                             <XAxis dataKey="name" fontSize={10} fontWeight={700} axisLine={false} tickLine={false} />
                             <Tooltip 
                               contentStyle={{ borderRadius: '8px', border: '2px solid black', fontWeight: 'bold' }} 
                             />
                             <Line type="monotone" dataKey="reported" stroke="#ef4444" strokeWidth={3} dot={{ r: 3 }} />
                             <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={3} dot={{ r: 3 }} />
                           </LineChart>
                         </ResponsiveContainer>
                     </div>
                     <div className="flex justify-center gap-4 mt-2 text-[10px] font-black uppercase text-foreground/60">
                       <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"/> Reported</span>
                       <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"/> Resolved</span>
                     </div>
                  </div>

                  {/* Map Preview */}
                  <div>
                    <h4 className="text-sm font-black mb-3">Active Hotspots</h4>
                    <div className="w-full h-32 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-accent border-2 border-foreground rounded-xl relative overflow-hidden flex items-center justify-center">
                       <div className="text-center bg-background/90 p-3 rounded-lg border-2 border-foreground shadow-pop-sm backdrop-blur-sm">
                         <p className="text-xs font-black mb-2">3 Critical Clusters</p>
                         <button className="text-[10px] bg-foreground text-background px-3 py-1.5 rounded-lg font-black uppercase hover:bg-foreground/80 transition-colors">Open Full Map</button>
                       </div>
                       {/* Mock dots */}
                       <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full animate-ping" />
                       <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-red-500 rounded-full border border-black" />
                       
                       <div className="absolute bottom-1/3 right-1/3 w-2.5 h-2.5 bg-yellow-500 rounded-full border border-black" />
                       <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-green-500 rounded-full border border-black" />
                    </div>
                  </div>

                  {/* Activity Feed */}
                  <div>
                    <h4 className="text-sm font-black mb-3">Live Activity</h4>
                    <div className="space-y-0.5">
                      {recentActivity.map((act, i) => (
                        <div key={i} className="flex gap-3 p-2 bg-accent/20 rounded-md text-xs font-medium">
                          <Activity size={14} className="text-primary mt-0.5 shrink-0" />
                          <span>{act}</span>
                        </div>
                      ))}
                    </div>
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
