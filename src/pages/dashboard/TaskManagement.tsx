import React, { useState } from "react";
import { 
  Plus, Users, ClipboardList, Clock, CheckCircle2, 
  AlertCircle, Zap, MoreVertical, Search, Filter, 
  UserPlus, BarChart3, ArrowRight, Target, 
  ShieldAlert, Sparkles, MapPin, Calendar,
  TrendingUp, Info, ListTodo, SlidersHorizontal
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
import { toast } from "sonner";

// ── Mock Data ─────────────────────────────────────────────────────────
const summaryStats = [
  { label: "Total Tasks", count: 42, icon: <ClipboardList />, color: "bg-primary", text: "text-white" },
  { label: "Unassigned", count: 12, icon: <AlertCircle />, color: "bg-red-600", text: "text-white" },
  { label: "In Progress", count: 18, icon: <Clock />, color: "bg-yellow-400", text: "text-black" },
  { label: "Active Volunteers", count: 156, icon: <Users />, color: "bg-primary", text: "text-white" },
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

  const handleCreateTask = () => {
    toast.success("Initializing Task Creator Wizard...");
  };

  const handleApplySuggestion = (taskTitle: string) => {
    toast.info(`AI suggested parameters applied to: ${taskTitle}`);
  };

  const handleUpdateLog = (taskId: string) => {
    toast.message(`Accessing update log for ${taskId}`, {
      description: "Loading historical records and field notes...",
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20 pt-28">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* 1. HEADER SECTION (Styled like NgoDashboard) */}
        <div className="bg-primary border-4 border-foreground rounded-3xl shadow-[8px_8px_0px_rgba(0,0,0,1)] relative overflow-hidden mb-12">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="px-8 py-10 relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-5 text-white">
              <div className="w-16 h-16 bg-yellow-400 text-black border-4 border-foreground shadow-[4px_4px_0px_rgba(0,0,0,1)] rounded-2xl flex items-center justify-center -rotate-3 shrink-0">
                <ListTodo size={32} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">Task Management</h1>
                <p className="text-white/90 font-bold bg-black px-3 py-1 rounded inline-block border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)] text-sm">
                  <Sparkles className="inline-block mr-2 text-yellow-400" size={16} />
                  AI verified community issues ready for action.
                </p>
              </div>
            </div>
            <button 
              onClick={handleCreateTask}
              className="bg-yellow-400 text-black border-4 border-foreground shadow-[6px_6px_0px_rgba(0,0,0,1)] px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center gap-3 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95 shrink-0"
            >
              <Plus size={24} /> Create New Task
            </button>
          </div>
        </div>

        {/* 2. SUMMARY CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {summaryStats.map((stat, idx) => (
            <div key={idx} className={cn(
              "border-4 border-foreground p-6 rounded-2xl shadow-[4px_4px_0px_rgba(0,0,0,1)] flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-none min-h-[140px]",
              stat.color,
              stat.text
            )}>
              <div className="flex items-start justify-between">
                <div className="p-2.5 rounded-xl border-2 border-foreground bg-white/20 shadow-[2px_2px_0px_rgba(0,0,0,0.2)]">
                  {React.cloneElement(stat.icon as React.ReactElement, { size: 24 })}
                </div>
              </div>
              <div className="mt-4">
                <p className="text-4xl font-black tracking-tighter leading-none mb-1">{stat.count}</p>
                <p className="text-xs font-black uppercase tracking-widest opacity-80">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 3. TASK COLUMNS (Wrapped in Boxes) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start mb-12">
          
          {/* A. UNASSIGNED TASKS SECTION */}
          <div className="bg-white border-4 border-foreground rounded-3xl shadow-[12px_12px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="p-6 border-b-4 border-foreground bg-red-600 text-white flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <AlertCircle size={24} /> Unassigned
              </h2>
              <span className="bg-white text-black text-xs font-black px-3 py-1 rounded-full border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                {unassignedTasks.length} Issues
              </span>
            </div>
            <div className="p-6 space-y-6 bg-red-50/30">
              {unassignedTasks.map((task) => (
                <div key={task.id} className={cn(
                  "bg-white border-2 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] relative transition-all hover:-translate-y-1",
                  task.priority === "Critical" ? "border-red-600 ring-2 ring-red-100" : ""
                )}>
                  <div className="flex justify-between items-start mb-4">
                    <span className={cn("px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest", getPriorityStyles(task.priority))}>
                      {task.priority}
                    </span>
                    <button className="text-foreground/40 hover:text-foreground transition-colors"><MoreVertical size={20} /></button>
                  </div>
                  
                  <h3 className="text-xl font-black mb-2 uppercase leading-tight text-black">{task.title}</h3>
                  <p className="text-sm font-bold text-foreground/70 mb-4 line-clamp-2">{task.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {task.tags.map(tag => (
                      <span key={tag} className="bg-accent border-2 border-foreground px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-black">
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
                    <div className="flex-1">
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">AI Suggestion</p>
                      <p className="text-xs font-bold text-black">{task.aiSuggestion}</p>
                    </div>
                    <button 
                      onClick={() => handleApplySuggestion(task.title)}
                      className="bg-white border-2 border-foreground text-[10px] font-black uppercase px-3 py-1.5 rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all active:translate-y-0.5 active:shadow-none"
                    >
                      Apply
                    </button>
                  </div>

                  <div className="flex items-center justify-between border-t-2 border-foreground/5 pt-4">
                    <span className="text-[10px] font-black uppercase text-foreground/40 flex items-center gap-2">
                      <Clock size={14} /> {task.sla}
                    </span>
                    <button 
                      onClick={() => handleAssignClick(task)}
                      className="bg-primary text-white border-2 border-foreground px-4 py-2 rounded-xl font-black text-xs uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
                    >
                      Assign Team
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* B. IN PROGRESS TASKS SECTION */}
          <div className="bg-white border-4 border-foreground rounded-3xl shadow-[12px_12px_0px_rgba(0,0,0,1)] overflow-hidden">
            <div className="p-6 border-b-4 border-foreground bg-yellow-400 text-black flex justify-between items-center">
              <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-3">
                <Clock size={24} /> In Progress
              </h2>
              <span className="bg-black text-white text-xs font-black px-3 py-1 rounded-full border-2 border-foreground shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                {inProgressTasks.length} active
              </span>
            </div>
            <div className="p-6 space-y-6 bg-yellow-50/30">
              {inProgressTasks.map((task) => (
                <div key={task.id} className="bg-white border-2 border-foreground rounded-2xl p-6 shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all">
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
                        <div className="w-8 h-8 rounded-full bg-accent border-2 border-foreground flex items-center justify-center text-[10px] font-black shadow-[2px_2px_0px_rgba(0,0,0,1)] relative z-10 text-black">+4</div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-black mb-2 uppercase leading-tight text-black">{task.title}</h3>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest mb-2 text-black">
                      <span>Task Flow Progress</span>
                      <span className="text-primary">{task.progress}%</span>
                    </div>
                    <Progress value={task.progress} className="h-4 border-2 border-foreground rounded-full bg-accent" />
                    <div className="flex justify-between text-[8px] font-black uppercase mt-2 opacity-50 text-black">
                      <span>Unassigned</span>
                      <span>Assigned</span>
                      <span className="text-primary opacity-100">In Progress</span>
                      <span>Completed</span>
                    </div>
                  </div>

                  {/* AI Insight Section */}
                  <div className="bg-primary text-white border-2 border-foreground p-4 rounded-xl mb-6 shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:scale-110 transition-transform">
                      <Target size={40} />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest mb-1 text-yellow-400 flex items-center gap-2">
                      <Sparkles size={14} /> AI Intelligence
                    </p>
                    <p className="text-xs font-bold leading-tight">{task.aiInsight}</p>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleUpdateLog(task.id)}
                      className="flex-1 bg-white border-2 border-foreground py-2 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95 text-black"
                    >
                      Update Log
                    </button>
                    <button className="flex-1 bg-white border-2 border-foreground py-2 rounded-xl font-black text-xs uppercase shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95 text-black">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. ISSUE → TASK CONVERSION (Bottom Section) */}
        <div className="bg-primary border-4 border-foreground rounded-3xl p-10 shadow-[8px_8px_0px_rgba(0,0,0,1)] text-white relative overflow-hidden mb-12">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">
            <div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Convert Issues to Impact</h2>
              <p className="text-xl font-bold opacity-90 max-w-xl">Need to convert a community reported issue into an actionable task? Let AI help you triage.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-4">
              <button 
                onClick={handleCreateTask}
                className="bg-yellow-400 text-black border-4 border-foreground px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              >
                Launch Task Creator
              </button>
              <button 
                onClick={() => toast("Opening AI Insight Hub...")}
                className="bg-white text-black border-4 border-foreground px-8 py-4 rounded-2xl font-black uppercase tracking-widest shadow-[6px_6px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
              >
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
                placeholder="Search volunteers by name, skill..."
                className="w-full pl-12 pr-4 py-4 bg-accent border-2 border-foreground rounded-xl font-black text-sm focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)] text-black"
              />
            </div>

            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-foreground/50 mb-2">Recommended Volunteers</h4>
              {potentialVolunteers.map((vol, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-white border-2 border-foreground rounded-2xl hover:bg-primary/5 transition-colors group cursor-pointer shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-2">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-6 border-2 border-foreground bg-accent rounded flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                      <Plus size={14} />
                    </div>
                    <Avatar className="border-2 border-foreground">
                      <AvatarFallback className="font-black bg-primary text-white">{vol.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-black uppercase text-sm text-black">{vol.name}</p>
                      <div className="flex gap-2 mt-1">
                        <span className="text-[10px] font-black uppercase flex items-center gap-1 text-black/60"><MapPin size={10}/> {vol.distance}</span>
                        {vol.skills.map(skill => (
                          <span key={skill} className="bg-accent px-2 py-0.5 rounded text-[8px] font-black uppercase border border-foreground/10 text-black">{skill}</span>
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
                className="border-2 border-foreground font-black uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-[2px_2px_0px_rgba(0,0,0,1)] text-black"
              >
                Cancel
              </Button>
              <Button 
                className="bg-primary text-white border-2 border-foreground font-black uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all px-8 active:scale-95"
                onClick={() => {
                  setIsAssignModalOpen(false);
                  toast.success(`Team successfully assigned to ${selectedTask?.id}`);
                }}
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
