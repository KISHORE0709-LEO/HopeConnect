import React, { useState } from "react";
import { 
  AlertTriangle, CheckCircle2, Clock, MapPin, Search, Filter,
  Users, Activity, Zap, Plus,
  UserPlus, FileWarning, ChevronDown, Crosshair, 
  Target, ShieldAlert, MoreHorizontal, MessageSquare, Image as ImageIcon,
  CheckSquare, ArrowRight, LayoutDashboard, ListFilter, SlidersHorizontal, TriangleAlert
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Mock Data ─────────────────────────────────────────────────────────
const issues = [
  { id: "ISS-1023", title: "Large Pothole on Main St", category: "Road", icon: <AlertTriangle size={24} />, location: "MG Road, Zone 3", time: "2 hours ago", priority: "Critical", status: "Pending", desc: "A massive pothole causing traffic buildup and minor accidents since morning. Emergency repairs required.", lat: 12.9716, lng: 77.5946, img: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800", isNew: true, slaHours: 18, reporter: "Anonymous" },
  { id: "ISS-1022", title: "Garbage Dump Overflow", category: "Garbage", icon: <FileWarning size={24} />, location: "Park Avenue", time: "5 hours ago", priority: "High", status: "Verified", desc: "Garbage bins are overflowing near the community park, causing terrible smell.", lat: 12.9720, lng: 77.5950, img: "https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=800", isNew: false, slaHours: 24, reporter: "Rahul K." },
  { id: "ISS-1021", title: "Broken Streetlight", category: "Electricity", icon: <Zap size={24} />, location: "Lake View Rd", time: "1 day ago", priority: "Low", status: "In Progress", desc: "Streetlight 45 is flickering and completely off sometimes.", lat: 12.9730, lng: 77.5960, img: null, isNew: false, slaHours: 48, reporter: "Priya S." },
  { id: "ISS-1020", title: "Water Pipe Leakage", category: "Water", icon: <Activity size={24} />, location: "Station Road", time: "2 days ago", priority: "Critical", status: "Resolved", desc: "Major clean drinking water pipe burst wasting water.", lat: 12.9750, lng: 77.5980, img: "https://images.unsplash.com/photo-1542037104859-99bbcc2cd99a?auto=format&fit=crop&q=80&w=800", isNew: false, slaHours: 0, reporter: "Anonymous" },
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
    case "Critical": return "bg-red-600 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "High": return "bg-orange-500 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Medium": return "bg-yellow-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "bg-blue-300 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
  }
};

const getStatusBadge = (s: string) => {
  switch(s) {
    case "Pending": return "text-orange-900 bg-orange-200 border-orange-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Verified": return "text-blue-900 bg-blue-200 border-blue-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "In Progress": return "text-purple-900 bg-purple-200 border-purple-500 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Resolved": return "text-green-900 bg-green-300 border-green-600 border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "text-foreground bg-accent border-foreground border-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]";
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
    <div className="min-h-screen bg-background pb-20 pt-28">
      
      {/* ── Top Header Context (Neo-Brutalist Primary Blue) ── */}
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="bg-primary border-4 border-foreground rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="px-8 py-10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
           <div className="flex items-center gap-5">
             <div className="w-16 h-16 bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-2xl flex items-center justify-center -rotate-3">
                <LayoutDashboard size={32} />
             </div>
             <div>
               <h1 className="text-4xl font-black uppercase tracking-tight text-white drop-shadow-md">Triage Operations</h1>
               <p className="text-white/90 font-bold mt-1 text-sm bg-black px-3 py-1 rounded inline-block border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                 Reported Issues • Assignment
               </p>
             </div>
           </div>

           {/* 6. PRIORITY ALERTS */}
           <div className="bg-red-600 border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-2xl p-4 flex items-center gap-5 cursor-pointer hover:translate-x-1 transition-transform rotate-1">
             <div className="bg-white p-2 rounded-xl border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                <TriangleAlert size={28} className="text-red-600 animate-pulse" />
             </div>
             <div>
               <p className="font-black text-white text-lg uppercase tracking-wider">3 Critical Issues</p>
               <p className="text-white font-bold text-xs">Awaiting Immediate Action!</p>
             </div>
             <div className="bg-yellow-400 text-black p-2 rounded-xl font-black uppercase text-xs border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
               View All
             </div>
           </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 py-8">
        
        {/* ── 1. TOP SECTION (Controls & Filters) ── */}
        <div className="bg-yellow-400 border-4 border-foreground rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] p-4 mb-8 flex flex-col xl:flex-row justify-between items-center gap-4 relative z-20">
          
          <div className="flex w-full xl:w-auto items-center gap-3">
             <div className="relative w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Search by ID, Location, or Keyword..." 
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-foreground rounded-xl text-sm font-black focus:outline-none focus:ring-0 shadow-[4px_4px_0px_rgba(0,0,0,1)] placeholder:text-foreground/50 transition-all"
                />
             </div>
             <button className="px-5 py-3 border-2 border-foreground rounded-xl flex items-center justify-center gap-2 font-black text-sm bg-white text-black hover:bg-black hover:text-white shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-all hover:translate-y-1 hover:shadow-none shrink-0 uppercase">
                <SlidersHorizontal size={18} /> <span className="hidden sm:inline">Filters</span>
             </button>
          </div>

          <div className="flex flex-wrap w-full xl:w-auto items-center gap-3">
             {/* Brutalist Pills Dropdowns */}
             {[
               { label: "Status", val: "All" }, 
               { label: "Priority", val: "All" }, 
               { label: "Category", val: "All" }
             ].map(filter => (
               <div key={filter.label} className="bg-white border-2 border-foreground rounded-xl px-4 py-3 text-xs font-black uppercase flex items-center gap-2 cursor-pointer hover:bg-primary hover:text-white shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                  <span className="opacity-70 dark:opacity-100">{filter.label}:</span> <span>{filter.val}</span> <ChevronDown size={14} />
               </div>
             ))}
          </div>

          <div className="hidden 2xl:flex items-center gap-4 bg-primary text-white border-2 border-foreground px-6 py-3 rounded-xl text-sm font-black shadow-[4px_4px_0px_rgba(0,0,0,1)] uppercase tracking-widest">
            <span className="flex items-center gap-2"><ListFilter size={18} /> Total: 124</span> 
            <span className="w-1 h-1 rounded-full bg-white"></span> 
            <span className="text-yellow-300 flex items-center gap-2"><AlertTriangle size={18} /> Critical: 12</span>
          </div>

        </div>

        {/* ── 2-COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* ── 2. LEFT SECTION: ISSUES LIST (60%) ── */}
          <div className="w-full lg:w-[60%] space-y-5">
            
            {/* Bulk Actions Menu */}
            {selectedBulk.length > 0 && (
              <div className="bg-primary text-primary-foreground border-4 border-foreground p-4 px-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] flex justify-between items-center animate-in fade-in slide-in-from-top-4">
                <span className="font-black text-lg uppercase flex items-center gap-3"><CheckSquare size={24}/> {selectedBulk.length} Reports Selected</span>
                <div className="flex gap-3">
                   <button className="bg-white text-black px-5 py-2.5 rounded-xl text-xs font-black uppercase border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">Assign Volunteers</button>
                   <button className="bg-yellow-400 text-black px-5 py-2.5 rounded-xl text-xs font-black uppercase border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">Update Status</button>
                </div>
              </div>
            )}

            <div className="space-y-5">
               {issues.map((iss) => (
                 <div 
                   key={iss.id} 
                   onClick={() => setSelectedIssue(iss)}
                   className={cn(
                     "bg-white border-2 border-foreground p-5 rounded-2xl cursor-pointer transition-all flex flex-col sm:flex-row gap-5 items-start sm:items-center relative group",
                     selectedIssue.id === iss.id ? "ring-4 ring-primary shadow-[0_0_0_0_rgba(0,0,0,1)]" : "shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[12px_12px_0px_rgba(0,0,0,1)]",
                     iss.priority === "Critical" && "border-l-8 border-l-red-600"
                   )}
                 >
                   {/* Checkbox for Bulk */}
                   <div 
                     className="w-6 h-6 rounded-md flex-shrink-0 border-2 border-foreground bg-accent/20 flex items-center justify-center cursor-pointer hover:bg-primary hover:text-white transition-colors mt-1 sm:mt-0 shadow-sm"
                     onClick={(e) => toggleBulk(iss.id, e)}
                   >
                     {selectedBulk.includes(iss.id) && <CheckSquare size={16} />}
                   </div>

                   {/* Icon & Details */}
                   <div className="flex-1 min-w-0 flex items-start gap-4">
                     <div className={cn(
                       "w-14 h-14 rounded-xl flex items-center justify-center shrink-0 border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] transition-colors",
                       selectedIssue.id === iss.id ? "bg-primary text-white" : "bg-accent/50 text-foreground group-hover:bg-yellow-400"
                     )}>
                       {iss.icon}
                     </div>
                     <div className="overflow-hidden space-y-2">
                       <div className="flex items-center gap-3">
                         <p className={cn("font-black text-lg truncate tracking-tight", selectedIssue.id === iss.id ? "text-primary" : "text-foreground")}>{iss.title}</p>
                         {iss.isNew && <span className="bg-yellow-400 text-black border-2 border-foreground px-2 py-0.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0px_rgba(0,0,0,1)]">New</span>}
                       </div>
                       <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-foreground uppercase tracking-wider">
                         <span className="bg-accent border border-foreground/20 px-2 py-1 rounded">{iss.id}</span>
                         <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary"/> {iss.location}</span>
                         <span className="flex items-center gap-1.5"><Clock size={14} className="text-primary" /> {iss.time}</span>
                       </div>
                     </div>
                   </div>

                   {/* Status & Priority Badges */}
                   <div className="flex sm:flex-col items-center sm:items-end gap-3 shrink-0 ml-auto w-full sm:w-auto mt-2 sm:mt-0">
                     <div className="flex gap-2">
                       <span className={cn("px-3 py-1 flex items-center gap-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest", getPriorityBadge(iss.priority))}>
                         {iss.priority}
                       </span>
                       <span className={cn("px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest", getStatusBadge(iss.status))}>
                         {iss.status}
                       </span>
                     </div>
                     {/* 7. SLA Timer */}
                     {iss.slaHours > 0 ? (
                       <span className="text-[11px] font-black uppercase tracking-widest text-foreground bg-accent border-2 border-foreground px-3 py-1 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
                         <Clock size={14} /> Pending {iss.slaHours}h
                       </span>
                     ) : (
                       <span className="text-[11px] font-black uppercase tracking-widest text-white bg-green-600 border-2 border-foreground px-3 py-1 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center gap-1.5">
                         <CheckCircle2 size={14} /> Resolved
                       </span>
                     )}
                   </div>
                 </div>
               ))}
               
               {/* Pagination / Load more */}
               <div className="p-5 mt-6 text-center text-sm font-black uppercase tracking-widest text-black bg-white border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] cursor-pointer hover:bg-yellow-400 hover:translate-y-1 hover:shadow-none transition-all rounded-xl">
                  Load Older Reports
               </div>
            </div>
          </div>

          {/* ── 3. RIGHT SECTION: ISSUE DETAILS PANEL (40%) ── */}
          <div className="w-full lg:w-[40%]">
            <div className="bg-white border-4 border-foreground rounded-2xl shadow-[12px_12px_0px_rgba(0,0,0,1)] overflow-hidden sticky top-6">
              
              {/* Header Profile Box */}
              <div className="p-6 border-b-4 border-foreground bg-yellow-400">
                <div className="flex justify-between items-start mb-4">
                   <div className="flex gap-3">
                      <span className="font-black text-xs bg-black text-yellow-400 px-3 py-1 border-2 border-foreground shadow-[2px_2px_0px_rgba(255,255,0,0.5)] rounded-lg uppercase tracking-widest">
                        {selectedIssue.id}
                      </span>
                      <span className="px-3 py-1 bg-white border-2 border-foreground text-black rounded-lg text-xs font-black uppercase tracking-widest shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                        {selectedIssue.category}
                      </span>
                   </div>
                   <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black hover:bg-black hover:text-white transition-colors"><MoreHorizontal size={20} /></button>
                </div>
                <h2 className="text-3xl font-black leading-tight mb-4 text-black uppercase tracking-tighter">{selectedIssue.title}</h2>
                <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-black bg-yellow-500/50 p-2 rounded-lg border-2 border-dashed border-black">
                  <span className="flex items-center gap-1.5"><Clock size={16}/> Reported {selectedIssue.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={16}/> LLL: {selectedIssue.lat.toFixed(3)}, {selectedIssue.lng.toFixed(3)}</span>
                </div>
              </div>

              {/* Data Rows */}
              <div className="p-6 space-y-7">
                
                {/* Visual Evidence & Map Preview */}
                <div className="grid grid-cols-2 gap-5">
                  <div className="h-32 w-full bg-accent rounded-xl border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] overflow-hidden relative group cursor-pointer hover:translate-y-1 hover:shadow-none transition-all">
                    {selectedIssue.img ? (
                      <>
                        <img src={selectedIssue.img} className="w-full h-full object-cover" alt="Proof" />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-white text-xs font-black uppercase tracking-widest border-2 border-white px-3 py-1 rounded-lg">View Full</span>
                        </div>
                      </>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-foreground font-black text-xs uppercase tracking-widest">
                         <ImageIcon size={32} className="mb-2" />
                         No Photo
                      </div>
                    )}
                  </div>
                  <div className="h-32 w-full bg-white rounded-xl border-2 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col justify-end p-2 cursor-pointer group hover:translate-y-1 hover:shadow-none transition-all">
                      <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')]" />
                      <div className="absolute inset-0 flex items-center justify-center">
                         <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center border-2 border-primary group-hover:scale-110 transition-transform">
                             <div className="w-3 h-3 bg-primary rounded-full shadow-[2px_2px_0px_rgba(0,0,0,1)]"></div>
                         </div>
                      </div>
                      <div className="relative z-10 bg-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] px-3 py-2 rounded-xl text-center">
                         <p className="text-[10px] font-black uppercase text-black">{selectedIssue.location}</p>
                      </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                   <h4 className="text-[10px] font-black text-foreground/50 mb-2 uppercase tracking-widest">Incident Description</h4>
                   <div className="bg-primary/5 text-foreground border-l-8 border-primary p-5 rounded-r-xl shadow-sm">
                     <p className="text-sm font-bold leading-relaxed">
                       {selectedIssue.desc}
                     </p>
                   </div>
                </div>

                {/* 5. AI INSIGHTS Brutalist Box */}
                <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-2xl p-5 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group hover:scale-[1.01] transition-transform">
                  <div className="absolute -right-4 -top-4 text-white/10 rotate-12"><Zap size={80} /></div>
                  <div className="flex gap-4 relative z-10 items-center">
                     <div className="bg-white/20 p-3 rounded-xl border-2 border-white/30 backdrop-blur-sm shadow-[2px_2px_0px_rgba(0,0,0,0.5)] text-white">
                        <Zap size={24} />
                     </div>
                     <div className="flex-1">
                       <h4 className="text-xs font-black text-yellow-300 uppercase tracking-widest shadow-yellow-900 drop-shadow-md mb-1">AI Intelligence</h4>
                       <p className="text-sm font-bold text-white leading-tight">4 similar reports nearby. High-priority cluster detected.</p>
                     </div>
                  </div>
                  <button className="mt-4 w-full bg-yellow-400 text-black border-2 border-foreground rounded-xl py-2.5 text-xs font-black uppercase tracking-widest shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-yellow-500 hover:translate-y-1 hover:shadow-none transition-all">
                     Review Similar Cases
                  </button>
                </div>

                {/* 4. ACTION PANEL */}
                <div className="pt-2">
                  <h4 className="text-[10px] font-black text-foreground/50 mb-3 uppercase tracking-widest">Execute Operations</h4>
                  
                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                     <button className="bg-white hover:bg-black hover:text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] rounded-xl py-3 text-xs font-black uppercase tracking-widest transition-all">Verify Issue</button>
                     <button className="bg-white hover:bg-black hover:text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] rounded-xl py-3 text-xs font-black uppercase tracking-widest transition-all">Mark In Progress</button>
                     <button className="col-span-2 bg-yellow-400 hover:bg-yellow-500 text-black border-2 border-foreground rounded-xl py-4 text-sm font-black uppercase tracking-widest transition-all shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none flex items-center justify-center gap-3">
                       <CheckCircle2 size={20} /> Force Resolve
                     </button>
                  </div>

                  {/* Assign Volunteers */}
                  <div className="bg-background border-t-2 border-foreground/10 pt-4 mt-2">
                    <div className="flex items-center justify-between mb-4">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground/50 flex items-center gap-2">Available Resources</h4>
                    </div>
                    <div className="space-y-3">
                      {volunteers.map((v, i) => (
                        <div key={i} className="flex items-center justify-between bg-white border-2 border-foreground p-3 rounded-xl hover:shadow-[4px_4px_0px_rgba(0,0,0,0.2)] transition-shadow">
                          <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 rounded-xl bg-primary text-white border-2 border-foreground flex items-center justify-center text-sm font-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">{v.name[0]}</div>
                            <div>
                              <p className="text-sm font-black uppercase tracking-wide">{v.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="bg-accent border border-foreground/10 px-2 py-0.5 rounded text-[10px] font-bold">{v.distance}</span>
                                <span className="text-[9px] font-black uppercase flex items-center gap-1.5"><div className={cn("w-2 h-2 rounded-full border border-foreground", v.statusColor)} /> {v.availability}</span>
                              </div>
                            </div>
                          </div>
                          <button className="text-[10px] px-4 py-2 bg-primary text-white font-black uppercase tracking-widest border-2 border-foreground rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-[1px] hover:shadow-none transition-all">Assign</button>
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
