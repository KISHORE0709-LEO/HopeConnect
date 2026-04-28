import React, { useState } from "react";
import {
  Camera, FileText, MapPin, CheckCircle2,
  Circle, Sparkles, MessageSquare, Star,
  BadgeCheck, Plus, Info
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

const MyMissions = () => {
  const [notes, setNotes] = useState("");

  const activeMissions = [
    {
      id: 1,
      title: "Community Food Delivery",
      ngo: "Metro Harvest Food Bank",
      status: "In Progress",
      statusColor: "bg-secondary text-secondary-foreground",
      progress: 65,
      icon: "🚚",
      iconBg: "bg-primary/20",
      steps: ["Started", "In Progress", "Completed"],
      currentStep: 1,
      showProof: true,
    },
    {
      id: 2,
      title: "Weekend Tutoring",
      ngo: "Eastside Community Center",
      status: "Started",
      statusColor: "bg-primary/20 text-primary-foreground",
      progress: 15,
      icon: "📚",
      iconBg: "bg-accent",
      steps: ["Started", "In Progress", "Completed"],
      currentStep: 0,
      showProof: false,
      meetingInfo: "Meeting at 10:00 AM, Room 4B",
    },
  ];

  const aiSteps = [
    "Prepare lesson plan for Tommy",
    "Log transportation expenses",
    "Confirm tomorrow's food bank shift",
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight">Active Missions</h1>
            <p className="text-sm font-bold text-foreground/50 mt-0.5">Manage and track your committed community impact tasks.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-card border-2 border-foreground rounded-xl shadow-pop-sm text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <span className="text-primary font-black">12</span> COMPLETED
            </div>
            <div className="px-4 py-2 bg-card border-2 border-foreground rounded-xl shadow-pop-sm text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <span className="text-secondary-foreground font-black">3</span> ACTIVE
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* Left — Mission Cards */}
          <div className="xl:col-span-7 space-y-5">
            {activeMissions.map((mission) => (
              <div key={mission.id} className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 space-y-5">

                {/* Mission Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${mission.iconBg} border-2 border-foreground rounded-xl flex items-center justify-center text-xl shadow-pop-sm`}>
                      {mission.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-base uppercase leading-tight">{mission.title}</h3>
                      <p className="text-xs font-bold text-foreground/50 mt-0.5">{mission.ngo}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-foreground shadow-pop-sm whitespace-nowrap ${mission.statusColor}`}>
                    • {mission.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black uppercase tracking-widest text-foreground/50">Progress</span>
                    <span className="text-xs font-black text-foreground">{mission.progress}%</span>
                  </div>
                  <Progress value={mission.progress} className="h-3 border-2 border-foreground rounded-full overflow-hidden bg-foreground/5" />
                </div>

                {/* Step Tracker */}
                <div className="grid grid-cols-3 divide-x-2 divide-foreground/10 border-2 border-foreground/10 rounded-xl overflow-hidden">
                  {mission.steps.map((step, i) => (
                    <div key={step} className="flex flex-col items-center gap-1.5 py-3 px-2">
                      <span className="text-[10px] font-black uppercase tracking-widest text-foreground/50">{step}</span>
                      {i < mission.currentStep ? (
                        <CheckCircle2 size={20} className="text-primary fill-primary/20" strokeWidth={2.5} />
                      ) : i === mission.currentStep ? (
                        <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                          <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                        </div>
                      ) : (
                        <Circle size={20} className="text-foreground/20" strokeWidth={2} />
                      )}
                    </div>
                  ))}
                </div>

                {/* Proof of Completion */}
                {mission.showProof && (
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-foreground/50 mb-3">Proof of Completion</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex flex-col items-center gap-2 py-4 border-2 border-dashed border-foreground/30 rounded-xl hover:border-primary hover:bg-primary/5 transition-all group">
                        <Camera size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors">Upload Photo</span>
                      </button>
                      <button className="flex flex-col items-center gap-2 py-4 border-2 border-dashed border-foreground/30 rounded-xl hover:border-primary hover:bg-primary/5 transition-all group">
                        <FileText size={20} className="text-foreground/40 group-hover:text-primary transition-colors" />
                        <span className="text-[11px] font-black uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors">Add Notes</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Meeting Info */}
                {mission.meetingInfo && (
                  <div className="flex items-center justify-between bg-primary/10 border-2 border-primary/20 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground/70">
                      <Info size={16} className="text-primary shrink-0" />
                      {mission.meetingInfo}
                    </div>
                    <button className="text-xs font-black uppercase tracking-widest text-primary underline underline-offset-2 hover:no-underline whitespace-nowrap ml-4">
                      View Map
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Column */}
          <div className="xl:col-span-5 space-y-5">

            {/* Next Steps AI (match Skill Insight styling) */}
            <div className="bg-card border-2 border-foreground rounded-3xl shadow-pop p-8 space-y-6 relative overflow-hidden group">
               <div className="absolute -top-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
               <div className="absolute -bottom-6 -left-8 w-32 h-32 bg-yellow-300/10 rounded-full blur-2xl pointer-events-none" />

               <div className="relative z-10 space-y-6">
                  <div className="flex items-center gap-2 text-primary">
                    <Sparkles size={16} className="fill-current text-primary" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-primary">Next Steps AI</span>
                  </div>

                  <blockquote className="bg-white/10 border border-white/10 rounded-xl p-4 text-sm font-bold italic leading-relaxed text-foreground/80">
                    "You have a tutoring session starting in 2 hours. I recommend reviewing the latest math curriculum notes before you head out."
                  </blockquote>

                  <div className="space-y-3">
                    {aiSteps.map((step, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/30 border-2 border-primary flex items-center justify-center shrink-0">
                          <CheckCircle2 size={12} className="text-primary" />
                        </div>
                        <span className="text-sm font-bold text-foreground/80">{step}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full py-3.5 bg-primary text-primary-foreground border-2 border-foreground rounded-xl font-black uppercase text-xs tracking-widest shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center gap-2">
                    <MessageSquare size={16} /> Ask Assistant
                  </button>
               </div>
            </div>

            {/* Monthly Impact */}
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40 mb-2">Monthly Impact</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-black text-primary tracking-tighter">48</span>
                    <span className="text-xs font-black uppercase tracking-widest text-foreground/50">Hours Logged</span>
                  </div>
                </div>
                <div className="w-14 h-14 bg-foreground/5 border-2 border-foreground/10 rounded-full flex items-center justify-center">
                  <Star size={24} className="text-foreground/20" />
                </div>
              </div>
              <Progress value={80} className="h-2.5 border border-foreground/20 rounded-full overflow-hidden bg-foreground/5" />
              <p className="text-xs font-bold text-foreground/50">80% of your monthly goal reached.</p>
            </div>

            {/* Mission History */}
            <div className="bg-card border-2 border-foreground rounded-2xl shadow-pop p-6 relative">
              <button className="absolute -top-3 -right-3 w-9 h-9 bg-foreground text-background border-2 border-foreground rounded-full flex items-center justify-center shadow-pop-sm hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all">
                <Plus size={18} />
              </button>
              <div className="flex flex-col items-center text-center gap-3 py-2">
                <BadgeCheck size={36} className="text-foreground/20" />
                <div>
                  <p className="font-black uppercase text-sm">Mission History</p>
                  <p className="text-xs font-bold text-foreground/50 mt-0.5">Check your legacy of impact</p>
                </div>
                <button className="mt-2 px-6 py-2.5 bg-foreground text-background border-2 border-foreground rounded-xl font-black uppercase text-xs tracking-widest shadow-pop-sm hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                  View All Completed
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MyMissions;
