import React, { useState } from "react";
import { 
  UploadCloud, Settings, Wifi, MessageSquare, Satellite,
  AlertTriangle, FileText, FileSpreadsheet, Image as ImageIcon,
  CheckCircle2, Loader2, XCircle, Share2, Plus, Database
} from "lucide-react";
import { cn } from "@/lib/utils";

const activeConnections = [
  { name: "IoT Water Sensors", desc: "Live • 12 active hubs", icon: <Wifi size={24} className="text-white"/>, status: "active", bg: "bg-primary border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
  { name: "SMS Gateway", desc: "Live • Region A & B", icon: <MessageSquare size={24} className="text-black"/>, status: "active", bg: "bg-yellow-400 border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
  { name: "ESA Sentinel-2", desc: "Re-authentication Required", icon: <Satellite size={24} className="text-white"/>, status: "error", bg: "bg-red-600 border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
];

const recentActivity = [
  { name: "field_survey_v2.pdf", time: "2 mins ago", status: "Processing", icon: <FileText size={20} className="text-primary"/>, badge: "bg-primary text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
  { name: "logistics_data.xlsx", time: "1 hour ago", status: "Completed", icon: <FileSpreadsheet size={20} className="text-black"/>, badge: "bg-yellow-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
  { name: "dam_inspection_01.jpg", time: "Yesterday", status: "Error", icon: <ImageIcon size={20} className="text-white"/>, badge: "bg-red-600 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
];

export default function DataSources() {
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-20 pt-28 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* Header - Neo Brutalist */}
        <div className="mb-8 flex items-center gap-4">
           <div className="w-14 h-14 bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-xl flex items-center justify-center -rotate-3 shrink-0">
             <Database size={28} />
           </div>
           <div>
             <h1 className="text-4xl font-black uppercase text-foreground tracking-tighter">Data Sources</h1>
             <p className="text-foreground/80 font-bold bg-accent/30 inline-block px-3 py-1 rounded-md border-2 border-foreground/20 mt-1 uppercase text-xs tracking-widest">Configure automated ingestion & uploads</p>
           </div>
        </div>

        {/* Top Row: Manual Ingestion & Active Connections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
           
           {/* Left: Manual Ingestion (Span 2) */}
           <div className="lg:col-span-2 bg-white rounded-2xl border-4 border-foreground p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-black uppercase tracking-tight text-black">Manual Ingestion</h2>
                 <div className="flex gap-2 text-[10px] font-black uppercase text-black tracking-widest">
                    <span className="bg-yellow-400 border-2 border-foreground px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]">PDF</span>
                    <span className="bg-yellow-400 border-2 border-foreground px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]">XLSX</span>
                    <span className="bg-yellow-400 border-2 border-foreground px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]">JPEG</span>
                 </div>
              </div>

              <div 
                className={cn(
                  "border-4 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center transition-all",
                  isDragging ? "border-primary bg-primary/10" : "border-foreground bg-accent/20"
                )}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => { e.preventDefault(); setIsDragging(false); }}
              >
                  <div className="w-16 h-16 bg-primary text-white border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-full flex items-center justify-center mb-6">
                     <UploadCloud size={32} />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-black mb-2">Drag and drop files here</h3>
                  <p className="text-sm font-bold text-foreground/70 mb-8 max-w-sm">Support for field reports, satellite imagery, and community surveys. Max file size: 50MB.</p>
                  <button className="bg-primary text-white font-black uppercase tracking-widest py-3 px-8 rounded-xl border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                     Browse Files
                  </button>
              </div>
           </div>

           {/* Right: Active Connections */}
           <div className="bg-white rounded-2xl border-4 border-foreground p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] flex flex-col">
              <h2 className="text-2xl font-black uppercase tracking-tight text-black mb-6">Active Connections</h2>
              
              <div className="space-y-4 mb-8 flex-1">
                {activeConnections.map((conn, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border-2 border-foreground rounded-xl bg-accent/10 hover:bg-accent/30 transition-colors shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none">
                     <div className="flex items-center gap-4">
                        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0", conn.bg)}>
                           {conn.icon}
                        </div>
                        <div>
                           <p className="font-black text-black uppercase tracking-wide text-sm">{conn.name}</p>
                           <p className="text-[10px] font-bold text-foreground/50 uppercase tracking-widest">{conn.desc}</p>
                        </div>
                     </div>
                     {conn.status === 'error' ? (
                        <div className="bg-red-600 text-white p-1.5 rounded-lg border-2 border-foreground">
                           <AlertTriangle size={16} className="animate-pulse" />
                        </div>
                     ) : (
                        <button className="bg-white text-black p-1.5 rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-colors">
                           <Settings size={16} />
                        </button>
                     )}
                  </div>
                ))}
              </div>

              <button className="w-full py-4 flex items-center justify-center gap-2 border-4 border-foreground bg-yellow-400 rounded-xl text-sm font-black uppercase text-black hover:bg-yellow-500 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                 <Plus size={20} /> Add Connector
              </button>
           </div>
        </div>

        {/* Bottom Row: Recent Activity & Intelligence Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
           {/* Left: Recent Activity */}
           <div className="bg-white rounded-2xl border-4 border-foreground p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] flex flex-col">
              <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-black uppercase tracking-tight text-black">Recent Activity</h2>
                 <button className="bg-black text-white px-4 py-2 border-2 border-foreground rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] text-[10px] uppercase font-black hover:translate-y-1 hover:shadow-none transition-all">View History</button>
              </div>

              <div className="flex-1">
                 <table className="w-full text-left text-sm border-separate border-spacing-y-3">
                    <thead>
                       <tr className="text-[10px] font-black uppercase tracking-widest text-foreground/50">
                          <th className="pb-2 font-black pl-2">Source Name</th>
                          <th className="pb-2 font-black">Uploaded</th>
                          <th className="pb-2 font-black text-right pr-2">Status</th>
                       </tr>
                    </thead>
                    <tbody>
                       {recentActivity.map((act, i) => (
                         <tr key={i} className="group bg-accent/10">
                           <td className="py-3 px-3 flex items-center gap-3 border-y-2 border-l-2 border-foreground rounded-l-xl">
                              <div className="p-2 bg-white rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                                 {act.icon}
                              </div>
                              <span className="font-bold text-black">{act.name}</span>
                           </td>
                           <td className="py-3 text-foreground/60 font-bold border-y-2 border-foreground text-xs uppercase">{act.time}</td>
                           <td className="py-3 pr-3 text-right border-y-2 border-r-2 border-foreground rounded-r-xl">
                              <span className={cn("inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest", act.badge)}>
                                 {act.status === 'Processing' && <Loader2 size={12} className="animate-spin" />}
                                 {act.status}
                              </span>
                           </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>

           {/* Right: Intelligence Preview */}
           <div className="bg-white rounded-2xl border-4 border-foreground overflow-hidden shadow-[8px_8px_0px_rgba(0,0,0,1)] flex flex-col">
              <div className="bg-primary text-white p-5 border-b-4 border-foreground flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-white text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] flex items-center justify-center shrink-0">
                    <Share2 size={20} />
                 </div>
                 <div>
                    <h3 className="font-black text-lg uppercase tracking-tight">Coordination Intelligence</h3>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/80 mt-1">Analyzing: <span className="bg-black/30 px-2 py-0.5 rounded">field_survey_v2.pdf</span></p>
                 </div>
              </div>

              <div className="p-6 bg-accent/10 flex-1">
                 
                 <div className="space-y-5 mb-8">
                    {/* Extracted Insight */}
                    <div className="bg-white p-5 rounded-2xl border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group hover:translate-x-1 transition-transform">
                       <div className="absolute left-0 top-0 bottom-0 w-3 bg-primary" />
                       <div className="flex justify-between items-center mb-3 ml-3">
                          <span className="text-[10px] font-black text-primary tracking-widest uppercase">Extracted Insight</span>
                          <span className="text-[10px] font-black text-black bg-yellow-400 border-2 border-foreground px-2 py-0.5 rounded shadow-[1px_1px_0px_rgba(0,0,0,1)]">Conf: 98%</span>
                       </div>
                       <p className="text-sm font-bold text-black ml-3">Potential infrastructure damage identified at Sector 7 bridge.</p>
                    </div>

                    {/* Urgency Detected */}
                    <div className="bg-white p-5 rounded-2xl border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group hover:translate-x-1 transition-transform">
                       <div className="absolute left-0 top-0 bottom-0 w-3 bg-red-600" />
                       <div className="flex justify-between items-center mb-3 ml-3">
                          <span className="text-[10px] font-black text-red-600 tracking-widest uppercase">Urgency Detected</span>
                          <span className="text-[10px] font-black text-black bg-yellow-400 border-2 border-foreground px-2 py-0.5 rounded shadow-[1px_1px_0px_rgba(0,0,0,1)]">Conf: 84%</span>
                       </div>
                       <p className="text-sm font-bold text-black ml-3">Needs immediate technical assessment (Structural Integrity).</p>
                    </div>
                 </div>

                 {/* Mini Stats */}
                 <div className="flex gap-5">
                    <div className="bg-white p-5 rounded-2xl flex-1 border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-none transition-all">
                       <p className="text-[10px] uppercase font-black text-black/50 tracking-widest mb-1">Entity Count</p>
                       <p className="text-4xl font-black text-black">14</p>
                    </div>
                    <div className="bg-white p-5 rounded-2xl flex-1 border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-none transition-all">
                       <p className="text-[10px] uppercase font-black text-black/50 tracking-widest mb-1">Compute Time</p>
                       <p className="text-4xl font-black text-black">1.2s</p>
                    </div>
                 </div>

              </div>
           </div>

        </div>
      </div>
    </div>
  );
}
