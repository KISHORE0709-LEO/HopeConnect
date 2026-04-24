import React from "react";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, LineChart, Line,
  AreaChart, Area
} from "recharts";
import { 
  Activity, Clock, Target, Zap, TrendingUp, 
  Download, FileText, Share2, Map as MapIcon, 
  AlertCircle, CheckCircle2, ChevronRight,
  Filter, Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

const performanceData = [
  { day: "MON", time: 1.2 },
  { day: "TUE", time: 1.8 },
  { day: "WED", time: 1.4 },
  { day: "THU", time: 2.1 },
  { day: "FRI", time: 1.6 },
  { day: "SAT", time: 2.4 },
  { day: "SUN", time: 1.9 },
];

const needsData = [
  { category: "MEDICAL ASSISTANCE", value: 1240, color: "var(--primary)" },
  { category: "FOOD SUPPLIES", value: 980, color: "var(--secondary)" },
  { category: "CLEAN WATER ACCESS", value: 720, color: "#34d399" },
  { category: "EMERGENCY SHELTER", value: 450, color: "#f87171" },
];

const OperationalInsights = () => {
  return (
    <div className="min-h-screen bg-background pb-20 relative overflow-hidden">
      {/* Tactical Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-12 relative z-10">
        
        {/* ── Intelligence Header ── */}
        <div className="flex flex-col xl:flex-row justify-between items-start gap-10">
          <div className="space-y-6 flex-1">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary text-primary-foreground border-2 border-foreground rounded-full shadow-pop-sm">
              <Activity size={18} className="animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em]">Live Intelligence Stream</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.8] max-w-2xl">
              Operational <br /> <span className="text-primary underline decoration-foreground decoration-8 underline-offset-[12px]">Intelligence</span> Hub
            </h1>
            <p className="text-foreground/70 font-bold text-xl max-w-xl leading-relaxed">
              Global humanitarian monitoring system. Real-time need detection and resource synchronization.
            </p>
          </div>

          <div className="w-full xl:w-auto flex flex-col gap-4">
            <div className="bg-card border-2 border-foreground p-6 rounded-3xl shadow-pop relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Calendar size={80} />
              </div>
              <div className="flex items-center justify-between gap-10 mb-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Select Operational Period</p>
                <div className="flex gap-2">
                  <button className="w-8 h-8 flex items-center justify-center border-2 border-foreground rounded-lg bg-background shadow-pop-sm"><ChevronRight size={16} className="rotate-180" /></button>
                  <button className="w-8 h-8 flex items-center justify-center border-2 border-foreground rounded-lg bg-background shadow-pop-sm"><ChevronRight size={16} /></button>
                </div>
              </div>
              <div className="flex gap-3">
                {["24H", "7D", "30D", "CUSTOM"].map((t, i) => (
                  <button key={t} className={cn(
                    "px-4 py-2 text-[10px] font-black border-2 border-foreground rounded-xl transition-all shadow-pop-sm active:translate-y-1 active:shadow-none",
                    i === 0 ? "bg-primary text-primary-foreground" : "bg-background text-foreground/40"
                  )}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <button className="w-full py-5 bg-secondary text-secondary-foreground border-2 border-foreground rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-3">
              <Download size={20} /> Generate Intelligence Report
            </button>
          </div>
        </div>

        {/* ── Central Intelligence Grid ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Column: Pro Intelligence Map (8 Columns) */}
          <div className="xl:col-span-8 space-y-8">
            <div className="bg-card border-2 border-foreground rounded-[2.5rem] shadow-pop overflow-hidden relative group">
              {/* Tactical Overlays */}
              <div className="absolute top-8 left-8 z-30 space-y-4">
                <div className="bg-foreground text-background p-5 rounded-2xl border-2 border-foreground shadow-pop-sm space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Active Intelligence Map</h3>
                  </div>
                  <div className="h-px bg-background/20 w-full" />
                  <div className="flex justify-between items-center gap-6">
                    <p className="text-[9px] font-bold opacity-60 uppercase tracking-widest">Global Scan</p>
                    <p className="text-[10px] font-black text-primary">LIVE • 4,281 SRC</p>
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  {[
                    { label: "Sector 3 (Risk)", val: "88%", color: "bg-red-500" },
                    { label: "District 8 (Opt)", val: "94%", color: "bg-primary" },
                    { label: "Central Hub", val: "STABLE", color: "bg-secondary" }
                  ].map(z => (
                    <div key={z.label} className="bg-background/90 backdrop-blur-md px-4 py-3 border-2 border-foreground rounded-xl shadow-pop-sm flex items-center gap-3 group/item hover:bg-background transition-colors">
                      <div className={cn("w-2 h-2 rounded-full", z.color)} />
                      <span className="text-[10px] font-black uppercase tracking-tight">{z.label}</span>
                      <div className="h-px flex-1 bg-foreground/5" />
                      <span className="text-[10px] font-black opacity-40">{z.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro SVG Heatmap Map */}
              <div className="aspect-[16/9] bg-[#fdfaf3] relative overflow-hidden">
                {/* SVG Tactical Grid & Heatmap */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 600" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="heatFilter" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="25" result="blur" />
                      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="heat" />
                    </filter>
                    <radialGradient id="gradRed">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="gradBlue">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </radialGradient>
                    <radialGradient id="gradYellow">
                      <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                    </radialGradient>
                  </defs>

                  {/* Grid System */}
                  <path d="M0 0 L1000 0 M0 100 L1000 100 M0 200 L1000 200 M0 300 L1000 300 M0 400 L1000 400 M0 500 L1000 500" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
                  <path d="M0 0 L0 600 M100 0 L100 600 M200 0 L200 600 M300 0 L300 600 M400 0 L400 600 M500 0 L500 600 M600 0 L600 600 M700 0 L700 600 M800 0 L800 600 M900 0 L900 600" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />

                  {/* Territory Sectors */}
                  <path d="M300 100 L450 100 L500 250 L350 300 Z" fill="rgba(0,0,0,0.02)" stroke="rgba(0,0,0,0.1)" strokeDasharray="5 5" />
                  <text x="350" y="150" fill="rgba(0,0,0,0.2)" fontSize="12" fontWeight="900">SECTOR ALPHA</text>
                  <path d="M600 300 L850 320 L900 500 L650 480 Z" fill="rgba(0,0,0,0.02)" stroke="rgba(0,0,0,0.1)" strokeDasharray="5 5" />
                  <text x="700" y="400" fill="rgba(0,0,0,0.2)" fontSize="12" fontWeight="900">DISTRICT GAMMA</text>

                  {/* Heatmap Blobs (Gooey Filter) */}
                  <g filter="url(#heatFilter)">
                    <circle cx="350" cy="200" r="120" fill="url(#gradRed)" />
                    <circle cx="380" cy="230" r="80" fill="url(#gradRed)" />
                    <circle cx="750" cy="400" r="150" fill="url(#gradBlue)" />
                    <circle cx="700" cy="420" r="100" fill="url(#gradBlue)" />
                    <circle cx="500" cy="350" r="100" fill="url(#gradYellow)" />
                  </g>
                </svg>

                {/* Tactical Scan Line Animation */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-20 w-full animate-scan pointer-events-none" />

                {/* Interactive Markers (HTML Overlay) */}
                <div className="absolute top-[33%] left-[35%] group/marker cursor-pointer z-40">
                  <div className="w-8 h-8 bg-red-500 rounded-full border-4 border-foreground animate-ping absolute inset-0 opacity-20" />
                  <div className="w-8 h-8 bg-red-500 rounded-full border-4 border-foreground relative z-10 shadow-pop-sm flex items-center justify-center">
                    <AlertCircle size={14} className="text-white" />
                  </div>
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-card border-2 border-foreground p-5 rounded-2xl shadow-pop opacity-0 group-hover/marker:opacity-100 transition-all pointer-events-none w-64 z-50 translate-y-4 group-hover/marker:translate-y-0">
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-[10px] font-black uppercase text-red-500 tracking-[0.2em]">Crisis Alert</p>
                      <span className="bg-red-100 text-red-700 text-[8px] font-black px-2 py-0.5 rounded border border-red-500/20">SECTOR 3</span>
                    </div>
                    <p className="text-xs font-black mb-3">Flash Flood: Residential Area</p>
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-background p-2 rounded-lg border border-foreground/5">
                        <p className="text-[8px] font-bold opacity-40 uppercase">Urgency</p>
                        <p className="text-[10px] font-black text-red-500">SEVERE</p>
                      </div>
                      <div className="bg-background p-2 rounded-lg border border-foreground/5">
                        <p className="text-[8px] font-bold opacity-40 uppercase">Radius</p>
                        <p className="text-[10px] font-black">2.4 MI</p>
                      </div>
                    </div>
                    <button className="w-full py-2 bg-foreground text-background text-[9px] font-black uppercase rounded-lg">Deploy Immediate Response</button>
                  </div>
                </div>

                <div className="absolute top-[66%] left-[75%] group/marker cursor-pointer z-40">
                  <div className="w-8 h-8 bg-primary rounded-full border-4 border-foreground animate-ping absolute inset-0 opacity-20" />
                  <div className="w-8 h-8 bg-primary rounded-full border-4 border-foreground relative z-10 shadow-pop-sm flex items-center justify-center">
                    <CheckCircle2 size={14} className="text-white" />
                  </div>
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-card border-2 border-foreground p-5 rounded-2xl shadow-pop opacity-0 group-hover/marker:opacity-100 transition-all pointer-events-none w-64 z-50 translate-y-4 group-hover/marker:translate-y-0">
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-[10px] font-black uppercase text-primary tracking-[0.2em]">Operational Opt</p>
                      <span className="bg-primary/10 text-primary text-[8px] font-black px-2 py-0.5 rounded border border-primary/20">DISTRICT 8</span>
                    </div>
                    <p className="text-xs font-black mb-3">Resource Allocation: Balanced</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-background p-2 rounded-lg border border-foreground/5">
                        <p className="text-[8px] font-bold opacity-40 uppercase">Efficiency</p>
                        <p className="text-[10px] font-black text-green-600">94.2%</p>
                      </div>
                      <div className="bg-background p-2 rounded-lg border border-foreground/5">
                        <p className="text-[8px] font-bold opacity-40 uppercase">Volunteers</p>
                        <p className="text-[10px] font-black">128 ACTIVE</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Stats Overlay */}
                <div className="absolute bottom-8 right-8 z-30">
                  <div className="bg-foreground text-background p-4 rounded-2xl border-2 border-foreground shadow-pop flex items-center gap-4">
                    <div className="flex flex-col">
                      <p className="text-[8px] font-black uppercase tracking-widest opacity-40">Global Confidence</p>
                      <p className="text-lg font-black tracking-tighter">99.8% CERTAINTY</p>
                    </div>
                    <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-foreground border-2 border-foreground">
                      <Zap size={20} className="fill-current" />
                    </div>
                  </div>
                </div>

                {/* Map Coordinates UI */}
                <div className="absolute bottom-8 left-8 z-30 flex gap-3">
                  {["LAT: 40.7128", "LNG: -74.0060", "ALT: 240M"].map(c => (
                    <div key={c} className="bg-background/80 backdrop-blur-md px-3 py-1.5 border-2 border-foreground rounded-lg text-[9px] font-black tracking-widest shadow-pop-sm">
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance Timeline (Different from standard grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black uppercase tracking-tight">Response Flux</h3>
                  <TrendingUp size={20} className="text-primary" />
                </div>
                <div className="h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData}>
                      <defs>
                        <linearGradient id="flux" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="stepAfter" dataKey="time" stroke="hsl(var(--primary))" strokeWidth={4} fill="url(#flux)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[10px] font-bold text-foreground/50 leading-relaxed">
                  Real-time synchronization flux monitoring. Peak latency recorded at 14:00 UTC during Zone Alpha deployment.
                </p>
              </div>

              <div className="bg-primary text-primary-foreground border-2 border-foreground rounded-[2rem] shadow-pop p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Target size={120} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight relative z-10">Impact Index</h3>
                <div className="flex items-center gap-6 relative z-10">
                  <div className="text-6xl font-black tracking-tighter">94.2</div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Success Rate</p>
                    <p className="text-xs font-bold bg-background/20 px-2 py-1 rounded border border-foreground/10">+2.4% GROWTH</p>
                  </div>
                </div>
                <div className="space-y-2 relative z-10">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60">
                    <span>Performance Target</span>
                    <span>95.0%</span>
                  </div>
                  <div className="h-3 bg-background/20 border-2 border-foreground rounded-full overflow-hidden">
                    <div className="h-full bg-white w-[94.2%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: AI Analysis & Radial Graph (4 Columns) */}
          <div className="xl:col-span-4 space-y-8">
            
            {/* AI Predictive Insight (Taller, different layout) */}
            <div className="bg-foreground text-background border-2 border-foreground rounded-[2.5rem] shadow-pop p-8 space-y-8 relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary border-2 border-background rounded-2xl shadow-pop-sm flex items-center justify-center rotate-3 group-hover:rotate-6 transition-transform">
                  <Zap size={24} className="fill-current text-background" />
                </div>
                <div>
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Gemini Predictive AI</h3>
                  <p className="text-lg font-black tracking-tight leading-none">Sector Analysis</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-5 bg-background/5 border-2 border-background/20 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-red-400">Flood Risk High</span>
                    <span className="opacity-40">88% PROB</span>
                  </div>
                  <p className="text-sm font-bold text-background/80 leading-relaxed italic">
                    "Sector 3 indicates critical surge patterns. Recommend pre-deployment of 5 medical units."
                  </p>
                </div>

                <div className="p-5 bg-background/5 border-2 border-background/20 rounded-2xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-green-400">Logistics Stable</span>
                    <span className="opacity-40">94% EFF</span>
                  </div>
                  <p className="text-sm font-bold text-background/80 leading-relaxed">
                    "District 8 resource allocation is optimal. Surplus capacity can be diverted."
                  </p>
                </div>
              </div>

              <button className="w-full py-4 bg-primary text-primary-foreground border-2 border-background rounded-2xl font-black uppercase text-xs tracking-widest shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                Actionize Insights
              </button>
            </div>

            {/* Redesigned Needs Graph: Circular/Radial Visual */}
            <div className="bg-card border-2 border-foreground rounded-[2.5rem] shadow-pop p-8 space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black uppercase tracking-tight">Demand Mix</h3>
                <Activity size={20} className="text-secondary" />
              </div>
              
              <div className="space-y-8">
                {needsData.map((need, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 flex-shrink-0 relative">
                      <svg className="w-full h-full -rotate-90">
                        <circle cx="24" cy="24" r="20" fill="transparent" stroke="rgba(0,0,0,0.05)" strokeWidth="4" />
                        <circle 
                          cx="24" cy="24" r="20" fill="transparent" 
                          stroke={need.color} strokeWidth="4" 
                          strokeDasharray={126}
                          strokeDashoffset={126 - (126 * (need.value / 1500))}
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[9px] font-black">{Math.round((need.value/1500)*100)}%</span>
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-foreground/50">{need.category.split(' ')[0]}</p>
                        <p className="text-[10px] font-black">{need.value.toLocaleString()}</p>
                      </div>
                      <div className="h-1 bg-muted rounded-full overflow-hidden">
                        <div className="h-full" style={{ width: `${(need.value/1500)*100}%`, backgroundColor: need.color }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-secondary text-secondary-foreground border-2 border-foreground rounded-2xl shadow-pop-sm flex items-center gap-3">
                <div className="p-2 bg-background border-2 border-foreground rounded-lg">
                  <CheckCircle2 size={16} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-tight leading-none">Resource Balance: Positive</p>
              </div>
            </div>

          </div>
        </div>

        {/* ── Visual Connectivity Footer ── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-10 border-t-2 border-foreground/10">
          <div className="flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-foreground bg-primary/20 flex items-center justify-center shadow-pop-sm overflow-hidden group">
                  <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="avatar" className="group-hover:scale-110 transition-transform" />
                </div>
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-foreground bg-secondary flex items-center justify-center text-xs font-black shadow-pop-sm relative z-10">
                +15
              </div>
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-widest">Active Coordination</p>
              <p className="text-xs font-bold text-foreground/40">15 Analysts & 481 Volunteers synced</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button className="flex items-center gap-3 px-8 py-4 bg-foreground text-background border-2 border-foreground rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
              <FileText size={18} /> Download Intelligence PDF
            </button>
            <button className="flex items-center gap-3 px-8 py-4 bg-background text-foreground border-2 border-foreground rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
              <Share2 size={18} /> Export Raw Data (CSV)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperationalInsights;
