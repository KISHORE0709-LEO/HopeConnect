import React from "react";
import { 
  Users, Activity, Zap, Search, Filter, 
  MapPin, Clock, MessageSquare, ChevronRight, 
  Target, BarChart3, Radio, ShieldAlert, Send
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { 
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue 
} from "@/components/ui/select";

const volunteers = [
  { 
    id: 1, 
    initials: "JD", 
    name: "Julian David", 
    location: "Downtown • 0.8 miles", 
    skills: ["MEDICAL L3", "TRAUMA CARE"], 
    match: 92, 
    status: "ON MISSION", 
    statusColor: "bg-orange-500",
    rating: 5
  },
  { 
    id: 2, 
    initials: "SM", 
    name: "Sarah Miller", 
    location: "Western • 2.4 miles", 
    skills: ["LOGISTICS", "DISPATCH"], 
    match: 88, 
    status: "ONLINE", 
    statusColor: "bg-green-500",
    rating: 4
  },
  { 
    id: 3, 
    initials: "RK", 
    name: "Robert K.", 
    location: "South • 12 miles", 
    skills: ["TRANSPORT"], 
    match: 45, 
    status: "OFFLINE", 
    statusColor: "bg-gray-500",
    rating: 5
  },
  { 
    id: 4, 
    initials: "AL", 
    name: "Anna Lopez", 
    location: "Downtown • 1.2 miles", 
    skills: ["HUMANITARIAN"], 
    match: 75, 
    status: "ONLINE", 
    statusColor: "bg-green-500",
    rating: 5
  },
  { 
    id: 5, 
    initials: "TB", 
    name: "Thomas B.", 
    location: "Eastern • 4.5 miles", 
    skills: ["SHELTER"], 
    match: 82, 
    status: "ONLINE", 
    statusColor: "bg-green-500",
    rating: 5
  },
  { 
    id: 6, 
    initials: "EK", 
    name: "Emily Kang", 
    location: "Western • 3.1 miles", 
    skills: ["TRANSIT"], 
    match: 89, 
    status: "ON MISSION", 
    statusColor: "bg-orange-500",
    rating: 5
  }
];

const Volunteers = () => {
  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-10 relative z-10">
        
        {/* ── Header Section ── */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8 bg-primary text-primary-foreground border-2 border-foreground rounded-3xl p-8 shadow-pop relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-background text-foreground border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-[10px] font-black uppercase tracking-widest rounded-full">
                <Activity size={14} className="text-primary" /> Operations Center
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-400 text-black border-2 border-foreground shadow-pop-sm text-[10px] font-black uppercase tracking-widest rounded-full">
                <span className="w-2 h-2 rounded-full bg-black animate-pulse" /> 4,281 Live Now
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              Volunteer <br /> Command Center
            </h1>
            <p className="text-primary-foreground/90 font-bold text-lg max-w-xl">
              Real-time resource orchestration. Monitor and deploy your force with precision.
            </p>
          </div>

          {/* AI Coordination Insight Box */}
          <div className="lg:max-w-md w-full bg-card text-foreground border-2 border-foreground rounded-2xl shadow-pop p-6 flex gap-4 items-start relative overflow-hidden group">
            <div className="p-3 rounded-xl bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm shrink-0">
              <Zap size={24} className="fill-current" />
            </div>
            <div className="space-y-3 relative z-10">
              <h3 className="font-black text-[10px] uppercase tracking-widest text-primary flex items-center gap-2">
                AI Intelligence
              </h3>
              <p className="text-sm font-black leading-relaxed">
                Critical shortage in Medical Logistics. Recommend activating 2 Level-3 volunteers.
              </p>
              <button className="w-full text-[10px] font-black uppercase tracking-widest bg-yellow-400 text-black px-4 py-2.5 rounded-lg shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all border-2 border-foreground">
                Review Strategy
              </button>
            </div>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Active Live", value: "4,281", trend: "+12%", icon: <Users size={20} />, bg: "bg-primary", text: "text-primary-foreground" },
            { label: "Skill Match", value: "94.2%", trend: "+2.1%", icon: <Target size={20} />, bg: "bg-yellow-400", text: "text-black" },
            { label: "Avg Deployment", value: "18m", trend: "-4m", icon: <Clock size={20} />, bg: "bg-primary", text: "text-primary-foreground" },
            { label: "Engagement", value: "8.9/10", trend: "", icon: <Activity size={20} />, bg: "bg-yellow-400", text: "text-black" }
          ].map((stat, i) => (
            <div key={i} className={cn(
              "border-2 border-foreground p-6 rounded-2xl shadow-pop-sm flex flex-col justify-between hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]",
              stat.bg, stat.text
            )}>
              <div className="flex items-center justify-between mb-4">
                <div className="p-2.5 rounded-xl border-2 border-foreground bg-background/20">
                  {stat.icon}
                </div>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-2">
                  <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                  {stat.trend && (
                    <span className="text-xs font-bold opacity-80">
                      {stat.trend}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Search & Filter Bar ── */}
        <div className="flex flex-col md:flex-row gap-4 items-center bg-yellow-400 border-2 border-foreground p-4 rounded-2xl shadow-pop">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={20} />
            <input 
              type="text" 
              placeholder="Search volunteers..." 
              className="w-full pl-12 pr-4 py-3 bg-background border-2 border-foreground rounded-xl font-black text-black placeholder:text-black/40 focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <Select>
              <SelectTrigger className="w-[140px] border-2 border-foreground font-bold rounded-xl shadow-pop-sm">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="downtown">Downtown</SelectItem>
                <SelectItem value="western">Western</SelectItem>
                <SelectItem value="eastern">Eastern</SelectItem>
                <SelectItem value="south">South</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[160px] border-2 border-foreground font-bold rounded-xl shadow-pop-sm">
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="mission">On Mission</SelectItem>
                <SelectItem value="offline">Offline</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-[120px] border-2 border-foreground font-bold rounded-xl shadow-pop-sm">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="l1">Level 1</SelectItem>
                <SelectItem value="l2">Level 2</SelectItem>
                <SelectItem value="l3">Level 3</SelectItem>
              </SelectContent>
            </Select>
            <button className="p-3 border-2 border-foreground rounded-xl bg-white shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
              <Filter size={20} />
            </button>
          </div>
        </div>

        {/* ── Main Content Grid ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Volunteer Cards Grid (Left Column) */}
          <div className="xl:col-span-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {volunteers.map((vol) => (
              <div key={vol.id} className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-6 space-y-6 hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px] group relative overflow-hidden">
                <div className="flex justify-between items-start gap-4">
                  <div className="w-16 h-16 bg-primary/20 border-2 border-foreground rounded-2xl flex items-center justify-center text-2xl font-black text-primary shadow-pop-sm shrink-0">
                    {vol.initials}
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-1">
                    <div className={cn(
                      "px-3 py-1 rounded-lg border-2 border-foreground text-[10px] font-black uppercase tracking-widest shadow-pop-sm",
                      vol.status === "ON MISSION" ? "bg-yellow-400 text-black" : "bg-green-500 text-white"
                    )}>
                      {vol.status}
                    </div>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Zap 
                          key={i} 
                          size={18} 
                          className={cn("fill-current drop-shadow-[1px_1px_0px_rgba(0,0,0,1)]", i < vol.rating ? "text-yellow-400" : "text-foreground/10")} 
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-2xl font-black tracking-tight uppercase leading-none">{vol.name}</h4>
                  <p className="text-sm font-bold text-foreground/50 flex items-center gap-1.5">
                    <MapPin size={14} className="text-primary" /> {vol.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {vol.skills.map((skill, i) => (
                    <span key={i} className="px-3 py-1.5 bg-primary/10 text-primary border-2 border-primary/20 text-[10px] font-black uppercase tracking-widest rounded-xl">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[12px] font-black uppercase tracking-widest text-primary">{vol.match}% Match</span>
                  </div>
                  <Progress value={vol.match} className="h-3 border-2 border-foreground/10 rounded-full overflow-hidden" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <button className="py-3 border-2 border-foreground bg-white font-black uppercase text-xs rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                    Details
                  </button>
                  <button className="py-3 border-2 border-foreground bg-foreground text-background font-black uppercase text-xs rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                    Message
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Sidebar */}
          <div className="xl:col-span-4 space-y-8">
            
            {/* Priority Broadcast */}
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop-lg p-6 space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Radio size={48} />
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-500 text-white border-2 border-foreground rounded-lg shadow-pop-sm">
                  <ShieldAlert size={20} />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">Priority Broadcast</h3>
              </div>
              <div className="space-y-4">
                <textarea 
                  placeholder="Type emergency message here..."
                  className="w-full h-40 p-4 bg-background border-2 border-foreground rounded-xl font-bold placeholder:text-foreground/20 focus:outline-none focus:ring-2 focus:ring-red-500/20 shadow-inner resize-none"
                />
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 border-2 border-foreground rounded flex items-center justify-center bg-background group-hover:bg-accent transition-colors">
                      <div className="w-2.5 h-2.5 bg-foreground scale-0 transition-transform" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Push to all mobile devices</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-5 h-5 border-2 border-foreground rounded flex items-center justify-center bg-background group-hover:bg-accent transition-colors">
                      <div className="w-2.5 h-2.5 bg-foreground scale-0 transition-transform" />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">Require Acknowledgement</span>
                  </label>
                </div>
                <button className="w-full py-4 bg-red-500 text-white border-2 border-foreground rounded-2xl shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-black uppercase tracking-widest flex items-center justify-center gap-3">
                  <Send size={20} /> Transmit Alert
                </button>
              </div>
            </div>

            {/* Regional Density */}
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-black uppercase text-xs tracking-widest text-foreground/50">Regional Density</h3>
                <span className="px-2 py-0.5 bg-primary text-primary-foreground border border-foreground/10 text-[9px] font-black uppercase tracking-widest rounded">High Density</span>
              </div>
              <div className="aspect-square bg-background border-2 border-foreground rounded-xl relative overflow-hidden group cursor-crosshair">
                <img 
                  src="https://api.placeholder.com/400x400?text=Regional+Map" 
                  alt="Regional Density Map" 
                  className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                {/* Simulated map markers */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-primary rounded-full border-2 border-foreground animate-pulse shadow-pop-sm" />
                <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-primary rounded-full border-2 border-foreground animate-pulse delay-700 shadow-pop-sm" />
                <div className="absolute bottom-1/4 right-1/3 w-3 h-3 bg-primary rounded-full border-2 border-foreground animate-pulse delay-1000 shadow-pop-sm" />
                
                <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm border-2 border-foreground p-2 rounded-lg shadow-pop-sm">
                  <p className="text-[10px] font-black uppercase tracking-widest text-center">Regional Density: High</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Volunteer Distribution ── */}
        <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tight">Volunteer Distribution by District</h3>
              <p className="text-sm font-bold text-foreground/50 mt-1">Real-time capacity and availability across zones.</p>
            </div>
            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary border border-foreground" />
                <span className="text-[10px] font-black uppercase tracking-widest">Deployed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-foreground/10 border border-foreground" />
                <span className="text-[10px] font-black uppercase tracking-widest">Available</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {[
              { district: "Downtown", deployed: 1202, total: 1500 },
              { district: "Western", deployed: 844, total: 1200 },
              { district: "South", deployed: 621, total: 1000 },
              { district: "North", deployed: 411, total: 600 }
            ].map((d, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-black uppercase tracking-widest">{d.district}</span>
                  <span className="text-xs font-bold text-foreground/50">{d.deployed.toLocaleString()}</span>
                </div>
                <div className="h-6 bg-foreground/10 border-2 border-foreground rounded-lg overflow-hidden relative group">
                  <div 
                    className="h-full bg-primary border-r-2 border-foreground transition-all duration-1000 ease-out"
                    style={{ width: `${(d.deployed / d.total) * 100}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-end px-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-black uppercase tracking-widest">Capacity: {Math.round((d.deployed/d.total)*100)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sticky Batch Footer ── */}
      <div className="fixed bottom-0 left-0 w-full bg-card border-t-4 border-foreground p-4 z-50 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.2)]">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-8">
            <div className="space-y-1">
              <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">Optimal Radius</p>
              <p className="text-sm font-black uppercase">5.2 miles (Eastern)</p>
            </div>
            <div className="space-y-1">
              <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">Success Probability</p>
              <p className="text-sm font-black text-green-600 uppercase">98.4%</p>
            </div>
          </div>
          <button className="w-full md:w-auto px-10 py-4 bg-primary text-primary-foreground border-2 border-foreground rounded-xl shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-black uppercase tracking-widest flex items-center justify-center gap-3">
            Confirm AI Batch Deployment <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Volunteers;


