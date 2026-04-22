import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
    AlertCircle, MapPin, Camera, ChevronRight, CheckCircle2, 
    Image as ImageIcon, Zap, ChevronLeft, ArrowRight, Check
} from "lucide-react";
import { cn } from "@/lib/utils";

const ReportIssue = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    
    // Form State
    const [formData, setFormData] = useState({
        category: "",
        description: "",
        urgency: "",
        locationMethod: "",
        locationText: "",
        imageUploaded: false,
    });

    const categories = [
        { name: "Garbage", icon: "🗑️" },
        { name: "Road", icon: "🛣️" },
        { name: "Water", icon: "💧" },
        { name: "Electricity", icon: "⚡" },
        { name: "Safety", icon: "🛡️" },
        { name: "Other", icon: "📌" },
    ];

    const handleNext = () => setStep(Math.min(step + 1, 3));
    const handlePrev = () => setStep(Math.max(step - 1, 1));
    const handleSubmit = () => {
        // Mock submisison
        navigate("/dashboard/member");
    };

    const updateFormData = (key: string, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="min-h-screen bg-background pt-24 pb-16">
            <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header & Progress Indicator */}
                <div className="mb-8 md:mb-12">
                    <button 
                        onClick={() => navigate("/dashboard/member")}
                        className="text-sm font-bold flex items-center gap-1.5 text-foreground/60 hover:text-foreground mb-6 transition-colors"
                    >
                        <ChevronLeft size={16} /> Back to Dashboard
                    </button>
                    
                    <h1 className="text-3xl md:text-5xl font-black text-foreground mb-8 tracking-tight">
                        Report an Issue
                    </h1>

                    {/* Progress Bar */}
                    <div className="flex items-center gap-3">
                        {[
                            { num: 1, label: "Details" },
                            { num: 2, label: "Location" },
                            { num: 3, label: "Review" }
                        ].map((s, idx) => (
                            <React.Fragment key={s.num}>
                                <div className="flex items-center gap-2">
                                    <div className={cn(
                                        "w-8 h-8 rounded-full border-2 flex items-center justify-center font-black text-sm",
                                        step === s.num ? "bg-primary text-primary-foreground border-foreground shadow-[2px_2px_0_0_hsl(0,0%,8%)]" :
                                        step > s.num ? "bg-foreground text-background border-foreground" :
                                        "bg-card text-foreground/40 border-foreground/20"
                                    )}>
                                        {step > s.num ? <Check size={14} strokeWidth={4} /> : s.num}
                                    </div>
                                    <span className={cn(
                                        "font-bold text-sm hidden sm:block",
                                        step >= s.num ? "text-foreground" : "text-foreground/40"
                                    )}>
                                        {s.label}
                                    </span>
                                </div>
                                {idx < 2 && (
                                    <div className={cn(
                                        "h-1 flex-1 max-w-[40px] rounded-full mx-1",
                                        step > s.num ? "bg-foreground" : "bg-foreground/10"
                                    )} />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="grid lg:grid-cols-12 gap-8 items-start">
                    
                    {/* LEFT COLUMN: Main Form Box (65%) */}
                    <div className="lg:col-span-8 bg-card border-2 border-foreground rounded-3xl shadow-pop overflow-hidden">
                        
                        {/* STEP 1: DETAILS */}
                        {step === 1 && (
                            <div className="p-6 md:p-10 animate-fade-in">
                                <h2 className="text-2xl font-black text-foreground mb-2">Issue Details</h2>
                                <p className="text-sm font-bold text-foreground/60 mb-8 max-w-md">Provide clear information to help resolve the issue faster.</p>
                                
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-black text-foreground mb-3">What kind of issue is it?</label>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                            {categories.map(c => (
                                                <button
                                                    key={c.name}
                                                    onClick={() => updateFormData("category", c.name)}
                                                    className={cn(
                                                        "p-4 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2",
                                                        formData.category === c.name 
                                                            ? "bg-primary border-foreground shadow-[3px_3px_0_0_hsl(0,0%,8%)] -translate-y-1" 
                                                            : "bg-background border-foreground/20 hover:border-foreground hover:bg-zinc-100"
                                                    )}
                                                >
                                                    <span className="text-2xl">{c.icon}</span>
                                                    <span className="font-bold text-sm tracking-tight">{c.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label className="block text-sm font-black text-foreground mb-2">
                                            Description <span className="text-foreground/40 font-semibold">(Recommended)</span>
                                        </label>
                                        <textarea 
                                            value={formData.description}
                                            onChange={(e) => updateFormData("description", e.target.value)}
                                            placeholder="Describe what you see and how it affects the community..."
                                            className="w-full bg-background border-2 border-foreground rounded-xl px-4 py-3 text-base font-medium min-h-[120px] shadow-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none placeholder:text-foreground/40 placeholder:font-bold"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-black text-foreground mb-3">How urgent is this?</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {[
                                                { level: "Low", desc: "Next week", color: "bg-green-100 border-green-500 text-green-900 border-2", active: "bg-green-400 border-foreground shadow-[3px_3px_0_0_hsl(0,0%,8%)] -translate-y-1" },
                                                { level: "Medium", desc: "48–72 hours", color: "bg-yellow-100 border-yellow-400 text-yellow-900 border-2", active: "bg-yellow-400 border-foreground shadow-[3px_3px_0_0_hsl(0,0%,8%)] -translate-y-1" },
                                                { level: "High", desc: "ASAP / Safety", color: "bg-red-100 border-red-500 text-red-900 border-2", active: "bg-red-500 text-white border-foreground shadow-[3px_3px_0_0_hsl(0,0%,8%)] -translate-y-1" },
                                            ].map(u => (
                                                <button
                                                    key={u.level}
                                                    onClick={() => updateFormData("urgency", u.level)}
                                                    className={cn(
                                                        "p-3 rounded-xl transition-all duration-200 text-center border-dashed font-bold flex flex-col items-center justify-center gap-1",
                                                        formData.urgency === u.level ? u.active + " border-solid" : u.color + " hover:scale-[1.02] hover:border-solid hover:border-foreground"
                                                    )}
                                                >
                                                    <span className="text-[15px]">{u.level}</span>
                                                    <span className={cn("text-[10px] uppercase font-black tracking-wider opacity-60 text-center", formData.urgency === u.level && "opacity-90")}>{u.desc}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: LOCATION */}
                        {step === 2 && (
                            <div className="p-6 md:p-10 animate-fade-in">
                                <h2 className="text-2xl font-black text-foreground mb-2">Where is it?</h2>
                                <p className="text-sm font-bold text-foreground/60 mb-8 max-w-md">Pinpoint the exact location so volunteers can find it quickly.</p>
                                
                                <div className="space-y-6">
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button 
                                            onClick={() => updateFormData("locationMethod", "GPS")}
                                            className={cn(
                                                "flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border-2 transition-all font-black",
                                                formData.locationMethod === "GPS" ? "bg-primary border-foreground shadow-pop" : "bg-card border-foreground/20 hover:border-foreground hover:bg-black/5"
                                            )}
                                        >
                                            <MapPin size={18} /> Use Current GPS
                                        </button>
                                        <button 
                                            onClick={() => updateFormData("locationMethod", "Manual")}
                                            className={cn(
                                                "flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl border-2 transition-all font-black",
                                                formData.locationMethod === "Manual" ? "bg-primary border-foreground shadow-pop" : "bg-card border-foreground/20 hover:border-foreground hover:bg-black/5"
                                            )}
                                        >
                                            <AlertCircle size={18} /> Select on Map
                                        </button>
                                    </div>

                                    {/* Mock Interactive Map */}
                                    <div className="h-64 sm:h-80 w-full rounded-2xl border-2 border-foreground overflow-hidden relative shadow-sm group">
                                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" alt="Map Preview" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
                                        
                                        {/* Draggable Pin Mock */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform cursor-grab active:cursor-grabbing">
                                            <div className="text-red-500 drop-shadow-md">
                                                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="1.5">
                                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                                    <circle cx="12" cy="10" r="3" fill="white"></circle>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-black text-foreground mb-2">Selected Address</label>
                                        <input 
                                            type="text" 
                                            value={formData.locationText}
                                            onChange={(e) => updateFormData("locationText", e.target.value)}
                                            placeholder="e.g. 124 Grand St, near the corner bakery..."
                                            className="w-full bg-background border-2 border-foreground rounded-xl px-4 py-3.5 text-base font-bold shadow-sm focus:outline-none focus:ring-2 focus:ring-primary placeholder:text-foreground/30 placeholder:font-bold"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: REVIEW */}
                        {step === 3 && (
                            <div className="p-6 md:p-10 animate-fade-in">
                                <h2 className="text-2xl font-black text-foreground mb-2">Review & Submit</h2>
                                <p className="text-sm font-bold text-foreground/60 mb-8 max-w-md">Double check the details before submitting the report.</p>
                                
                                <div className="space-y-4">
                                    {/* Category & Urgency Summary */}
                                    <div className="bg-background border-2 border-foreground rounded-2xl p-5 shadow-sm relative group">
                                        <button onClick={() => setStep(1)} className="absolute top-4 right-4 text-xs font-black px-3 py-1 border-2 border-foreground rounded-full hover:bg-primary shadow-[2px_2px_0_0_hsl(0,0%,8%)] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                                            Edit
                                        </button>
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-[10px] uppercase font-black tracking-widest text-foreground/50 mb-1">Category</p>
                                                <p className="font-bold text-foreground text-lg">{formData.category || "Not Selected"}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black tracking-widest text-foreground/50 mb-1">Urgency</p>
                                                <p className={cn(
                                                    "font-bold text-lg",
                                                    formData.urgency === "High" ? "text-red-600" : formData.urgency === "Medium" ? "text-yellow-600" : "text-green-600"
                                                )}>{formData.urgency || "Not Selected"}</p>
                                            </div>
                                        </div>
                                        <div className="mt-4 pt-4 border-t-2 border-foreground/10">
                                            <p className="text-[10px] uppercase font-black tracking-widest text-foreground/50 mb-1">Description</p>
                                            <p className="font-medium text-sm text-foreground/80 leading-relaxed">{formData.description || <span className="italic text-foreground/40">No description provided.</span>}</p>
                                        </div>
                                    </div>

                                    {/* Location Summary */}
                                    <div className="bg-background border-2 border-foreground rounded-2xl p-5 shadow-sm relative group">
                                        <button onClick={() => setStep(2)} className="absolute top-4 right-4 text-xs font-black px-3 py-1 border-2 border-foreground rounded-full hover:bg-primary shadow-[2px_2px_0_0_hsl(0,0%,8%)] transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                                            Edit
                                        </button>
                                        <div className="flex items-start gap-3">
                                            <div className="mt-0.5 p-2 bg-primary/20 rounded-lg shrink-0">
                                                <MapPin size={20} className="text-primary-foreground" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] uppercase font-black tracking-widest text-foreground/50 mb-1">Location</p>
                                                <p className="font-bold text-foreground text-base leading-snug">{formData.locationText || "124 Grand St, near the corner bakery (Auto-detect)"}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Image Summary */}
                                    <div className="bg-background border-2 border-foreground rounded-2xl p-5 shadow-sm relative">
                                        <div className="flex items-center gap-3">
                                            <div className={cn("p-2 rounded-lg shrink-0", formData.imageUploaded ? "bg-green-100" : "bg-card border-2 border-dashed border-foreground/30")}>
                                                {formData.imageUploaded ? <CheckCircle2 size={20} className="text-green-600" /> : <ImageIcon size={20} className="text-foreground/40" />}
                                            </div>
                                            <div>
                                                <p className="font-bold text-foreground text-sm">Visual Evidence</p>
                                                <p className="font-bold text-xs text-foreground/50">{formData.imageUploaded ? "1 Image attached successfully" : "No image uploaded yet"}</p>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        )}

                        {/* Navigation Footer */}
                        <div className="p-6 md:px-10 md:py-6 border-t-2 border-foreground bg-accent/20 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                            {step === 1 ? (
                                <button className="w-full sm:w-auto px-6 py-3 text-sm font-black text-foreground hover:bg-black/5 rounded-xl transition-colors border-2 border-transparent">
                                    Save as Draft
                                </button>
                            ) : (
                                <button onClick={handlePrev} className="w-full sm:w-auto px-6 py-3 text-sm font-black text-foreground hover:bg-black/5 rounded-xl transition-colors border-2 border-transparent">
                                    Back
                                </button>
                            )}

                            {step < 3 ? (
                                <button 
                                    onClick={handleNext} 
                                    className="w-full sm:w-auto px-8 py-3 text-sm font-black bg-foreground text-background rounded-xl border-2 border-foreground shadow-[3px_3px_0_0_hsl(var(--primary))] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_hsl(var(--primary))] active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2"
                                >
                                    Continue <ArrowRight size={16} />
                                </button>
                            ) : (
                                <button 
                                    onClick={handleSubmit}
                                    className="w-full sm:w-auto px-8 py-3 text-base font-black bg-primary text-primary-foreground rounded-xl border-2 border-foreground shadow-[4px_4px_0_0_hsl(0,0%,8%)] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_hsl(0,0%,8%)] active:translate-y-0 active:shadow-none transition-all flex items-center justify-center gap-2"
                                >
                                    Submit Issue <CheckCircle2 size={18} />
                                </button>
                            )}
                        </div>

                    </div>

                    {/* RIGHT COLUMN: Smart Support Panel (35%) */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        
                        {/* AI Coordination Insight */}
                        <div className="bg-yellow-50 border-2 border-foreground rounded-2xl p-6 shadow-pop relative overflow-hidden group">
                            {/* Decorative background element */}
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Zap size={80} className="text-yellow-600 rotate-12" />
                            </div>
                            
                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="bg-yellow-400 p-1.5 rounded-md border-2 border-foreground shrink-0">
                                        <Zap size={16} className="text-yellow-900" />
                                    </div>
                                    <h4 className="font-black text-yellow-900 text-sm">AI Insight</h4>
                                </div>
                                <p className="text-sm font-bold text-yellow-900/80 leading-snug mb-4">
                                    Our AI noticed <span className="font-black text-yellow-900">3 similar reports</span> in your area. Reporting this will increase priority.
                                </p>
                                <button className="text-[10px] font-black uppercase tracking-wider text-yellow-800 flex items-center gap-1 hover:gap-2 transition-all">
                                    Why this suggestion? <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Location Preview Card */}
                        <div className="bg-card border-2 border-foreground rounded-2xl p-5 shadow-pop-sm">
                            <h4 className="font-black text-foreground text-sm flex items-center gap-2 mb-3">
                                <MapPin size={16} className="text-primary-foreground" /> Location Info
                            </h4>
                            <div className="h-28 w-full rounded-xl border-2 border-foreground overflow-hidden mb-3 relative bg-accent">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" alt="Mini Map" className="w-full h-full object-cover opacity-60" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full text-foreground drop-shadow-md">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="2">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    </svg>
                                </div>
                            </div>
                            <p className="text-xs font-bold text-foreground/70 truncate mb-3">
                                {formData.locationText || "No location locked yet."}
                            </p>
                            <button className="w-full py-2 bg-background border-2 border-foreground rounded-lg text-xs font-black shadow-[2px_2px_0_0_hsl(0,0%,8%)] hover:-translate-y-0.5 transition-transform hover:bg-black/5">
                                Refresh GPS
                            </button>
                        </div>

                        {/* Visual Evidence Upload */}
                        <div className="bg-card border-2 border-foreground rounded-2xl p-5 shadow-pop-sm">
                            <h4 className="font-black text-foreground text-sm flex items-center gap-2 mb-3">
                                <Camera size={16} className="text-primary-foreground" /> Evidence
                            </h4>
                            
                            {!formData.imageUploaded ? (
                                <button 
                                    onClick={() => updateFormData("imageUploaded", true)}
                                    className="w-full group h-32 rounded-xl border-2 border-dashed border-foreground/40 hover:border-foreground bg-accent/20 hover:bg-accent/40 transition-all flex flex-col items-center justify-center gap-2 cursor-pointer"
                                >
                                    <div className="p-2 bg-background border-2 border-foreground rounded-full shadow-sm group-hover:scale-110 transition-transform">
                                        <Camera size={18} className="text-foreground" />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-xs font-black text-foreground mb-0.5">Add Photo</p>
                                        <p className="text-[10px] font-bold text-foreground/50">Max size: 5MB</p>
                                    </div>
                                </button>
                            ) : (
                                <div className="w-full relative rounded-xl border-2 border-foreground overflow-hidden">
                                    <button 
                                        onClick={() => updateFormData("imageUploaded", false)}
                                        className="absolute top-2 right-2 bg-background border-2 border-foreground text-[10px] font-black px-2 py-0.5 rounded-full z-10 hover:bg-red-100 hover:text-red-900 transition-colors shadow-sm"
                                    >
                                        Clear
                                    </button>
                                    <img src="https://images.unsplash.com/photo-1605600659908-0ef719419d41?auto=format&fit=crop&q=80&w=400" alt="Issue Evidence" className="w-full h-32 object-cover" />
                                </div>
                            )}

                            {formData.imageUploaded && (
                                <div className="mt-3 flex items-start gap-2 bg-green-50 border-2 border-green-200 p-2.5 rounded-lg">
                                    <CheckCircle2 size={14} className="text-green-600 mt-0.5 shrink-0" />
                                    <p className="text-[10px] font-black text-green-800 leading-tight">
                                        Location verified via image metadata
                                    </p>
                                </div>
                            )}
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ReportIssue;
