import React, { useState } from "react";
import { 
  AlertTriangle, CheckCircle2, Clock, MapPin, Search, Filter,
  Users, Activity, Zap, Plus,
  UserPlus, FileWarning, ChevronDown, Crosshair, 
  Target, ShieldAlert, MoreHorizontal, MessageSquare, Image as ImageIcon,
  CheckSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Mock Data ─────────────────────────────────────────────────────────
const issues = [
  { id: "ISS-1023", title: "Large Pothole on Main St", category: "Road", icon: <AlertTriangle size={18} />, location: "MG Road, Zone 3", time: "2 hours ago", priority: "Critical", status: "Pending", desc: "A massive pothole causing traffic buildup and minor accidents since morning. Emergency repairs required.", lat: 12.9716, lng: 77.5946, img: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800", isNew: true, slaHours: 18, reporter: "Anonymous" },
  { id: "ISS-1022", title: "Garbage Dump Overflow", category: "Garbage", icon: <FileWarning size={18} />, location: "Park Avenue", time: "5 hours ago", priority: "High", status: "Verified", desc: "Garbage bins are overflowing near the community park, causing terrible smell.", lat: 12.9720, lng: 77.5950, img: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=800", isNew: false, slaHours: 24, reporter: "Rahul K." },
  { id: "ISS-1021", title: "Broken Streetlight", category: "Electricity", icon: <Zap size={18} />, location: "Lake View Rd", time: "1 day ago", priority: "Low", status: "In Progress", desc: "Streetlight 45 is flickering and completely off sometimes.", lat: 12.9730, lng: 77.5960, img: null, isNew: false, slaHours: 48, reporter: "Priya S." },
  { id: "ISS-1020", title: "Water Pipe Leakage", category: "Water", icon: <Activity size={18} />, location: "Station Road", time: "2 days ago", priority: "Critical", status: "Resolved", desc: "Major clean drinking water pipe burst wasting water.", lat: 12.9750, lng: 77.5980, img: "https://images.unsplash.com/photo-1542037104859-99bbcc2cd99a?auto=format&fit=crop&q=80&w=800", isNew: false, slaHours: 0, reporter: "Anonymous" },
];

const volunteers = [
  { name: "Rahul S.", distance: "0.2 km", availability: "Available", statusColor: "bg-green-500" },
  { name: "Priya M.", distance: "1.5 km", availability: "Available", statusColor: "bg-green-500" },
  { name: "Amit K.", distance: "2.1 km", availability: "Busy", statusColor: "bg-red-500" }
];

const timeline = [
  { status: "Report Received", time: "Oct 24, 09:30 AM", completed: true },
  { status: "Verified", time: "Oct 24, 11:15 AM", completed: true },
  { status: "Work in Progress", time: "Pending", completed: false },
  { status: "Resolved", time: "Pending", completed: false },
];

// ── Helpers ───────────────────────────────────────────────────────────
const getPriorityBadge = (p: string) => {
  switch(p) {
    case "Critical": return "bg-red-600 text-white border-red-800";
    case "High": return "bg-orange-500 text-black border-orange-700";
    case "Medium": return "bg-yellow-400 text-black border-yellow-600";
    default: return "bg-blue-300 text-black border-blue-500";
  }
};

const getStatusBadge = (s: string) => {
  switch(s) {
    case "Pending": return "text-orange-900 bg-orange-200 border-orange-400";
    case "Verified": return "text-blue-900 bg-blue-200 border-blue-400";
    case "In Progress": return "text-purple-900 bg-purple-200 border-purple-400";
    case "Resolved": return "text-green-900 bg-green-300 border-green-500";
    default: return "text-foreground bg-accent border-foreground/20";
  }
};

export default function NgoIssues() {
  const [selectedIssue, setSelectedIssue] = useState(issues[0]);
  const [selectedBulk, setSelectedBulk] = useState<string[]>([]);

  const toggleBulk = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if(selectedBulk.includes(id)) {
      setSelectedBulk(selectedBulk.filter(i => i !== id));
    } else {
      setSelectedBulk([...selectedBulk, id]);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      
      {/* ── Top Header Context ── */}
      <div className="bg-primary text-primary-foreground border-b-2 border-foreground py-6 px-8 shadow-sm">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
           <div>
             <h1 className="text-3xl font-black uppercase tracking-tight">Reported Issues</h1>
             <p className="text-primary-foreground/80 font-bold mt-1 text-sm">Efficiently triage and assign incoming community requests.</p>
           </div>

           {/* 6. PRIORITY ALERTS (Top Section) */}
           <div className="bg-red-600 border-2 border-foreground rounded-xl p-3 shadow-pop-sm flex items-center gap-4 cursor-pointer hover:-translate-y-1 transition-transform">
             <div className="bg-white p-2 rounded-lg border-2 border-foreground"><AlertTriangle size={20} className="text-red-600" /></div>
             <div>
               <p className="font-black text-white text-sm uppercase tracking-wide">3 Critical Issues</p>
               <p className="text-white/80 font-bold text-[11px]">Need immediate attention</p>
             </div>
             <button className="bg-white text-black text-[10px] font-black uppercase px-3 py-1.5 rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
               View All
             </button>
           </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
        
        {/* ── 1. TOP SECTION (Controls & Filters) ── */}
        <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop-sm p-4 mb-6 relative z-10 flex flex-col xl:flex-row justify-between items-center gap-4">
          
          <div className="flex w-full xl:w-auto items-center gap-3">
             <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Search ID, Location..." 
                  className="w-full pl-10 pr-4 py-2 bg-background border-2 border-foreground rounded-xl text-sm font-bold placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all"
                />
             </div>
             <button className="px-4 py-2 border-2 border-foreground rounded-xl flex items-center gap-2 font-bold text-sm bg-accent hover:bg-foreground hover:text-background shadow-[2px_2px_0px_rgba(0,0,0,1)] transition-all shrink-0">
                <Filter size={16} /> <span className="hidden sm:inline">More Filters</span>
             </button>
          </div>

          <div className="flex flex-wrap w-full xl:w-auto items-center gap-3">
             {/* Dropdowns */}
             {["Status: All", "Priority: All", "Category: All", "Sort: Latest"].map(lbl => (
               <div key={lbl} className="bg-background border-2 border-foreground rounded-xl px-3 py-2 text-xs font-bold shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center gap-2 cursor-pointer hover:bg-accent transition-colors">
                  {lbl} <ChevronDown size={14} />
               </div>
             ))}
          </div>

          <div className="hidden 2xl:flex items-center gap-4 bg-yellow-400 border-2 border-foreground px-4 py-2 rounded-xl text-xs font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] uppercase">
            <span>Total: 124</span> <span className="text-foreground/30">|</span> <span className="text-red-700">Critical: 12</span>
          </div>

        </div>

        {/* ── 2-COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          
          {/* ── 2. LEFT SECTION: ISSUES LIST (70%) ── */}
          <div className="w-full lg:w-[65%] space-y-4">
            
            {/* Bulk Actions Menu (Appears if selected) */}
            {selectedBulk.length > 0 && (
              <div className="bg-primary text-primary-foreground p-3 rounded-xl border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] flex justify-between items-center animate-in fade-in slide-in-from-top-2">
                <span className="font-bold text-sm bg-black text-white px-3 py-1 rounded-lg border-2 border-foreground">{selectedBulk.length} Selected</span>
                <div className="flex gap-2">
                   <button className="bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">Assign Volunteers</button>
                   <button className="bg-white text-black px-3 py-1.5 rounded-lg text-xs font-bold border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">Update Status</button>
                </div>
              </div>
            )}

            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop-sm overflow-hidden">
               {issues.map((iss) => (
                 <div 
                   key={iss.id} 
                   onClick={() => setSelectedIssue(iss)}
                   className={cn(
                     "border-b-2 border-foreground p-4 cursor-pointer transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center relative group hover:bg-accent/40",
                     selectedIssue.id === iss.id ? "bg-primary/5 hover:bg-primary/10" : "",
                     iss.priority === "Critical" ? "border-l-8 border-l-red-600" : "border-l-8 border-l-transparent"
                   )}
                 >
                   {/* Checkbox for Bulk */}
                   <div 
                     className="w-5 h-5 rounded border-2 border-foreground bg-background shrink-0 flex items-center justify-center cursor-pointer shadow-sm hover:border-primary"
                     onClick={(e) => toggleBulk(iss.id, e)}
                   >
                     {selectedBulk.includes(iss.id) && <CheckSquare size={14} className="text-primary" />}
                   </div>

                   {/* Icon & Details */}
                   <div className="flex-1 min-w-0 flex items-start gap-3">
                     <div className="bg-background border-2 border-foreground p-2 rounded-xl shadow-sm shrink-0">
                       {iss.icon}
                     </div>
                     <div className="overflow-hidden space-y-1">
                       <div className="flex items-center gap-2">
                         <p className="font-black text-sm truncate">{iss.id} <span className="opacity-40 px-1">•</span> {iss.title}</p>
                         {iss.isNew && <span className="bg-yellow-400 text-black px-2 py-0.5 rounded text-[9px] font-black uppercase border border-foreground shadow-sm">New</span>}
                       </div>
                       <div className="flex items-center gap-3 text-[11px] font-bold text-foreground/60">
                         <span className="flex items-center gap-1"><MapPin size={12} className="text-primary"/> {iss.location}</span>
                         <span className="flex items-center gap-1"><Clock size={12} /> {iss.time}</span>
                         <span className="flex items-center gap-1 px-1.5 py-0.5 bg-accent rounded text-foreground/80">{iss.category}</span>
                       </div>
                     </div>
                   </div>

                   {/* Status & Priority Badges */}
                   <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0 ml-auto w-full sm:w-auto mt-2 sm:mt-0">
                     <div className="flex gap-2">
                       <span className={cn("px-2 py-0.5 rounded border-2 text-[10px] font-black uppercase tracking-wide", getPriorityBadge(iss.priority))}>
                         {iss.priority}
                       </span>
                       <span className={cn("px-2 py-0.5 rounded border-2 text-[10px] font-black uppercase tracking-wide", getStatusBadge(iss.status))}>
                         {iss.status}
                       </span>
                     </div>
                     {/* 7. SLA Timer */}
                     {iss.slaHours > 0 ? (
                       <span className="text-[10px] font-bold text-foreground/50 border border-foreground/20 px-2 py-0.5 rounded bg-background/50">
                         Pending for {iss.slaHours}h
                       </span>
                     ) : (
                       <span className="text-[10px] font-bold text-green-600 border border-green-200 px-2 py-0.5 rounded bg-green-50">
                         Resolved
                       </span>
                     )}
                   </div>
                 </div>
               ))}
               
               {/* Pagination / Load more */}
               <div className="p-4 bg-accent/20 text-center text-xs font-bold text-foreground/60 cursor-pointer hover:bg-accent/40 transition-colors">
                  Load Older Reports...
               </div>
            </div>
          </div>

          {/* ── 3. RIGHT SECTION: ISSUE DETAILS PANEL (35%) ── */}
          <div className="w-full lg:w-[35%]">
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-0 overflow-hidden sticky top-6">
              
              {/* Header Box */}
              <div className="p-5 border-b-2 border-foreground bg-accent/20">
                <div className="flex justify-between items-start mb-2">
                   <span className="font-bold text-xs bg-background px-2 py-1 border border-foreground/20 rounded shadow-sm">
                     {selectedIssue.id}
                   </span>
                   <div className="flex gap-2">
                      <span className={cn("px-2 py-1 rounded border-2 text-[10px] font-black uppercase", getStatusBadge(selectedIssue.status))}>
                        {selectedIssue.status}
                      </span>
                      <button className="text-foreground/50 hover:text-foreground"><MoreHorizontal size={18} /></button>
                   </div>
                </div>
                <h2 className="text-xl font-black leading-tight mb-2 uppercase tracking-tight">{selectedIssue.title}</h2>
                <div className="flex gap-3 text-[11px] font-bold text-foreground/60 mb-2">
                  <span className="px-2 py-0.5 bg-yellow-400 text-black border border-foreground rounded shadow-sm">{selectedIssue.category} Type</span>
                  <span className="flex items-center gap-1"><Clock size={12}/> Duration: {selectedIssue.slaHours}h</span>
                </div>
                
                <p className="text-sm font-medium text-foreground/80 leading-relaxed bg-background p-3 border-l-4 border-primary rounded-r">
                   {selectedIssue.desc}
                </p>
              </div>

              {/* Data Rows */}
              <div className="p-5 space-y-5">
                
                {/* Visual Evidence & Reporter */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-1.5 flex justify-between">Proof <ImageIcon size={12}/></h4>
                    {selectedIssue.img ? (
                      <div className="h-20 w-full bg-accent rounded-lg border-2 border-foreground overflow-hidden hover:scale-105 transition-transform cursor-pointer">
                        <img src={selectedIssue.img} className="w-full h-full object-cover" alt="Proof" />
                      </div>
                    ) : (
                      <div className="h-20 w-full bg-accent rounded-lg border-2 border-dashed border-foreground/30 flex items-center justify-center text-[10px] font-bold text-foreground/40">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-1.5">Reporter</h4>
                      <p className="text-xs font-bold flex items-center gap-1.5"><Users size={12} className="text-primary"/> {selectedIssue.reporter}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-1.5">Location Info</h4>
                      <p className="text-xs font-bold leading-tight">{selectedIssue.location}</p>
                      <p className="text-[10px] text-foreground/60 font-mono mt-0.5">{selectedIssue.lat}, {selectedIssue.lng}</p>
                    </div>
                  </div>
                </div>

                {/* 5. AI INSIGHTS */}
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-2 right-2 text-primary/20"><Zap size={32} /></div>
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-primary flex items-center gap-1 mb-2 relative z-10"><Zap size={10} className="fill-primary" /> AI Smart Suggestion</h4>
                  <p className="text-xs font-bold text-blue-900 leading-tight relative z-10">4 similar reports nearby. High-priority cluster detected in this area.</p>
                  <button className="mt-2 bg-primary text-primary-foreground text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-sm hover:shadow-md transition-shadow relative z-10 border border-primary-foreground/20">Take Action</button>
                </div>

                {/* Status Timeline */}
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-3">Resolution Timeline</h4>
                  <div className="space-y-3 relative before:absolute before:inset-0 before:ml-1.5 before:-translate-x-px md:before:ml-[0.35rem] before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-accent before:to-accent">
                    {timeline.map((step, i) => (
                      <div key={i} className="relative flex items-center gap-3">
                         <div className={cn("w-3 h-3 rounded-full border-2 border-background shadow-sm z-10", step.completed ? "bg-primary" : "bg-accent border-foreground/20")} />
                         <div className="flex-1 flex justify-between items-center text-xs">
                           <span className={cn("font-bold", step.completed ? "text-foreground" : "text-foreground/40")}>{step.status}</span>
                           <span className={cn("font-medium", step.completed ? "text-foreground/60" : "text-foreground/30")}>{step.time}</span>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. ACTION PANEL */}
                <div className="pt-2 border-t-2 border-foreground/10">
                  <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-3">Admin Actions</h4>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                     <button className="bg-background border-2 border-foreground rounded-lg py-2 text-xs font-bold shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-none transition-all">Verify Issue</button>
                     <button className="bg-background border-2 border-foreground rounded-lg py-2 text-xs font-bold shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-none transition-all">Mark In Progress</button>
                     <button className="col-span-2 bg-yellow-400 text-black border-2 border-foreground rounded-lg py-2.5 text-xs font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-[1px] hover:shadow-none transition-all uppercase flex items-center justify-center gap-2">
                       <CheckCircle2 size={16} /> Mark as Resolved
                     </button>
                  </div>

                  <div className="bg-accent/20 rounded-xl border border-foreground/10 p-3">
                    <h4 className="text-[10px] font-black uppercase tracking-wider text-foreground/50 mb-3 flex items-center gap-1"><UserPlus size={12}/> Assign Volunteers</h4>
                    <div className="space-y-2">
                      {volunteers.map((v, i) => (
                        <div key={i} className="flex items-center justify-between bg-background border border-foreground/10 p-2 rounded-lg shadow-sm">
                          <div>
                            <p className="text-xs font-bold flex items-center gap-2">{v.name} <span className="text-[9px] font-medium text-foreground/50">{v.distance}</span></p>
                            <p className="text-[9px] uppercase font-bold text-foreground/50 flex items-center gap-1 mt-0.5"><span className={cn("w-1.5 h-1.5 rounded-full", v.statusColor)} /> {v.availability}</p>
                          </div>
                          <button className="text-[10px] px-3 py-1 bg-foreground text-background font-bold rounded shadow-sm hover:bg-foreground/80">Assign</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
