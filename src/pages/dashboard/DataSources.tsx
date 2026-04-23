import React, { useState } from "react";
import {
   UploadCloud, Settings, Wifi, MessageSquare, Satellite,
   AlertTriangle, FileText, FileSpreadsheet, Image as ImageIcon,
   CheckCircle2, Loader2, XCircle, Share2, Plus, Database, Info, Zap
} from "lucide-react";
import { cn } from "@/lib/utils";

const activeConnections = [
   { name: "IoT Water Sensors", desc: "12 active telemetry hubs", sync: "Last updated: 5 mins ago", icon: <Wifi size={24} className="text-white" />, status: "Live", bg: "bg-primary border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", statusColor: "bg-green-500" },
   { name: "SMS Gateway", desc: "Region A & B reporting", sync: "Last updated: 12 mins ago", icon: <MessageSquare size={24} className="text-black" />, status: "Syncing", bg: "bg-yellow-400 border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", statusColor: "bg-yellow-500" },
   { name: "ESA Sentinel-2", desc: "Satellite API feed", sync: "Last sync failed 2h ago", icon: <Satellite size={24} className="text-white" />, status: "Error", bg: "bg-red-600 border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", statusColor: "bg-red-500" },
];

const recentActivity = [
   { name: "field_survey_v2.pdf", tag: "Survey Data", time: "2 mins ago", status: "Processing", icon: <FileText size={20} className="text-primary" />, badge: "bg-primary text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
   { name: "logistics_data.xlsx", tag: "Resource Logs", time: "1 hour ago", status: "Completed", icon: <FileSpreadsheet size={20} className="text-black" />, badge: "bg-yellow-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
   { name: "dam_inspection_01.jpg", tag: "Inspection Image", time: "Yesterday", status: "Error", icon: <ImageIcon size={20} className="text-white" />, badge: "bg-red-600 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]" },
];

export default function DataSources() {
   const [isDragging, setIsDragging] = useState(false);

   return (
      <div className="min-h-screen bg-background pb-20 pt-28 font-sans">
         <div className="max-w-[1400px] mx-auto px-6">

            {/* Header - Refined Alignment & Hierarchy */}
            <div className="mb-12">
               <div className="flex items-start gap-6">
                  <div className="w-16 h-16 bg-primary text-white border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-2xl flex items-center justify-center -rotate-3 shrink-0 mt-1">
                     <Database size={32} />
                  </div>
                  <div className="flex flex-col gap-1">
                     <h1 className="text-4xl font-black uppercase text-foreground tracking-tighter">Data Sources</h1>
                     <h2 className="text-xl font-bold text-foreground/90 leading-tight">
                        Manage how reports, files, and external systems send data to your platform.
                     </h2>
                  </div>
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
                     <p className="text-sm font-bold text-foreground/70 mb-2 max-w-sm">Upload field reports, survey data, or inspection images.</p>
                     <p className="text-xs font-black text-foreground/50 mb-8 max-w-sm border-2 border-foreground/10 px-3 py-1 bg-white rounded-lg shadow-sm">Supported: PDF, Excel, Images (Max: 50MB)</p>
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
                           <div className="flex items-start gap-4">
                              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mt-1", conn.bg)}>
                                 {conn.icon}
                              </div>
                              <div>
                                 <div className="flex items-center gap-2">
                                    <p className="font-black text-black uppercase tracking-wide text-sm">{conn.name}</p>
                                    <span className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest bg-accent border border-foreground/20 px-1.5 py-0.5 rounded shadow-sm"><div className={cn("w-1.5 h-1.5 rounded-full", conn.statusColor)} /> {conn.status}</span>
                                 </div>
                                 <p className="text-[10px] font-bold text-foreground/60 uppercase tracking-widest leading-tight mt-1">{conn.desc}</p>
                                 <p className="text-[9px] font-bold text-foreground/40 mt-1">{conn.sync}</p>
                              </div>
                           </div>
                           {conn.status === 'Error' ? (
                              <div className="bg-red-600 text-white p-1.5 rounded-lg border-2 border-foreground shrink-0 self-center">
                                 <AlertTriangle size={16} className="animate-pulse" />
                              </div>
                           ) : (
                              <button className="bg-white text-black p-1.5 rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-colors shrink-0 self-center">
                                 <Settings size={16} />
                              </button>
                           )}
                        </div>
                     ))}
                  </div>

                  <div className="mt-auto">
                     <div className="group relative">
                        <button className="w-full py-4 flex items-center justify-center gap-2 border-4 border-foreground bg-yellow-400 rounded-xl text-sm font-black uppercase text-black hover:bg-yellow-500 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                           <Plus size={20} /> Add Connector
                        </button>
                        <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black text-white text-[10px] font-bold px-2 py-1 rounded shadow-md pointer-events-none">
                           Connect APIs, Sensors, external systems
                        </div>
                     </div>
                     <p className="text-center text-[10px] font-bold text-foreground/50 mt-3 border border-foreground/10 py-1 bg-accent/20 rounded">Connect new data source (API, sensors, external systems)</p>
                  </div>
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
                                    <div className="p-2 bg-white rounded-lg border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] shrink-0">
                                       {act.icon}
                                    </div>
                                    <div>
                                       <span className="font-bold text-black block">{act.name}</span>
                                       <span className="text-[9px] font-black uppercase text-foreground/40 tracking-widest bg-white border border-foreground/10 px-1.5 py-0.5 rounded shadow-sm inline-block mt-0.5">{act.tag}</span>
                                    </div>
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

                     {/* Mini Stats & Actions */}
                     <div className="flex flex-col gap-4 mt-8">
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

                        {/* 6. TAKE ACTION UPGRADE */}
                        <div className="bg-white p-5 rounded-2xl border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col gap-3">
                           <h4 className="text-[10px] uppercase font-black text-black/50 tracking-widest mb-1">Trigger Actions based on analysis</h4>
                           <div className="flex flex-col sm:flex-row gap-3">
                              <button className="flex-1 bg-primary text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:-translate-y-[1px] hover:shadow-none transition-all text-center">Create Task</button>
                              <button className="flex-1 bg-yellow-400 text-black py-3 rounded-xl font-black text-xs uppercase tracking-widest border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-yellow-500 hover:-translate-y-[1px] hover:shadow-none transition-all text-center">Assign Team</button>
                           </div>
                           <div className="w-full flex justify-center mt-2 border-t-2 border-foreground/10 pt-3">
                              <button className="text-[10px] font-black uppercase text-foreground bg-accent px-4 py-2 rounded-lg hover:bg-black hover:text-white transition-colors">View Source Data</button>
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
