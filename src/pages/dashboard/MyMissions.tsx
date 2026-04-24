import React from "react";
import { 
  Target, Clock, CheckCircle2, Award, 
  ChevronRight, Calendar, MapPin, 
  Download, Sparkles, Zap, ShieldCheck,
  TrendingUp, Star, MoreVertical
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const MyMissions = () => {
  const activeMissions = [
    {
      id: 1,
      title: "Senior Mentorship & Digital Literacy",
      ngo: "Oakwood Community Garden",
      deadline: "2 days left",
      progress: 45,
      tasks: "2 of 5 modules completed",
      urgency: "ON TRACK",
      color: "bg-blue-400"
    },
    {
      id: 2,
      title: "Food Redistribution Driver",
      ngo: "Central Food Bank",
      deadline: "Starts in 4h",
      progress: 0,
      tasks: "Awaiting dispatch instructions",
      urgency: "UPCOMING",
      color: "bg-yellow-400"
    }
  ];

  const completedMissions = [
    {
      id: 1,
      title: "Neighborhood Cleanup Drive",
      ngo: "Green Earth NGO",
      date: "Oct 12, 2023",
      hours: "4.5 hrs",
      status: "VERIFIED",
      certificate: true
    },
    {
      id: 2,
      title: "Emergency Water Distribution",
      ngo: "Red Cross Local",
      date: "Sep 28, 2023",
      hours: "6.0 hrs",
      status: "VERIFIED",
      certificate: true
    },
    {
      id: 3,
      title: "Back-to-School Supply Sort",
      ngo: "United Way",
      date: "Aug 15, 2023",
      hours: "3.5 hrs",
      status: "VERIFIED",
      certificate: false
    }
  ];

  const badges = [
    { name: "Top Contributor", icon: <Award className="text-yellow-500" />, level: "Gold" },
    { name: "Crisis Responder", icon: <ShieldCheck className="text-red-500" />, level: "Elite" },
    { name: "Community Pillar", icon: <Star className="text-blue-500" />, level: "Silver" }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-12">
        
        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight uppercase">My Missions</h1>
            <p className="text-foreground/50 font-bold max-w-xl">Track your active assignments and celebrate your achievements.</p>
          </div>

          <div className="flex items-center gap-4 bg-primary/10 border-2 border-primary/20 rounded-2xl p-4">
             <div className="w-12 h-12 bg-primary text-primary-foreground border-2 border-foreground rounded-xl flex items-center justify-center shadow-pop-sm">
                <TrendingUp size={24} />
             </div>
             <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">Monthly Goal</p>
                <p className="text-lg font-black text-foreground">85% Complete</p>
             </div>
          </div>
        </div>

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Active Missions (8 units) */}
          <div className="xl:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black uppercase tracking-tight">Active Assignments</h3>
              <span className="px-3 py-1 bg-green-100 text-green-700 border-2 border-green-500 rounded-full text-[10px] font-black uppercase tracking-widest">
                {activeMissions.length} ACTIVE
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {activeMissions.map((mission) => (
                <div key={mission.id} className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop p-8 group hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]">
                   <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                      <div className="space-y-3">
                         <div className="flex items-center gap-3">
                            <span className={cn("px-3 py-1 border-2 border-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-pop-sm", mission.color)}>
                               {mission.urgency}
                            </span>
                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40 flex items-center gap-1.5">
                               <Clock size={14} /> {mission.deadline}
                            </span>
                         </div>
                         <h4 className="text-2xl font-black uppercase leading-tight group-hover:text-primary transition-colors">{mission.title}</h4>
                         <p className="text-sm font-bold text-foreground/50 flex items-center gap-2">
                            <MapPin size={14} className="text-primary" /> {mission.ngo}
                         </p>
                      </div>
                      
                      <div className="flex items-center gap-3 w-full md:w-auto">
                         <button className="flex-1 md:flex-none px-6 py-3 bg-foreground text-background border-2 border-foreground rounded-xl font-black uppercase text-xs tracking-widest shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                           Update Status
                         </button>
                         <button className="p-3 border-2 border-foreground rounded-xl hover:bg-accent transition-colors">
                           <MoreVertical size={20} />
                         </button>
                      </div>
                   </div>

                   <div className="space-y-4 pt-6 border-t-2 border-foreground/5">
                      <div className="flex justify-between items-end">
                        <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">{mission.tasks}</span>
                        <span className="text-[12px] font-black uppercase tracking-widest text-primary">{mission.progress}% COMPLETE</span>
                      </div>
                      <Progress value={mission.progress} className="h-4 border-2 border-foreground rounded-full overflow-hidden bg-foreground/5" />
                   </div>
                </div>
              ))}
            </div>

            {/* Completed Missions History */}
            <div className="space-y-6 pt-6">
               <h3 className="text-2xl font-black uppercase tracking-tight">Mission History</h3>
               <div className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop overflow-hidden">
                  <div className="divide-y-2 divide-foreground/10">
                     {completedMissions.map((mission) => (
                        <div key={mission.id} className="p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-accent/30 transition-colors">
                           <div className="flex items-center gap-6 w-full sm:w-auto">
                              <div className="w-12 h-12 bg-green-50 text-green-600 border-2 border-green-500 rounded-xl flex items-center justify-center shrink-0">
                                 <CheckCircle2 size={24} />
                              </div>
                              <div>
                                 <h5 className="font-black uppercase text-sm leading-tight">{mission.title}</h5>
                                 <p className="text-xs font-bold text-foreground/40">{mission.ngo} • {mission.date}</p>
                              </div>
                           </div>

                           <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-end">
                              <div className="text-right">
                                 <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Total Hours</p>
                                 <p className="text-sm font-black text-foreground">{mission.hours}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                 {mission.certificate ? (
                                    <button className="p-2.5 bg-primary/10 text-primary border-2 border-primary/40 rounded-xl hover:bg-primary hover:text-primary-foreground transition-all group" title="Download Certificate">
                                       <Download size={18} />
                                    </button>
                                 ) : (
                                    <div className="p-2.5 bg-foreground/5 text-foreground/20 border-2 border-foreground/5 rounded-xl cursor-not-allowed">
                                       <Download size={18} />
                                    </div>
                                 )}
                                 <button className="p-2.5 border-2 border-foreground rounded-xl hover:bg-foreground hover:text-background transition-all">
                                    <ChevronRight size={18} />
                                 </button>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
                  <button className="w-full py-4 bg-foreground/5 text-foreground font-black uppercase text-xs tracking-widest border-t-2 border-foreground/10 hover:bg-foreground/10 transition-colors">
                     Load More History
                  </button>
               </div>
            </div>
          </div>

          {/* Right Column (4 units) */}
          <div className="xl:col-span-4 space-y-10">
            
            {/* Achievement Badges */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-8">
               <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black uppercase tracking-tight">Achievements</h3>
                  <Sparkles size={20} className="text-yellow-500" />
               </div>

               <div className="space-y-6">
                  {badges.map((badge, i) => (
                     <div key={i} className="flex items-center gap-4 p-4 border-2 border-foreground/10 rounded-2xl group hover:border-primary transition-all cursor-pointer">
                        <div className="w-14 h-14 bg-background border-2 border-foreground rounded-full flex items-center justify-center shadow-pop-sm group-hover:rotate-12 transition-transform">
                           {badge.icon}
                        </div>
                        <div>
                           <p className="font-black uppercase text-sm leading-tight">{badge.name}</p>
                           <p className="text-xs font-bold text-foreground/40">{badge.level} Badge</p>
                        </div>
                        <div className="ml-auto">
                           <ChevronRight size={16} className="text-foreground/20 group-hover:text-primary" />
                        </div>
                     </div>
                  ))}
               </div>

               <button className="w-full py-4 bg-primary text-primary-foreground border-2 border-foreground rounded-2xl font-black uppercase text-xs tracking-widest shadow-pop hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                  View All Awards
               </button>
            </div>

            {/* AI Career Path */}
            <div className="bg-[#1a1c2c] text-white border-2 border-foreground rounded-3xl shadow-pop p-8 relative overflow-hidden group">
               <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Zap size={20} className="fill-current" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Career Path</span>
                  </div>
                  
                  <h3 className="text-2xl font-black leading-tight uppercase tracking-tight">
                    On your way to <br />
                    <span className="text-primary-foreground italic">Lead Coordinator</span>
                  </h3>
                  
                  <p className="text-sm font-bold opacity-60 leading-relaxed">
                    You've mastered Logistics. Next, complete 3 Team Lead missions to unlock senior coordinator privileges.
                  </p>
                  
                  <div className="pt-4 flex justify-between items-center">
                    <div className="flex -space-x-2">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-8 h-8 rounded-full border-2 border-foreground bg-primary/20 flex items-center justify-center text-[10px] font-black">
                            {i}
                         </div>
                       ))}
                    </div>
                    <button className="text-xs font-black uppercase tracking-widest text-primary hover:underline">
                       Learn More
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

export default MyMissions;
