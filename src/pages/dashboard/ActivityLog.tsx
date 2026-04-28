import React from "react";
import { 
  History, Clock, CheckCircle2, TrendingUp, 
  Filter, Download, ChevronRight, Activity,
  Zap, Calendar, MapPin, UserPlus, FileCheck,
  ShieldCheck, ArrowUpRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const ActivityLog = () => {
  const stats = [
    { label: "Total Hours", value: "124.5", icon: <Clock size={24} />, color: "bg-primary" },
    { label: "Verified Missions", value: "32", icon: <FileCheck size={24} />, color: "bg-green-500" },
    { label: "Impact Score", value: "850", icon: <TrendingUp size={24} />, color: "bg-yellow-400" }
  ];

  const activities = [
    {
      id: 1,
      type: "MISSION COMPLETED",
      title: "Neighborhood Cleanup Drive",
      detail: "Green Earth NGO • Verified by Sarah M.",
      time: "2h ago",
      icon: <CheckCircle2 className="text-green-600" />,
      status: "verified"
    },
    {
      id: 2,
      type: "HOURS SUBMITTED",
      title: "Senior Mentorship - Session 2",
      detail: "2.5 hours pending approval",
      time: "6h ago",
      icon: <Clock className="text-yellow-600" />,
      status: "pending"
    },
    {
      id: 3,
      type: "BADGE EARNED",
      title: "Top Contributor - Gold Level",
      detail: "Unlocked after completing 30 missions",
      time: "Yesterday",
      icon: <Zap className="text-primary" />,
      status: "achievement"
    },
    {
      id: 4,
      type: "MISSION ACCEPTED",
      title: "Food Redistribution Driver",
      detail: "Deployment scheduled for tomorrow at 9:00 AM",
      time: "2 days ago",
      icon: <ArrowUpRight className="text-blue-600" />,
      status: "info"
    },
    {
      id: 5,
      type: "ACCOUNT UPDATED",
      title: "Skills Profile Refined",
      detail: "Added 'Logistics Management' to skills",
      time: "3 days ago",
      icon: <ShieldCheck className="text-foreground/50" />,
      status: "neutral"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-12">
        
        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight uppercase">Activity Log</h1>
            <p className="text-foreground/50 font-bold max-w-xl">A complete record of your contributions and impact milestones.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
             <button className="px-6 py-3.5 bg-card border-2 border-foreground rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-black uppercase text-xs tracking-widest flex items-center gap-2">
                <Filter size={18} /> Filter Log
             </button>
             <button className="px-6 py-3.5 bg-foreground text-background border-2 border-foreground rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all font-black uppercase text-xs tracking-widest flex items-center gap-2">
                <Download size={18} /> Export Data
             </button>
          </div>
        </div>

        {/* ── Impact Stats ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className={cn(
              "border-2 border-foreground p-8 rounded-[2rem] shadow-pop flex items-center gap-6 group hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]",
              stat.color === "bg-primary" ? "bg-primary text-primary-foreground" : "bg-card text-foreground"
            )}>
              <div className={cn(
                "w-16 h-16 rounded-2xl border-2 border-foreground flex items-center justify-center shadow-pop-sm shrink-0",
                stat.color === "bg-primary" ? "bg-white/20" : "bg-background"
              )}>
                {stat.icon}
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">{stat.label}</p>
                <p className="text-4xl font-black tracking-tight">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Activity Timeline ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Main Log (8 units) */}
          <div className="xl:col-span-8 space-y-8">
            <h3 className="text-2xl font-black uppercase tracking-tight">Full History</h3>
            
            <div className="relative space-y-4 before:absolute before:left-[35px] before:top-8 before:bottom-8 before:w-[3px] before:bg-foreground/5">
              {activities.map((activity) => (
                <div key={activity.id} className="relative z-10 flex gap-8 items-start group">
                   <div className="w-[70px] h-[70px] bg-background border-2 border-foreground rounded-2xl shadow-pop-sm flex items-center justify-center shrink-0 group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                      {activity.icon}
                   </div>
                   
                   <div className="flex-1 bg-card border-2 border-foreground rounded-[1.5rem] shadow-pop-sm p-6 group-hover:shadow-none transition-all group-hover:translate-x-[1px] group-hover:translate-y-[1px]">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                         <span className={cn(
                           "text-[10px] font-black uppercase tracking-widest",
                           activity.status === "verified" ? "text-green-600" :
                           activity.status === "pending" ? "text-yellow-600" :
                           activity.status === "achievement" ? "text-primary" : "text-foreground/40"
                         )}>
                            {activity.type}
                         </span>
                         <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest flex items-center gap-1.5">
                            <Calendar size={12} /> {activity.time}
                         </span>
                      </div>
                      <h4 className="text-lg font-black uppercase leading-tight mb-1">{activity.title}</h4>
                      <p className="text-sm font-bold text-foreground/50">{activity.detail}</p>
                   </div>
                </div>
              ))}
            </div>

            <button className="w-full py-6 bg-card border-2 border-foreground border-dashed rounded-[2rem] font-black uppercase text-xs tracking-widest text-foreground/40 hover:bg-accent/30 hover:border-solid transition-all">
              See Older Activities
            </button>
          </div>

          {/* Right Sidebar (4 units) - Monthly Summary */}
          <div className="xl:col-span-4 space-y-10">
            
            {/* Monthly Recap */}
            <div className="bg-card text-foreground border-2 border-foreground rounded-[2rem] shadow-pop p-4 sm:p-6 lg:p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 w-20 h-20 bg-primary/8 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <TrendingUp size={20} className="text-primary" />
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight">Monthly Recap</h3>
                  </div>
                  <button className="text-xs font-black uppercase tracking-widest text-primary/80">Details</button>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-background/5">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <History size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-black">12</p>
                      <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest opacity-70">Missions</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-background/5">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Clock size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-black">48.0</p>
                      <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest opacity-70">Hours Verified</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-background/5">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <CheckCircle2 size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl sm:text-3xl font-black text-primary">94%</p>
                      <p className="text-[10px] sm:text-xs font-black uppercase tracking-widest opacity-70">Efficiency</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-sm sm:text-[13px] text-foreground/70 leading-relaxed">
                    You&apos;ve contributed <span className="font-black">15% more hours</span> this month compared to September. You&apos;re making a real difference!
                  </p>
                </div>
              </div>
            </div>

            {/* Achievement Preview */}
            <div className="bg-primary border-2 border-foreground rounded-[2rem] shadow-pop p-8 space-y-6 group cursor-pointer relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                 <ShieldCheck size={100} />
               </div>
               <div className="relative z-10 space-y-4">
                  <span className="px-3 py-1 bg-white/20 border border-white/40 rounded-full text-[10px] font-black uppercase tracking-widest text-white">Next Milestone</span>
                  <h4 className="text-2xl font-black text-white uppercase leading-tight">Master Responder</h4>
                  <p className="text-sm font-bold text-white/80">Only 4 more emergency response missions until you earn this elite badge.</p>
                  <div className="pt-4">
                     <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden border-2 border-black/10">
                        <div className="h-full bg-white w-3/4 rounded-full" />
                     </div>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityLog;
