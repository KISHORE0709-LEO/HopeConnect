import React, { useState } from "react";
import { 
  Search, Filter, MapPin, Clock, 
  ChevronDown, Zap, Star, Shield, 
  ArrowRight, CheckCircle2, Navigation,
  LayoutGrid, List, SlidersHorizontal,
  Info, Award, TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Opportunities = () => {
  const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');

  const categories = ["ALL", "HEALTHCARE", "LOGISTICS", "EDUCATION", "TECH", "ENVIRONMENT"];
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const featuredMission = {
    title: "Senior Mentorship & Digital Literacy",
    ngo: "Oakwood Community Garden",
    distance: "1.2 miles away",
    match: "Smart Match 98%",
    urgent: true,
    desc: "Help bridge the digital divide by coaching seniors on essential technology. Your background in software training makes you a perfect match for this mission.",
    stats: {
      duration: "4 hrs",
      schedule: "Sat Morning"
    },
    skills: ["Digital Literacy", "Teaching", "Patient Communication"],
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1000"
  };

  const otherMissions = [
    {
      id: 1,
      category: "ECO-SUSTAINABILITY",
      match: "92% Match",
      title: "Food Redistribution Driver",
      desc: "Help transport surplus food from local groceries to regional community center...",
      distance: "3.4 mi",
      image: "https://images.unsplash.com/photo-1488459711635-de2724eaa7d6?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      category: "YOUTH EDUCATION",
      match: "85% Match",
      title: "Code Mentor for Teens",
      desc: "Guide high school students through their first Python projects in a weekend workshop.",
      distance: "5.1 mi",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      category: "PUBLIC HEALTH",
      match: "79% Match",
      title: "Health Outreach Coordinator",
      desc: "Distribute information about local clinics and wellness resources at the downtown...",
      distance: "0.8 mi",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10 space-y-10">
        
        {/* ── Header & Search ── */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-black tracking-tight uppercase">Volunteer Opportunities</h1>
            <p className="text-foreground/50 font-bold max-w-xl">Curated missions matched to your unique profile.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
             <div className="relative flex-1 lg:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/30 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="Search opportunities..." 
                  className="w-full pl-12 pr-4 py-3.5 bg-card border-2 border-foreground rounded-2xl shadow-pop-sm focus:outline-none focus:shadow-none transition-all font-bold"
                />
             </div>
             
             {/* Desktop Filters */}
             <div className="hidden sm:flex items-center gap-2">
                <FilterButton label="Distance" />
                <FilterButton label="Skills" />
                <FilterButton label="Availability" />
                <button className="p-3.5 bg-foreground text-background border-2 border-foreground rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                  <SlidersHorizontal size={20} />
                </button>
             </div>
          </div>
        </div>

        {/* ── Main Content Grid ── */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          
          {/* Left Area (8 units) */}
          <div className="xl:col-span-8 space-y-8">
            
            {/* Featured Mission Card */}
            <div className="bg-card border-2 border-foreground rounded-[2.5rem] shadow-pop overflow-hidden group hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]">
              <div className="h-[400px] relative overflow-hidden border-b-2 border-foreground">
                <img src={featuredMission.image} alt={featuredMission.title} className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
                
                {/* Floating Tags */}
                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <span className="px-4 py-1.5 bg-primary/90 backdrop-blur text-primary-foreground border-2 border-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-pop-sm flex items-center gap-1.5">
                    <Zap size={14} className="fill-current" /> {featuredMission.match}
                  </span>
                  {featuredMission.urgent && (
                    <span className="px-4 py-1.5 bg-red-500 text-white border-2 border-foreground rounded-full text-[10px] font-black uppercase tracking-widest shadow-pop-sm">
                      URGENT
                    </span>
                  )}
                </div>

                <div className="absolute bottom-6 left-6 px-4 py-2 bg-white/90 backdrop-blur text-foreground border-2 border-foreground rounded-xl text-[10px] font-black uppercase tracking-widest shadow-pop-sm flex items-center gap-2">
                  <MapPin size={14} className="text-primary" /> {featuredMission.ngo} • {featuredMission.distance}
                </div>
              </div>

              <div className="p-10 space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-black uppercase tracking-tight leading-none">{featuredMission.title}</h2>
                  <p className="text-lg font-bold text-foreground/60 leading-relaxed max-w-2xl">{featuredMission.desc}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t-2 border-foreground/5">
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2 text-foreground/50 font-bold">
                       <Clock size={20} className="text-primary" />
                       <span className="text-sm">{featuredMission.stats.duration} • {featuredMission.stats.schedule}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                       {featuredMission.skills.map((skill, i) => (
                         <span key={i} className="px-3 py-1 bg-foreground/5 text-foreground/50 border-2 border-foreground/10 text-[9px] font-black uppercase tracking-widest rounded-lg">
                           {skill}
                         </span>
                       ))}
                    </div>
                  </div>

                  <button className="px-10 py-4 bg-foreground text-background border-2 border-foreground rounded-2xl font-black uppercase text-sm tracking-widest shadow-pop hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
                    Accept Mission
                  </button>
                </div>
              </div>
            </div>

            {/* Mission Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherMissions.map((mission) => (
                <div key={mission.id} className="bg-card border-2 border-foreground rounded-[2rem] shadow-pop overflow-hidden flex flex-col group hover:shadow-none transition-all hover:translate-x-[2px] hover:translate-y-[2px]">
                  <div className="h-44 relative overflow-hidden border-b-2 border-foreground">
                    <img src={mission.image} alt={mission.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <button className="px-4 py-2 bg-white text-black border-2 border-black rounded-xl font-black text-[10px] uppercase tracking-widest">
                         View Gallery
                       </button>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col space-y-4">
                    <div className="flex justify-between items-center">
                       <span className="text-[9px] font-black uppercase tracking-widest text-primary">{mission.category}</span>
                       <span className="text-[9px] font-black uppercase tracking-widest text-blue-500 flex items-center gap-1">
                          <Zap size={10} className="fill-current" /> {mission.match}
                       </span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-black uppercase leading-tight group-hover:text-primary transition-colors">{mission.title}</h4>
                      <p className="text-sm font-bold text-foreground/50 line-clamp-2 leading-relaxed">{mission.desc}</p>
                    </div>
                    <div className="pt-4 mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-[10px] font-black text-foreground/40 uppercase tracking-widest">
                        <MapPin size={12} /> {mission.distance}
                      </div>
                      <button className="px-6 py-2 bg-foreground/5 text-foreground border-2 border-foreground rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-foreground hover:text-background transition-all">
                        Accept
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Sidebar (4 units) */}
          <div className="xl:col-span-4 space-y-8">
            
            {/* Mission Map Card */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-6 space-y-6">
               <h3 className="text-xl font-black uppercase tracking-tight">Mission Map</h3>
               <div className="aspect-square bg-blue-50 border-2 border-foreground rounded-2xl overflow-hidden relative group cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" alt="Map View" className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                  
                  {/* Decorative Map Elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                     <div className="relative">
                        <div className="w-32 h-32 bg-primary/20 rounded-full animate-ping border border-primary/40" />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-4 h-4 bg-primary border-2 border-foreground rounded-full shadow-pop-sm" />
                        </div>
                     </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-4 bg-white/90 backdrop-blur-sm border-2 border-foreground rounded-xl shadow-pop-sm">
                     <p className="text-xs font-bold leading-tight">
                       <span className="font-black text-primary">4 active missions</span> within 2 miles of your current location.
                     </p>
                  </div>
               </div>
            </div>

            {/* AI Insight Card (match Skill Insight styling) */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-6 relative overflow-hidden group">
               <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
               <div className="absolute -bottom-6 -left-8 w-32 h-32 bg-yellow-300/10 rounded-full blur-2xl pointer-events-none" />

               <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-3 text-primary">
                    <Zap size={24} className="fill-current text-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest">AI Insight</span>
                  </div>

                  <h3 className="text-2xl font-black leading-tight">
                    Your impact is trending upward.
                  </h3>

                  <p className="text-sm font-bold opacity-60 leading-relaxed">
                    Accepting a mission today will complete your "Community Catalyst" achievement streak.
                  </p>

                  <div className="pt-2 relative">
                    <div className="absolute right-0 bottom-0 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                      <Award size={80} />
                    </div>
                  </div>
               </div>
            </div>

            {/* Quick Match Tooltip/Card */}
            <div className="bg-primary border-2 border-foreground rounded-3xl p-8 shadow-pop relative group cursor-pointer overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform">
                 <TrendingUp size={60} />
               </div>
               <div className="relative z-10 space-y-2">
                 <p className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/60">Ready to help?</p>
                 <h4 className="text-xl font-black text-primary-foreground uppercase leading-none">Find a Quick Match</h4>
                 <p className="text-xs font-bold text-primary-foreground/80 pt-2">Let AI find the perfect 15-min task for you right now.</p>
                 <div className="pt-4 flex justify-end">
                    <div className="w-10 h-10 bg-background text-foreground border-2 border-foreground rounded-xl flex items-center justify-center shadow-pop-sm group-hover:shadow-none group-hover:translate-x-[2px] group-hover:translate-y-[2px] transition-all">
                       <ArrowRight size={20} />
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

const FilterButton = ({ label }: { label: string }) => (
  <button className="px-5 py-3.5 bg-card border-2 border-foreground rounded-2xl shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center gap-3">
    <span className="text-[12px] font-black uppercase tracking-widest">{label}</span>
    <ChevronDown size={16} className="text-foreground/30" />
  </button>
);

export default Opportunities;
