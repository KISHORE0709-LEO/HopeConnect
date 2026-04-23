import React, { useState } from "react";
import { 
  Plus, Users, ClipboardList, Clock, CheckCircle2, 
  AlertCircle, Zap, MoreVertical, Search, Filter, 
  UserPlus, BarChart3, ArrowRight, Target, 
  ShieldAlert, Sparkles, MapPin, Calendar,
  TrendingUp, Info
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ── Mock Data ─────────────────────────────────────────────────────────
const summaryStats = [
  { label: "Total Tasks", count: 42, icon: <ClipboardList />, color: "bg-blue-500" },
  { label: "Unassigned", count: 12, icon: <AlertCircle />, color: "bg-red-500" },
  { label: "In Progress", count: 18, icon: <Clock />, color: "bg-yellow-500" },
  { label: "Active Volunteers", count: 156, icon: <Users />, color: "bg-green-500" },
];

const unassignedTasks = [
  {
    id: "TASK-101",
    title: "Flood Relief Distribution",
    desc: "Distribute food packs and medical supplies to Zone 4 residents affected by flash floods.",
    tags: ["Heavy Lifting", "Disaster Relief"],
    priority: "Critical",
    requiredVolunteers: "0/10",
    progress: 0,
    sla: "10 hours ago",
    aiSuggestion: "Recommended team size: 10 volunteers"
  },
  {
    id: "TASK-102",
    title: "Infrastructure Assessment",
    desc: "Evaluate the stability of the community center after recent seismic activity.",
    tags: ["Technical", "Safety"],
    priority: "High",
    requiredVolunteers: "0/3",
    progress: 0,
    sla: "2 hours ago",
    aiSuggestion: "Suggest structural engineers for this task"
  },
  {
    id: "TASK-105",
    title: "Education Material Transport",
    desc: "Move 500 books from central warehouse to community schools.",
    tags: ["Logistics"],
    priority: "Medium",
    requiredVolunteers: "2/5",
    progress: 40,
    sla: "5 hours ago",
    aiSuggestion: "Similar tasks required 2 days to complete"
  }
];

const inProgressTasks = [
  {
    id: "TASK-098",
    title: "Water Filtration Setup",
    desc: "Installing 3 new community water filtration units in the North District.",
    priority: "High",
    progress: 65,
    volunteers: [
      { name: "Rahul S.", avatar: "" },
      { name: "Priya K.", avatar: "" },
      { name: "Amit B.", avatar: "" },
      { name: "Sneh L.", avatar: "" }
    ],
    volunteerCount: "8/10",
    aiInsight: "Resource utilization is 92% efficient based on similar tasks.",
    aiSuggestion: "Suggested priority: High"
  },
  {
    id: "TASK-095",
    title: "Old Age Home Support",
    desc: "Weekend visit for basic health checkups and garden maintenance.",
    priority: "Medium",
    progress: 30,
    volunteers: [
      { name: "John D.", avatar: "" },
      { name: "Sarah M.", avatar: "" }
    ],
    volunteerCount: "12/20",
    aiInsight: "Predicted completion in 48 hours with current staff.",
    aiSuggestion: "Increase team size by 3 to finish 12h earlier"
  }
];

const potentialVolunteers = [
  { name: "Rahul Sharma", distance: "0.5 km", skills: ["Medical", "Languages"], available: true },
  { name: "Priya Singh", distance: "1.2 km", skills: ["Logistics", "Driver"], available: true },
  { name: "Amit Patel", distance: "2.1 km", skills: ["Tech", "Organization"], available: true },
  { name: "Sneha Reddy", distance: "0.8 km", skills: ["First Aid", "Cooking"], available: true },
  { name: "Vikram Malhotra", distance: "3.5 km", skills: ["Structural Engineering"], available: false },
];

// ── Helpers ───────────────────────────────────────────────────────────
const getPriorityStyles = (priority: string) => {
  switch (priority) {
    case "Critical": return "bg-red-600 text-white border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "High": return "bg-orange-500 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    case "Medium": return "bg-yellow-400 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
    default: return "bg-blue-300 text-black border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]";
  }
};

const TaskManagement = () => {
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<any>(null);

  const handleAssignClick = (task: any) => {
    setSelectedTask(task);
    setIsAssignModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-20 pt-28">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* 1. HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter text-foreground mb-2">Task Management</h1>
            <p className="text-foreground/70 font-bold flex items-center gap-2">
              <Sparkles className="text-primary" size={18} />
              AI verified community issues ready for action.
            </p>
          </div>
          <button className="bg-primary text-white border-4 border-foreground shadow-[6px_6px_0px_rgba(0,0,0,1)] px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
            <Plus size={24} /> Create New Task
          </button>
        </div>

        {/* 2. SUMMARY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {summaryStats.map((stat, idx) => (
            <div key={idx} className="bg-white border-4 border-foreground p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] flex items-center gap-5">
              <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] text-white", stat.color)}>
                {React.cloneElement(stat.icon as React.ReactElement, { size: 32 })}
              </div>
              <div>
                <p className="text-4xl font-black leading-none mb-1">{stat.count}</p>
                <p className="text-xs font-black uppercase tracking-widest text-foreground/50">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 3. TASK COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12 text-black">
          
          {/* A. UNASSIGNED TASKS */}
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <AlertCircle className="text-red-500" /> Unassigned Tasks
                <span className="bg-black text-white text-[10px] px-2 py-1 rounded border-2 border-foreground">{unassignedTasks.length}</span>
              </h2>
              <button className="text-xs font-black uppercase tracking-widest flex items-center gap-1 hover:text-primary transition-colors">
                View All <ArrowRight size={14} />
              </button>
            </div>
            
            {unassignedTasks.map((task) => (
              <div key={task.id} className={cn(
                "bg-white border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] relative group hover:-translate-y-1 transition-all",
                task.priority === "Critical" && "border-red-600"
              )}>
                <div className="flex justify-between items-start mb-4">
                  <span className={cn("px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest", getPriorityStyles(task.priority))}>
                    {task.priority}
                  </span>
                  <button className="text-foreground/40 hover:text-foreground transition-colors"><MoreVertical size={20} /></button>
                </div>
                
                <h3 className="text-xl font-black mb-2 uppercase leading-tight">{task.title}</h3>
                <p className="text-sm font-bold text-foreground/70 mb-4 line-clamp-2">{task.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {task.tags.map(tag => (
                    <span key={tag} className="bg-accent border-2 border-foreground px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Users size={14} className="text-primary"/> Volunteers Required</span>
                    <span className="text-primary">{task.requiredVolunteers}</span>
                  </div>
                  <Progress value={task.progress} className="h-3 border-2 border-foreground rounded-full bg-accent" />
                </div>

                {/* AI Suggestion Box */}
                <div className="bg-primary/5 border-2 border-dashed border-primary/50 p-4 rounded-xl mb-6 flex gap-4 items-center">
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <Zap size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">AI Suggestion</p>
                    <p className="text-xs font-bold">{task.aiSuggestion}</p>
                  </div>
                  <button className="ml-auto bg-white border-2 border-foreground text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all whitespace-nowrap">
                    Apply
                  </button>
                </div>

                <div className="flex items-center justify-between border-t-2 border-foreground/5 pt-4">
                  <span className="text-[10px] font-black uppercase text-foreground/40 flex items-center gap-2">
                    <Clock size={14} /> Pending for {task.sla}
                  </span>
                  <button 
                    onClick={() => handleAssignClick(task)}
                    className="bg-yellow-400 text-black border-2 border-foreground px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all"
                  >
                    Assign Team
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* B. IN PROGRESS TASKS */}
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <Clock className="text-yellow-500" /> In Progress
                <span className="bg-black text-white text-[10px] px-2 py-1 rounded border-2 border-foreground">{inProgressTasks.length}</span>
              </h2>
            </div>

            {inProgressTasks.map((task) => (
              <div key={task.id} className="bg-white border-4 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-between items-start mb-4">
                  <span className={cn("px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest", getPriorityStyles(task.priority))}>
                    {task.priority}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-3">
                      {task.volunteers.map((v, i) => (
                        <Avatar key={i} className="border-2 border-foreground w-8 h-8">
                          <AvatarImage src={v.avatar} />
                          <AvatarFallback className="bg-primary text-white text-[10px] font-black">{v.name[0]}</AvatarFallback>
                        </Avatar>
                      ))}
                      <div className="w-8 h-8 rounded-full bg-accent border-2 border-foreground flex items-center justify-center text-[10px] font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] relative z-10">+4</div>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-black mb-2 uppercase leading-tight">{task.title}</h3>
                
                <div className="mb-6">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest mb-2">
                    <span>Task Flow Progress</span>
                    <span className="text-primary">{task.progress}%</span>
                  </div>
                  <Progress value={task.progress} className="h-4 border-2 border-foreground rounded-full bg-accent" />
                  <div className="flex justify-between text-[8px] font-black uppercase mt-2 opacity-50">
                    <span>Unassigned</span>
                    <span>Assigned</span>
                    <span className="text-primary opacity-100">In Progress</span>
                    <span>Completed</span>
                  </div>
                </div>

                {/* AI Insight Section */}
                <div className="bg-primary text-white border-2 border-foreground p-4 rounded-xl mb-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-20">
                    <Target size={40} />
                  </div>
                  <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-yellow-300 flex items-center gap-2">
                    <Sparkles size={14} /> AI Intelligence
                  </p>
                  <p className="text-xs font-bold leading-tight">{task.aiInsight}</p>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-white border-2 border-foreground py-2 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">Update Log</button>
                  <button className="flex-1 bg-white border-2 border-foreground py-2 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">View Details</button>
                </div>
              </div>
            ))}

            {/* Smart Suggestions Feed */}
            <div className="bg-yellow-400 border-4 border-foreground p-6 rounded-2xl shadow-[8px_8px_0px_rgba(0,0,0,1)] mt-10">
              <h4 className="text-lg font-black uppercase tracking-tight mb-4 flex items-center gap-2">
                <Zap size={20} /> AI Ops Center
              </h4>
              <div className="space-y-4">
                <div className="bg-white border-2 border-foreground p-4 rounded-xl flex justify-between items-center">
                  <p className="text-xs font-bold italic line-clamp-1">"Resource bottleneck detected in Zone 4..."</p>
                  <button className="bg-black text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg border-2 border-foreground">Resolve</button>
                </div>
                <div className="bg-white border-2 border-foreground p-4 rounded-xl flex justify-between items-center">
                  <p className="text-xs font-bold italic line-clamp-1">"Team Echo is 15% faster today. Replicate?"</p>
                  <button className="bg-black text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg border-2 border-foreground">Review</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4. ISSUE → TASK CONVERSION (Bottom Section) */}
        <div className="bg-primary border-4 border-foreground rounded-3xl p-10 shadow-[12px_12px_0px_rgba(0,0,0,1)] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Convert Issues to Impact</h2>
              <p className="text-xl font-bold opacity-90 max-w-xl">Need to convert a community reported issue into an actionable task? Let AI help you triage.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-yellow-400 text-black border-4 border-foreground px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                Launch Task Creator
              </button>
              <button className="bg-white text-black border-4 border-foreground px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all">
                View AI Suggestions
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 5. VOLUNTEER ASSIGNMENT MODAL (Core Feature) */}
      <Dialog open={isAssignModalOpen} onOpenChange={setIsAssignModalOpen}>
        <DialogContent className="max-w-2xl bg-white border-4 border-foreground rounded-3xl shadow-[12px_12px_0px_rgba(0,0,0,1)] p-0 overflow-hidden">
          <DialogHeader className="p-8 bg-yellow-400 border-b-4 border-foreground">
            <DialogTitle className="text-3xl font-black uppercase tracking-tight text-black">Assign Team to Task</DialogTitle>
            <DialogDescription className="text-black font-bold text-lg opacity-80">
              {selectedTask?.title} • {selectedTask?.id}
            </DialogDescription>
          </DialogHeader>
          
          <div className="p-8">
            <div className="relative mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/50" size={20} />
              <input 
                type="text" 
                placeholder="Search volunteers by name, skill, or distance..."
                className="w-full pl-12 pr-4 py-4 bg-accent border-2 border-foreground rounded-xl font-black text-sm focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)]"
              />
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground/50 mb-2">Recommended Volunteers</h4>
              {potentialVolunteers.map((vol, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border-2 border-foreground rounded-2xl hover:bg-primary/5 transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-2 border-foreground bg-accent rounded flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      {/* Checkbox mock */}
                    </div>
                    <Avatar className="border-2 border-foreground">
                      <AvatarFallback className="font-black bg-primary text-white">{vol.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-black uppercase text-sm">{vol.name}</p>
                      <div className="flex gap-2 mt-1">
                        <span className="text-[10px] font-black uppercase flex items-center gap-1"><MapPin size={10}/> {vol.distance}</span>
                        {vol.skills.map(skill => (
                          <span key={skill} className="bg-accent px-2 py-0.5 rounded text-[8px] font-black uppercase border border-foreground/10">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className={cn("text-[10px] font-black uppercase px-3 py-1 rounded-full border-2 border-foreground", vol.available ? "bg-green-400" : "bg-red-400")}>
                    {vol.available ? "Available" : "Busy"}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 border-2 border-primary/30 p-4 rounded-2xl flex items-start gap-4">
              <div className="bg-primary p-2 rounded-xl text-white">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">AI Recommendation</p>
                <p className="text-xs font-bold text-foreground/80">Selecting a team of 5 with at least 2 structural engineers will reduce estimated task time by 15%.</p>
              </div>
            </div>
          </div>

          <DialogFooter className="p-8 bg-accent border-t-4 border-foreground gap-4 flex sm:justify-between items-center">
            <p className="text-xs font-black uppercase tracking-widest text-foreground/60">3 volunteers selected</p>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                onClick={() => setIsAssignModalOpen(false)}
                className="border-2 border-foreground font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)]"
              >
                Cancel
              </Button>
              <Button 
                className="bg-primary text-white border-2 border-foreground font-black uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all px-8"
                onClick={() => setIsAssignModalOpen(false)}
              >
                Assign Instantly
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TaskManagement;
