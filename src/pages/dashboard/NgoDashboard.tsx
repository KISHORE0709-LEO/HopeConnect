import React, { useState, useEffect } from "react";
import { 
  AlertTriangle, CheckCircle2, Clock, MapPin, Search, Filter,
  Activity, Zap, BarChart2, Megaphone,
  UserPlus, Calendar, Crosshair, 
  TrendingUp, Target, ShieldAlert, Bell, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, updateDoc, addDoc, doc, getDocs, where } from "firebase/firestore";
import { toast } from "sonner";

// ── Types ─────────────────────────────────────────────────────────────
interface Report {
  id: string;
  title: string;
  desc: string;
  category: string;
  location: string;
  urgency: string; 
  status: string;
  createdAt: any;
  lat: number;
  lng: number;
}

// ── Mock Data for non-dynamic sections ────────────────────────────────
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
  const urgency = p?.toLowerCase() || 'low';
  switch(urgency) {
    case "high": 
    case "critical": 
      return "bg-red-600 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "medium": 
      return "bg-yellow-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "low": 
    default: 
      return "bg-green-500 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
  }
};

const getStatusStyles = (s: string) => {
  const status = s?.toLowerCase() || 'pending';
  switch(status) {
    case "pending": return "text-orange-900 bg-orange-200 border-orange-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "verified": return "text-blue-900 bg-blue-200 border-blue-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "in progress": return "text-purple-900 bg-purple-200 border-purple-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "completed": 
    case "resolved": return "text-green-900 bg-green-300 border-green-600 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "text-foreground bg-accent border-foreground border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
  }
};

const formatTime = (createdAt: any) => {
  if (!createdAt) return "Just now";
  if (createdAt.seconds) {
    return new Date(createdAt.seconds * 1000).toLocaleDateString();
  }
  return "Just now";
};

export default function NgoDashboard() {
  const [reports, setReports] = useState<Report[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<Report | null>(null);
  const [activeTab, setActiveTab] = useState("Details");
  const [loading, setLoading] = useState(true);

  // Fetch real-time reports from Firestore
  useEffect(() => {
    const q = query(collection(db, "reports"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedReports: Report[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        fetchedReports.push({
          id: doc.id,
          title: data.title || "Untitled Report",
          desc: data.description || data.desc || "No description provided.",
          category: data.category || "General",
          location: data.location || "Unknown location",
          urgency: data.urgency || "low",
          status: data.status || "pending",
          createdAt: data.createdAt || null,
          lat: data.lat || 0,
          lng: data.lng || 0,
        });
      });

      // Sort: urgency (high > medium > low), then timestamp (newest first)
      const urgencyScore: Record<string, number> = { high: 3, critical: 3, medium: 2, low: 1 };
      fetchedReports.sort((a, b) => {
        const scoreA = urgencyScore[a.urgency.toLowerCase()] || 1;
        const scoreB = urgencyScore[b.urgency.toLowerCase()] || 1;
        if (scoreA !== scoreB) return scoreB - scoreA;
        
        // Sort by date (descending)
        const dateA = a.createdAt?.seconds ? a.createdAt.seconds : 0;
        const dateB = b.createdAt?.seconds ? b.createdAt.seconds : 0;
        return dateB - dateA;
      });

      setReports(fetchedReports);
      
      // Update selected issue reference or select first if null
      if (fetchedReports.length > 0) {
        setSelectedIssue((prev) => fetchedReports.find(r => r.id === prev?.id) || fetchedReports[0]);
      } else {
        setSelectedIssue(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleVerify = async () => {
    if (!selectedIssue) return;
    try {
      await updateDoc(doc(db, "reports", selectedIssue.id), { status: "verified" });
      toast.success("Report verified successfully!");
    } catch (e: any) {
      toast.error("Failed to verify: " + e.message);
    }
  };

  const handleAssignTask = async () => {
    if (!selectedIssue) return;
    if (selectedIssue.status.toLowerCase() !== "verified") {
      toast.error("You can only assign tasks for verified reports.");
      return;
    }
    try {
      await addDoc(collection(db, "tasks"), {
        reportId: selectedIssue.id,
        title: selectedIssue.title,
        location: selectedIssue.location,
        urgency: selectedIssue.urgency,
        status: "open",
        createdAt: new Date()
      });
      toast.success("Task created for volunteers!");
    } catch (e: any) {
      toast.error("Failed to assign task: " + e.message);
    }
  };

  const handleComplete = async () => {
    if (!selectedIssue) return;
    try {
      // Update report status
      await updateDoc(doc(db, "reports", selectedIssue.id), { status: "completed" });
      
      // Update related tasks
      const q = query(collection(db, "tasks"), where("reportId", "==", selectedIssue.id));
      const querySnapshot = await getDocs(q);
      const updatePromises = querySnapshot.docs.map(taskDoc => 
        updateDoc(doc(db, "tasks", taskDoc.id), { status: "done" })
      );
      await Promise.all(updatePromises);
      
      toast.success("Report and related tasks marked as completed!");
    } catch (e: any) {
      toast.error("Failed to complete: " + e.message);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 relative overflow-hidden">
      
      {/* ── Background decoration ── */}
      <div className="absolute top-0 left-0 w-full h-80 bg-gradient-to-b from-primary/5 to-background pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-10 relative z-10">
        
        {/* ── Header Area ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-primary text-primary-foreground border-2 border-foreground rounded-3xl p-8 shadow-pop relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />

          <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-background text-foreground border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-xs font-black uppercase tracking-widest rounded-full mb-4">
                <Activity size={14} className="text-primary" /> Operations Center
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                Admin Dashboard
              </h1>
              <p className="text-primary-foreground/80 font-medium mt-3 max-w-xl text-lg">
                Manage community pulses, deploy resources cleanly, and resolve issues in real-time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 relative z-10 mt-6 md:mt-0 shrink-0">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-background border-2 border-foreground text-foreground rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-none transition-all font-bold text-sm">
                <Calendar size={16} /> Filters
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-background border-2 border-foreground rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-none transition-all font-black text-sm">
                <Target size={16} /> Export
              </button>
            </div>
          </div>
        </div>

        {/* ── 1. Top Summary Cards (Clean & Neat) ── */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { label: "New Alerts", val: reports.filter(r => r.status.toLowerCase() === 'pending').length.toString(), icon: <Bell className="text-primary-foreground" size={24} />, border: "border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", bg: "bg-primary", textWhite: true },
            { label: "Verifications", val: reports.filter(r => r.status.toLowerCase() === 'verified').length.toString(), icon: <ShieldAlert className="text-black" size={24} />, border: "border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", bg: "bg-yellow-400", isYellow: true },
            { label: "Active Ops", val: reports.filter(r => r.status.toLowerCase() === 'in progress').length.toString(), icon: <Activity className="text-primary-foreground" size={24} />, border: "border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", bg: "bg-primary", textWhite: true },
            { label: "Completed", val: reports.filter(r => r.status.toLowerCase() === 'completed').length.toString(), icon: <CheckCircle2 className="text-black" size={24} />, border: "border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", bg: "bg-yellow-400", isYellow: true },
            { label: "Critical Priority", val: reports.filter(r => r.urgency.toLowerCase() === 'high' || r.urgency.toLowerCase() === 'critical').length.toString(), icon: <AlertTriangle className="text-white" size={24} />, border: "border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", bg: "bg-red-600", textWhite: true, highlight: true },
          ].map((stat, i) => (
            <div key={i} className={cn(
              "group relative border-2 border-foreground p-6 rounded-2xl shadow-pop-sm flex flex-col justify-between transition-all hover:-translate-y-[1px] hover:shadow-none",
              stat.highlight ? "ring-4 ring-red-500/30 bg-card" : stat.textWhite ? "bg-primary text-primary-foreground" : stat.isYellow ? "bg-yellow-400 text-black shadow-[4px_4px_0px_rgba(0,0,0,1)]" : "bg-card"
            )}>
              <div className="flex items-start justify-between mb-4">
                <div className={cn("p-2.5 rounded-xl border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] bg-background/20", stat.border, stat.bg)}>
                  {stat.icon}
                </div>
              </div>
              <div className="mt-auto">
                <p className="text-4xl font-black tracking-tighter mb-1">{stat.val}</p>
                <p className={cn("text-sm font-bold", stat.textWhite ? "text-primary-foreground/80" : stat.isYellow ? "text-black/70" : "text-foreground/60")}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── 2. Priority Alerts Banner (Refined) ── */}
        {reports.filter(r => r.urgency.toLowerCase() === 'high').length > 0 && (
          <div className="bg-red-50 border-2 border-red-500 rounded-2xl p-4 shadow-pop-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center border-2 border-red-500 shrink-0">
                <Zap size={20} className="text-red-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-red-800">Critical Needs Detected</h3>
                <p className="text-sm font-medium text-red-700/80">There are {reports.filter(r => r.urgency.toLowerCase() === 'high').length} high-urgency reports pending your action.</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Main Grid Layout ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* ── 3. Left Section: Incoming Issues Map/Table (7 cols) ── */}
          <div className="xl:col-span-7 space-y-6">
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col h-[850px]">
              
              {/* Header & Controls */}
              <div className="p-6 border-b-4 border-foreground bg-primary text-primary-foreground flex flex-col sm:flex-row gap-4 justify-between items-center relative">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                <div className="flex items-center gap-3 w-full sm:w-auto relative z-10">
                  <h2 className="text-2xl font-black uppercase tracking-tight text-white">Priority Needs</h2>
                  <span className="bg-yellow-400 text-black px-4 py-1.5 rounded-full text-xs font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] border-2 border-black">{reports.length} Live</span>
                </div>
                
                <div className="flex w-full sm:w-auto gap-3 relative z-10">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-black transition-colors" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search ID..." 
                      className="w-full pl-10 pr-4 py-2.5 bg-yellow-400 border-2 border-foreground rounded-xl text-sm font-black text-black placeholder:text-black/60 focus:outline-none focus:ring-2 focus:ring-black shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all"
                    />
                  </div>
                  <button className="px-5 py-2.5 border-2 border-foreground rounded-xl flex items-center justify-center gap-2 font-black text-sm bg-white text-black hover:bg-black hover:text-white shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all hover:-translate-y-[1px]">
                    <Filter size={18} />
                  </button>
                </div>
              </div>

              {/* Refined Table List */}
              <div className="flex-1 overflow-y-auto w-full custom-scrollbar bg-background">
                {loading ? (
                  <div className="flex flex-col items-center justify-center h-full text-foreground/50 gap-4">
                    <Loader2 size={32} className="animate-spin text-primary" />
                    <p className="font-bold tracking-widest uppercase">Fetching Reports...</p>
                  </div>
                ) : reports.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-foreground/50">
                    <CheckCircle2 size={48} className="mb-4 text-green-500" />
                    <p className="font-bold text-lg">No active reports</p>
                    <p className="text-sm">The community is quiet.</p>
                  </div>
                ) : (
                  <table className="w-full text-left whitespace-nowrap border-collapse">
                    <thead className="bg-blue-50 sticky top-0 z-20 shadow-sm border-b-2 border-foreground">
                      <tr className="font-black text-black uppercase tracking-widest text-[10px]">
                        <th className="p-4 px-6 pt-5 pb-3">Identity</th>
                        <th className="p-4 pt-5 pb-3">Location</th>
                        <th className="p-4 pt-5 pb-3 text-center">Status</th>
                        <th className="p-4 pt-5 pb-3 hidden md:table-cell text-right">Age</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y-2 divide-foreground/20">
                      {reports.map(iss => {
                        const isSelected = selectedIssue?.id === iss.id;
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
                            <div className="flex items-center gap-4">
                              <div className={cn(
                                "w-12 h-12 rounded-xl border-2 border-foreground flex items-center justify-center shrink-0 shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-colors",
                                isSelected ? "bg-primary text-white" : "bg-white text-black"
                              )}>
                                <AlertTriangle size={20} />
                              </div>
                              <div className="overflow-hidden">
                                <p className={cn("font-black text-base truncate w-[160px] md:w-[200px]", isSelected ? "text-primary" : "text-foreground")}>{iss.title}</p>
                                <p className="text-[10px] font-bold text-foreground/60 tracking-wider uppercase mt-1">{iss.id.slice(0,8)} • {iss.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="inline-flex items-center gap-2 text-xs font-black uppercase text-foreground bg-accent border-2 border-foreground px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,0.5)]">
                              <MapPin size={14} className="text-primary"/>
                              {iss.location}
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex flex-col items-center justify-center gap-2">
                               <span className={cn("px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest", getPriorityStyles(iss.urgency))}>
                                 {iss.urgency}
                               </span>
                               <span className={cn("px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest", getStatusStyles(iss.status))}>
                                 {iss.status}
                               </span>
                            </div>
                          </td>
                          <td className="p-4 hidden md:table-cell text-right">
                            <div className="inline-flex items-center gap-1.5 font-bold text-black text-[11px] bg-yellow-400 px-3 py-1.5 rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                               <Clock size={14} /> {formatTime(iss.createdAt)}
                            </div>
                          </td>
                        </tr>
                      )})}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

            {/* Quick Action Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: "Dispatch Area Alert", icon: <Megaphone size={20} />, bg: "bg-red-600", text: "text-white" },
                { label: "Create Action Task", icon: <Crosshair size={20} />, bg: "bg-yellow-400", text: "text-black" },
                { label: "Assign Resources", icon: <UserPlus size={20} />, bg: "bg-primary", text: "text-primary-foreground" },
              ].map((btn, i) => (
                <button key={i} className="bg-card border-2 border-foreground py-5 px-4 rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all flex flex-col items-center justify-center gap-3 text-center group">
                  <div className={cn("p-3 rounded-xl border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] group-hover:scale-110 transition-transform", btn.bg, btn.text)}>
                    {btn.icon}
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest">{btn.label}</span>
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
                       ? "bg-primary text-primary-foreground shadow-sm border border-foreground/10" 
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
                  {selectedIssue ? (
                    <>
                      {/* Mega Hero Issue Block */}
                      <div className="w-full bg-yellow-400 border-2 border-foreground rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] overflow-hidden relative group">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />
                        <div className="p-5 relative z-10">
                          <div className="flex items-center gap-2 mb-3">
                             <span className="px-3 py-1 bg-black text-yellow-400 rounded-lg text-xs font-black uppercase tracking-widest border border-yellow-400 shadow-[2px_2px_0px_rgba(255,255,0,0.5)]">{selectedIssue.category}</span>
                             <span className={cn("px-3 py-1 bg-white text-black border-2 border-black rounded-lg text-[10px] font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)]", getPriorityStyles(selectedIssue.urgency))}>{selectedIssue.urgency} Priority</span>
                          </div>
                          <h2 className="text-3xl font-black leading-none text-black tracking-tighter uppercase">{selectedIssue.title}</h2>
                          <div className="flex items-center gap-4 mt-3 text-xs font-bold text-black/80 bg-yellow-500/50 p-2 rounded-lg border-2 border-dashed border-black">
                            <span className="flex items-center gap-1.5"><Clock size={16} /> Reported {formatTime(selectedIssue.createdAt)}</span>
                            <span className="flex items-center gap-1.5"><MapPin size={16} /> LLL: {selectedIssue.lat ? selectedIssue.lat.toFixed(3) : '0.000'}, {selectedIssue.lng ? selectedIssue.lng.toFixed(3) : '0.000'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Description Box */}
                      <div className="bg-primary/5 text-foreground border-l-8 border-primary p-5 rounded-r-xl shadow-sm">
                         <p className="text-base font-semibold leading-relaxed">
                           {selectedIssue.desc}
                         </p>
                      </div>

                      {/* Duplicate Detection AI Bonus */}
                      <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground border-2 border-foreground rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group hover:scale-[1.01] transition-transform">
                        <div className="flex items-center gap-3 text-primary-foreground z-10">
                          <div className="bg-white/20 p-2 rounded-xl border-2 border-white/30 backdrop-blur-sm"><Zap size={20} className="text-white" /></div>
                          <div>
                            <p className="font-black uppercase tracking-widest text-sm text-yellow-300 shadow-yellow-900 drop-shadow-md">AI Intelligence</p>
                            <p className="text-xs font-bold opacity-90 text-white mt-1">Checking for similar clustered reports...</p>
                          </div>
                        </div>
                        <button className="z-10 px-4 py-2 bg-yellow-400 text-black font-black uppercase text-xs rounded-xl border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] transition-transform">Review Merge</button>
                      </div>

                      {/* Action Buttons mapped from request */}
                      <div>
                        <h4 className="text-[10px] font-black uppercase text-foreground/50 mb-3 tracking-widest">Execute Status Link</h4>
                        <div className="grid grid-cols-2 gap-3">
                           <button onClick={handleVerify} disabled={selectedIssue.status.toLowerCase() === 'verified' || selectedIssue.status.toLowerCase() === 'completed'} className={cn("py-3 border-2 border-foreground bg-white text-black font-black rounded-xl hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase text-xs disabled:opacity-50 disabled:cursor-not-allowed", selectedIssue.status.toLowerCase() === 'verified' ? "bg-green-100" : "")}>
                             {selectedIssue.status.toLowerCase() === 'verified' || selectedIssue.status.toLowerCase() === 'completed' ? "Verified ✅" : "Verify"}
                           </button>
                           <button onClick={handleAssignTask} disabled={selectedIssue.status.toLowerCase() !== 'verified'} className="py-3 border-2 border-foreground bg-white text-black font-black rounded-xl hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase text-xs disabled:opacity-50 disabled:cursor-not-allowed text-center">
                             Assign Task
                           </button>
                           <button onClick={handleComplete} disabled={selectedIssue.status.toLowerCase() === 'completed'} className="py-3 border-2 border-foreground bg-yellow-400 text-black font-black rounded-xl flex items-center justify-center gap-2 col-span-2 shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-yellow-500 transition-all uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                             <CheckCircle2 size={18} /> {selectedIssue.status.toLowerCase() === 'completed' ? "Completed ✅" : "Mark as Completed"}
                           </button>
                        </div>
                      </div>

                      {/* Nearby Commandos (Volunteers) */}
                      <div className="pt-4 border-t-2 border-foreground/10">
                         <h4 className="text-[10px] font-black uppercase text-foreground/50 mb-4 flex justify-between items-center tracking-widest">
                           <span>Available Resources</span>
                         </h4>
                         <div className="space-y-3">
                            {volunteers.map((vol, i) => (
                              <div key={i} className="flex justify-between items-center bg-background border-2 border-foreground p-3 rounded-xl hover:shadow-[4px_4px_0px_rgba(0,0,0,0.2)] transition-shadow">
                                <div className="flex items-center gap-4">
                                   <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center text-sm font-black">{vol.name[0]}</div>
                                   <div>
                                     <p className="font-black text-sm uppercase tracking-wide">{vol.name}</p>
                                     <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] font-bold bg-accent border border-foreground/10 px-2 py-0.5 rounded text-foreground/70">{vol.distance}</span>
                                        <div className="flex items-center gap-1 font-black text-[9px] uppercase"><div className={cn("w-2 h-2 rounded-full border border-foreground", vol.statusColor)} /> {vol.availability}</div>
                                     </div>
                                   </div>
                                </div>
                                <button className="px-5 py-2 bg-primary text-primary-foreground border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-xs font-black uppercase rounded-lg hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all">
                                  Assign
                                </button>
                              </div>
                            ))}
                         </div>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-[500px] text-foreground/50">
                      <Target size={48} className="mb-4 text-foreground/20" />
                      <p className="font-bold text-lg">Select an issue to view details</p>
                    </div>
                  )}
                </div>
              ) : (
                // ── Intelligence & Activity Engine ──
                <div className="space-y-6 animate-in slide-in-from-left-4 fade-in duration-300">
                  
                  {/* Super AI Insight Card */}
                  <div className="bg-primary text-primary-foreground p-5 rounded-xl border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
                     <h3 className="font-black text-sm flex items-center gap-2 mb-2 uppercase tracking-wide">
                       <Zap size={16} className="text-primary-foreground" /> Data Insight
                     </h3>
                     <p className="text-sm font-medium leading-relaxed mb-4 text-primary-foreground/90">
                       Garbage overflow reports increased by <span className="font-black text-foreground bg-background px-1.5 py-0.5 rounded">40%</span> in Central Zone over the last 3 days. High correlation with public market schedules.
                     </p>
                     <button className="text-xs bg-background text-foreground w-full py-2.5 border-2 border-foreground rounded-lg font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] transition-transform">Schedule Cleanup Directive</button>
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
