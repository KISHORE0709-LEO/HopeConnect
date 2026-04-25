import React from "react";
import { 
  Users, Activity, Zap, Search, Filter, 
  MapPin, Clock, MessageSquare, ChevronRight, 
  Target, BarChart3, Radio, ShieldAlert, Send,
  Award, CheckCircle2, TrendingUp, Sparkles,
  ArrowRight, Star, AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/context/AuthContext";

const VolunteerDashboard = () => {
  const { currentUser } = useAuth();
  const userName = currentUser?.name?.split(' ')[0] || "Volunteer";

  const impactStats = [
    { label: "Hours Contributed", value: "124", icon: <Clock size={20} />, color: "bg-primary", text: "text-primary-foreground" },
    { label: "Tasks Completed", value: "32", icon: <CheckCircle2 size={20} />, color: "bg-yellow-400", text: "text-black" },
    { label: "Impact Score", value: "850", icon: <Activity size={20} />, color: "bg-green-500", text: "text-white" }
  ];

  const currentMissions = [
    {
      id: 1,
      title: "Distribute Emergency Water Supplies",
      urgency: "High Urgency",
      urgencyColor: "bg-red-500 text-white",
      endsIn: "4h",
      progress: 75,
      units: "750/1000 units delivered",
      status: "On Track"
    },
    {
      id: 2,
      title: "Community Garden Reforestation Phase 1",
      urgency: "On Track",
      urgencyColor: "bg-green-500 text-white",
      endsIn: "Tomorrow",
      progress: 40,
      units: "20/50 saplings planted",
      status: "In Progress"
    }
  ];

  const opportunities = [
    {
      id: 1,
      title: "Central Food Bank Dispatcher",
      distance: "2.4 miles away",
      category: ["LOGISTICS", "COORDINATION"],
      desc: "Manage incoming donations and coordinate delivery drivers for the local food bank.",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      title: "Health Outreach Data Entry",
      distance: "Remote",
      category: ["TECH SUPPORT", "HEALTHCARE"],
      desc: "Process mobile clinic records for the rural community outreach initiative. Critical for reporting.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      title: "Shelter Setup Team Lead",
      distance: "0.8 miles away",
      category: ["FIELD WORK", "EMERGENCY"],
      desc: "Leading the team for setting up temporary housing units in the downtown district.",
      image: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const recentActivity = [
    { id: 1, type: "Mission Completed", detail: "Neighborhood Cleanup", time: "2h ago", status: "completed" },
    { id: 2, type: "Hours Verified", detail: "Admin approved 4.5 hours", time: "Yesterday", status: "verified" },
    { id: 3, type: "Joined CoordinationAI", detail: "Account activated", time: "3 days ago", status: "joined" }
  ];

  return (
    <div className="min-h-screen bg-background pb-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
      
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-10 relative z-10">
        
        {/* ── Header Section ── */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 bg-primary text-primary-foreground border-2 border-foreground rounded-3xl p-8 shadow-pop relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          
          <div className="space-y-4 relative z-10">
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">
              Good Morning, <br /> {userName}
            </h1>
            <p className="text-primary-foreground/90 font-bold text-lg max-w-xl">
              You've completed <span className="text-yellow-400">4 missions</span> this week. Keep it up!
            </p>
          </div>

          <div className="flex gap-4">
             <div className="bg-card text-foreground border-2 border-foreground rounded-2xl shadow-pop p-6 flex flex-col items-center justify-center text-center">
                <div className="p-3 rounded-xl bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm mb-3">
                  <Award size={24} className="fill-current" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">Rank</p>
                <p className="text-2xl font-black">Elite Volunteer</p>
             </div>
          </div>
        </div>

        {/* ── Dashboard Grid ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Column (8 units) */}
          <div className="xl:col-span-8 space-y-8">
            
            {/* Impact Summary Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {impactStats.map((stat, i) => (
                <div key={i} className={cn(
                  "border-2 border-foreground p-6 rounded-2xl shadow-pop-sm flex flex-col justify-between hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]",
                  stat.color, stat.text
                )}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl border-2 border-foreground bg-background/20">
                      {stat.icon}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">{stat.label}</p>
                    <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* My Current Missions */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black uppercase tracking-tight">My Current Missions</h3>
                <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline flex items-center gap-1">
                  View all missions <ChevronRight size={14} />
                </button>
              </div>

              <div className="space-y-4">
                {currentMissions.map((mission) => (
                  <div key={mission.id} className="bg-background border-2 border-foreground rounded-2xl p-6 shadow-pop-sm hover:shadow-none transition-all hover:translate-x-[1px] hover:translate-y-[1px] group">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className={cn("px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]", mission.urgencyColor)}>
                            {mission.urgency}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40 flex items-center gap-1">
                            <Clock size={12} /> Ends in {mission.endsIn}
                          </span>
                        </div>
                        <h4 className="text-xl font-black uppercase leading-tight">{mission.title}</h4>
                      </div>
                      <div className="flex items-center gap-3">
                        <button className="px-6 py-2.5 bg-foreground text-background border-2 border-foreground rounded-xl text-[10px] font-black uppercase tracking-widest shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                          Update Status
                        </button>
                        <button className="p-2.5 border-2 border-foreground rounded-xl hover:bg-accent transition-colors">
                          <MoreVertical size={20} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">{mission.units}</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">{mission.progress}%</span>
                      </div>
                      <Progress value={mission.progress} className="h-4 border-2 border-foreground rounded-full overflow-hidden" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Opportunities */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-black uppercase tracking-tight">Recommended Opportunities</h3>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border-2 border-primary/40 text-primary-foreground text-[10px] font-black uppercase tracking-widest">
                  <Zap size={12} className="fill-current" /> AI MATCHED
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {opportunities.map((opp) => (
                  <div key={opp.id} className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop overflow-hidden flex flex-col group hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]">
                    <div className="h-48 relative overflow-hidden border-b-2 border-foreground">
                      <img src={opp.image} alt={opp.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100" />
                      <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm border-2 border-foreground rounded-lg text-[10px] font-black uppercase tracking-widest shadow-pop-sm">
                        {opp.distance}
                      </div>
                    </div>
                    <div className="p-6 flex-1 flex flex-col space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {opp.category.map((cat, i) => (
                          <span key={i} className="px-2 py-0.5 bg-foreground/5 text-foreground/50 border border-foreground/10 text-[9px] font-black uppercase tracking-widest rounded">
                            {cat}
                          </span>
                        ))}
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-lg font-black uppercase leading-tight">{opp.title}</h4>
                        <p className="text-sm font-bold text-foreground/50 line-clamp-2">{opp.desc}</p>
                      </div>
                      <div className="pt-4 mt-auto">
                        <button className="w-full py-3.5 bg-green-500 text-white border-2 border-foreground rounded-2xl font-black uppercase text-xs tracking-widest shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2">
                          <CheckCircle2 size={18} /> Accept Mission
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column (4 units) */}
          <div className="xl:col-span-4 space-y-8">
            
            {/* Top Contributor Badge Card */}
            <div className="bg-primary/10 border-2 border-primary/20 border-dashed rounded-3xl p-6 flex items-center gap-4 group">
              <div className="w-12 h-12 bg-primary text-primary-foreground border-2 border-foreground rounded-xl flex items-center justify-center shadow-pop-sm group-hover:rotate-12 transition-transform shrink-0">
                <Sparkles size={24} />
              </div>
              <p className="text-xs font-bold leading-relaxed">
                You are in the <span className="font-black text-primary">top 5% of local contributors</span> this month!
              </p>
            </div>

            {/* Recent Activity */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-6">
              <h3 className="text-xl font-black uppercase tracking-tight">Recent Activity</h3>
              <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-foreground/10">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex gap-4 relative z-10 items-start">
                    <div className={cn(
                      "w-3.5 h-3.5 rounded-full border-2 border-foreground shadow-pop-sm shrink-0 mt-1",
                      activity.status === "completed" ? "bg-green-500" : 
                      activity.status === "verified" ? "bg-blue-400" : "bg-primary"
                    )} />
                    <div className="space-y-0.5">
                      <p className="text-sm font-black leading-tight">{activity.type}</p>
                      <p className="text-xs font-bold text-foreground/50">{activity.detail} • {activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Insight Card */}
            <div className="bg-[#1a1c2c] text-white border-2 border-foreground rounded-[2rem] shadow-pop-lg p-8 relative overflow-hidden group">
               {/* Decorative Circle from Image 1 */}
               <div className="absolute top-1/2 right-0 w-64 h-64 bg-primary/20 rounded-full translate-x-1/4 -translate-y-1/2 blur-2xl group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
               <div className="absolute top-1/2 right-0 w-48 h-48 border-2 border-white/10 rounded-full translate-x-1/4 -translate-y-1/2 pointer-events-none" />
               
               <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
                    <Zap size={14} className="fill-current text-primary" /> Skill Insight
                  </div>
                  
                  <h3 className="text-3xl font-black tracking-tight leading-tight">
                    You're leveling up in <br />
                    <span className="text-primary-foreground">Logistics Management</span>
                  </h3>
                  
                  <p className="text-sm font-bold opacity-60 leading-relaxed max-w-md">
                    Complete 2 more missions in this category to earn the 'Local Coordinator' badge and unlock advanced missions.
                  </p>
                  
                  <div className="pt-4">
                    <button className="px-8 py-4 bg-white text-[#1a1c2c] border-2 border-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-[4px_4px_0px_rgba(var(--primary),1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                      Explore Advanced Tasks
                    </button>
                  </div>
               </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

const MoreVertical = ({ size, className }: { size?: number, className?: string }) => (
  <svg 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <circle cx="12" cy="12" r="1" />
    <circle cx="12" cy="5" r="1" />
    <circle cx="12" cy="19" r="1" />
  </svg>
);

export default VolunteerDashboard;
