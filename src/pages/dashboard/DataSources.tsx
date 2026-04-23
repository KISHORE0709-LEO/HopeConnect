import React, { useState } from "react";
import { 
  Database, Activity, AlertTriangle, Search, Filter, Plus, Network,
  WifiOff, RotateCw, Settings, ChevronDown, CheckCircle2, Zap, 
  BarChart3, PieChart, Info, PowerOff, ShieldAlert, Cpu, Radio,
  Users, Clock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// ── Mock Data ─────────────────────────────────────────────────────────
const chartData = [
  { time: '00:00', load: 120 }, { time: '04:00', load: 300 },
  { time: '08:00', load: 850 }, { time: '12:00', load: 1200 },
  { time: '16:00', load: 940 }, { time: '20:00', load: 430 },
];

const sources = [
  { id: "SRC-001", name: "Community Mobile App", type: "User Reports", icon: <Users size={24} />, status: "Active", updated: "5 mins ago", volume: "450 reports today", desc: "The primary source of manual reports coming directly from the HopeConnect mobile application and progressive web app.", syncTime: "10:05 AM", avg: "500/day", errors: [] },
  { id: "SRC-002", name: "Zone 3 Water Sensors", type: "Sensors", icon: <Cpu size={24} />, status: "Error", updated: "2 hours ago", volume: "0 reports today", desc: "IoT sub-surface acoustic sensors deployed across Zone 3 to detect pipeline pressure drops and leaks.", syncTime: "08:15 AM", avg: "140/day", errors: ["Sensor timeout at Endpoint B", "Connection Refused"] },
  { id: "SRC-003", name: "City Traffic API", type: "API Integration", icon: <Network size={24} />, status: "Active", updated: "1 min ago", volume: "12,450 pings today", desc: "Gov-integrated REST API streaming live traffic density and road blockage markers.", syncTime: "10:08 AM", avg: "15k/day", errors: [] },
  { id: "SRC-004", name: "Legacy SMS Gateway", type: "Manual Entry", icon: <Radio size={24} />, status: "Inactive", updated: "3 days ago", volume: "0 pings today", desc: "Old SMS shortcode system for feature-phone users to report basic issues.", syncTime: "Offline", avg: "0/day", errors: ["Gateway disconnected manually"] },
];

const getStatusBadge = (s: string) => {
  switch(s) {
    case "Active": return "bg-green-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Error": return "bg-red-500 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Inactive": return "bg-gray-300 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "bg-accent border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
  }
};

const getTypeColor = (t: string) => {
  switch(t) {
    case "User Reports": return "bg-blue-300";
    case "Sensors": return "bg-purple-300";
    case "API Integration": return "bg-yellow-300";
    case "Manual Entry": return "bg-orange-300";
    default: return "bg-white";
  }
};

export default function DataSources() {
  const [selectedSource, setSelectedSource] = useState(sources[0]);

  return (
    <div className="min-h-screen bg-background pb-20 pt-28 font-sans">
      
      {/* ── Top Header Context (Neo-Brutalist) ── */}
      <div className="max-w-[1400px] mx-auto px-6 mb-8">
        <div className="bg-primary border-4 border-foreground rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 p-8 sm:px-12 object-cover">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          
          <div className="flex items-center gap-6 relative z-10 w-full">
            <div className="w-16 h-16 bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-xl flex items-center justify-center rotate-3 shrink-0">
               <Database size={32} />
            </div>
            <div className="flex-1">
              <h1 className="text-4xl font-black uppercase tracking-tighter text-white drop-shadow-md">Data Sources</h1>
              <p className="text-primary-foreground font-black mt-1 text-sm bg-black px-3 py-1 rounded-lg inline-block border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                Integrations • Sensors • APIs
              </p>
            </div>
          </div>

          <div className="flex gap-4 relative z-10 shrink-0 w-full md:w-auto">
             <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-xl border-4 border-foreground font-black uppercase shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                <Plus size={20}/> Add New Source
             </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* ── 1. TOP SUMMARY CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
           {[
             { label: "Total Sources", val: "12", icon: <Database size={28}/>, bg: "bg-blue-400" },
             { label: "Active", val: "9", icon: <Activity size={28}/>, bg: "bg-green-400" },
             { label: "Inactive", val: "2", icon: <WifiOff size={28}/>, bg: "bg-gray-300" },
             { label: "Errors", val: "1", icon: <AlertTriangle size={28}/>, bg: "bg-red-500", textWhite: true },
           ].map((stat, i) => (
             <div key={i} className={cn("border-4 border-foreground rounded-2xl p-6 flex items-center justify-between shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[10px_10px_0px_rgba(0,0,0,1)] transition-all", stat.bg, stat.textWhite ? "text-white" : "text-black")}>
                <div>
                   <h3 className="font-black text-4xl mb-1">{stat.val}</h3>
                   <p className="font-black uppercase tracking-widest text-xs opacity-80">{stat.label}</p>
                </div>
                <div className="bg-white/20 p-4 rounded-full border-2 border-foreground/20 backdrop-blur-sm">
                   {stat.icon}
                </div>
             </div>
           ))}
        </div>

        {/* ── 2-COLUMN LAYOUT ── */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* ── LEFT SECTION: ISSUES LIST & VIZ (60%) ── */}
          <div className="w-full lg:w-[60%] space-y-8">

            {/* 6. DATA VISUALIZATION */}
            <div className="bg-white border-4 border-foreground rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6">
               <div className="flex justify-between items-center mb-6 border-b-4 border-foreground pb-4">
                  <h3 className="font-black text-xl uppercase tracking-widest text-black flex items-center gap-3">
                     <BarChart3 size={24}/> Total Data Flow (24H)
                  </h3>
               </div>
               <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#000" strokeOpacity={0.1} />
                      <XAxis dataKey="time" stroke="#000" tick={{fill: '#000', fontWeight: 'bold'}} />
                      <YAxis stroke="#000" tick={{fill: '#000', fontWeight: 'bold'}} />
                      <RechartsTooltip cursor={{ stroke: '#000', strokeWidth: 2 }} contentStyle={{ backgroundColor: '#fff', border: '4px solid #000', borderRadius: '12px', fontWeight: 'bold', boxShadow: '4px 4px 0px rgba(0,0,0,1)' }} />
                      <Area type="monotone" dataKey="load" stroke="#000" strokeWidth={4} fill="#eab308" fillOpacity={1} />
                    </AreaChart>
                  </ResponsiveContainer>
               </div>
            </div>

            {/* 3. SEARCH & FILTERS & LIST */}
            <div className="bg-white border-4 border-foreground rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] p-6">
              <div className="flex flex-wrap gap-4 mb-6">
                 <div className="flex-1 relative min-w-[200px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={20} />
                    <input type="text" placeholder="Search Sources..." className="w-full pl-12 pr-4 py-3 bg-accent/20 border-2 border-foreground rounded-xl font-black focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
                 </div>
                 <button className="px-5 py-3 border-2 border-foreground rounded-xl flex items-center gap-2 font-black uppercase text-sm bg-accent hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    <Filter size={18} /> Type
                 </button>
                 <button className="px-5 py-3 border-2 border-foreground rounded-xl flex items-center gap-2 font-black uppercase text-sm bg-accent hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    <Filter size={18} /> Status
                 </button>
              </div>

              <div className="space-y-4">
                 {sources.map(src => (
                   <div 
                     key={src.id}
                     onClick={() => setSelectedSource(src)}
                     className={cn(
                       "border-2 border-foreground rounded-xl p-4 cursor-pointer transition-all flex flex-col md:flex-row gap-4 items-start md:items-center",
                       selectedSource.id === src.id ? "bg-primary text-white shadow-[0px_0px_0px_rgba(0,0,0,1)] border-black" : "bg-white text-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)]",
                     )}
                   >
                      <div className={cn("p-4 rounded-xl border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black", selectedSource.id === src.id ? "bg-white" : getTypeColor(src.type))}>
                         {src.icon}
                      </div>

                      <div className="flex-1">
                         <div className="flex flex-wrap items-center gap-3 mb-1">
                            <h4 className="font-black text-lg uppercase tracking-tight">{src.name}</h4>
                            <span className={cn("px-2.5 py-0.5 rounded-lg text-[10px] font-black uppercase", getStatusBadge(src.status))}>{src.status}</span>
                         </div>
                         <div className="flex flex-wrap gap-x-4 gap-y-2 text-[11px] font-bold uppercase tracking-wider opacity-80">
                            <span className="flex items-center gap-1.5"><Database size={14}/> {src.type}</span>
                            <span className="flex items-center gap-1.5"><RotateCw size={14}/> {src.updated}</span>
                         </div>
                      </div>

                      <div className="flex md:flex-col items-center md:items-end gap-2 w-full md:w-auto shrink-0 bg-black/5 dark:bg-white/10 p-3 rounded-xl border-2 border-transparent">
                          <span className="font-black text-sm uppercase">{src.volume}</span>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

          </div>

          {/* ── RIGHT SECTION: SOURCE DETAILS PANEL (40%) ── */}
          <div className="w-full lg:w-[40%]">
             
             {/* 7. ALERTS SECTION */}
             <div className="bg-red-500 border-4 border-foreground rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] p-5 mb-8 flex items-center justify-between gap-4 rotate-1 hover:rotate-0 transition-transform cursor-pointer">
                <div className="flex items-center gap-4 text-white">
                   <div className="bg-white p-3 rounded-xl border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                      <ShieldAlert size={24} className="text-red-600 animate-pulse" />
                   </div>
                   <div>
                     <h4 className="font-black uppercase tracking-widest text-sm">Active Incident</h4>
                     <p className="font-bold text-xs mt-1">Sensor Offline in Zone 3</p>
                   </div>
                </div>
                <button className="bg-white text-black px-4 py-2 font-black text-xs uppercase border-2 border-foreground rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-colors">
                   Fix Now
                </button>
             </div>

             {/* DETAILS PANEL */}
             <div className="bg-white border-4 border-foreground rounded-2xl shadow-[12px_12px_0px_rgba(0,0,0,1)] sticky top-6 overflow-hidden">
                <div className={cn("p-6 border-b-4 border-foreground", getTypeColor(selectedSource.type))}>
                   <div className="flex justify-between items-start mb-4">
                      <span className="bg-black text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest border-2 border-foreground shadow-[2px_2px_0px_rgba(255,255,0,0.5)]">{selectedSource.id}</span>
                      <span className={cn("px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest", getStatusBadge(selectedSource.status))}>{selectedSource.status}</span>
                   </div>
                   <h2 className="text-3xl font-black uppercase tracking-tighter text-black leading-tight mb-2">{selectedSource.name}</h2>
                   <span className="inline-flex items-center gap-2 bg-white/50 border-2 border-black px-3 py-1.5 rounded-lg text-xs font-bold text-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                     <Database size={14}/> {selectedSource.type}
                   </span>
                </div>

                <div className="p-6 space-y-6">
                   {/* Description */}
                   <div className="bg-accent/20 border-l-8 border-foreground p-4 rounded-r-xl">
                      <p className="font-bold text-sm leading-relaxed text-black/80">{selectedSource.desc}</p>
                   </div>

                   {/* Stats Grid */}
                   <div className="grid grid-cols-2 gap-4">
                      <div className="border-2 border-foreground rounded-xl p-4 bg-accent/30 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                         <p className="text-[10px] font-black uppercase text-black/50 mb-1">Last Sync</p>
                         <p className="font-black text-lg flex items-center gap-2"><Clock size={16}/> {selectedSource.syncTime}</p>
                      </div>
                      <div className="border-2 border-foreground rounded-xl p-4 bg-accent/30 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                         <p className="text-[10px] font-black uppercase text-black/50 mb-1">Daily Average</p>
                         <p className="font-black text-lg flex items-center gap-2"><Activity size={16}/> {selectedSource.avg}</p>
                      </div>
                   </div>

                   {/* Error Logs */}
                   {selectedSource.errors.length > 0 && (
                     <div className="border-4 border-red-500 rounded-xl p-4 bg-red-50">
                        <h4 className="text-red-700 font-black uppercase text-xs mb-3 flex items-center gap-2"><AlertTriangle size={16}/> Error Logs</h4>
                        <ul className="space-y-2">
                           {selectedSource.errors.map((err, i) => (
                             <li key={i} className="bg-white border-2 border-red-500 rounded-lg p-2 text-xs font-bold text-red-700 shadow-[2px_2px_0px_rgba(255,0,0,0.5)]">
                               • {err}
                             </li>
                           ))}
                        </ul>
                     </div>
                   )}

                   {/* 5. AI INSIGHTS */}
                   <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-xl p-5 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
                     <div className="absolute -right-2 -top-2 text-white/10 rotate-12"><Zap size={64}/></div>
                     <div className="flex items-start gap-4 relative z-10">
                        <div className="bg-white/20 p-2 rounded-xl border-2 border-white/30 backdrop-blur-sm text-yellow-300">
                           <Zap size={20}/>
                        </div>
                        <div>
                           <h4 className="font-black text-xs uppercase tracking-widest text-yellow-300 mb-1">AI Insight</h4>
                           <p className="font-bold text-sm text-white/90 leading-snug">
                             {selectedSource.status === "Error" ? "Sensor data has stopped entirely since 08:00 AM." : "User reports from this channel increased by 30% today."}
                           </p>
                        </div>
                     </div>
                   </div>

                   {/* Actions */}
                   <div className="pt-2">
                     <h4 className="text-[10px] font-black uppercase tracking-widest text-black/50 mb-3">Hardware / API Control</h4>
                     <div className="grid grid-cols-2 gap-3">
                        <button className="bg-white text-black border-2 border-foreground rounded-xl py-3 text-xs font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all flex justify-center items-center gap-2">
                           <Settings size={16}/> Configure
                        </button>
                        <button className="bg-white text-red-600 border-2 border-foreground rounded-xl py-3 text-xs font-black uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-red-600 hover:text-white transition-all flex justify-center items-center gap-2">
                           <PowerOff size={16}/> Disable
                        </button>
                        <button className="col-span-2 bg-yellow-400 text-black border-2 border-foreground rounded-xl py-4 text-sm font-black uppercase shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:bg-yellow-500 hover:translate-y-1 hover:shadow-none transition-all flex justify-center items-center gap-2 mt-1">
                           <RotateCw size={18}/> Force Sync Now
                        </button>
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
