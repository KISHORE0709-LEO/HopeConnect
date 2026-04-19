import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Building2, Heart, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const Onboarding = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Mock states for volunteer form
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const MOCK_SKILLS = ["Healthcare", "Logistics", "Teaching", "Counseling", "Tech Support", "Manual Labor"];

    // Redirection if no user or role is community
    React.useEffect(() => {
        if (!user) {
            navigate('/login');
        } else if (user.role === 'COMMUNITY') {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    if (!user || user.role === 'COMMUNITY') return null;

    const handleComplete = (e: React.FormEvent) => {
        e.preventDefault();
        navigate("/dashboard");
    };

    const toggleSkill = (skill: string) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            setSelectedSkills([...selectedSkills, skill]);
        }
    };

    const renderNGOForm = () => (
        <form onSubmit={handleComplete} className="space-y-5">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Building2 className="text-blue-500" size={32} />
                NGO Dashboard Setup
            </h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-base font-bold mb-2">Organization Name</label>
                    <input type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="e.g. Red Cross" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                    <input type="checkbox" id="verify-role" className="w-6 h-6 rounded border-2 border-foreground text-primary focus:ring-primary cursor-pointer shadow-sm" />
                    <label htmlFor="verify-role" className="text-base font-bold cursor-pointer">I have documentation to verify my NGO status</label>
                </div>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-8">
                Access Dashboard
            </button>
        </form>
    );

    const renderVolunteerForm = () => (
        <form onSubmit={handleComplete} className="space-y-6">
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Heart className="text-green-500" size={32} />
                Volunteer Onboarding
            </h2>
            <p className="text-base text-foreground/70 mb-6 font-medium">Complete your profile so the AI matching engine can pair you correctly.</p>

            <div>
                <label className="block text-base font-bold mb-3">My Skills (Select multiple)</label>
                <div className="flex flex-wrap gap-2">
                    {MOCK_SKILLS.map(skill => (
                        <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={cn(
                                "px-4 py-2 rounded-full text-sm font-black border-2 border-foreground transition-all shadow-pop-sm cursor-pointer hover:bg-accent",
                                selectedSkills.includes(skill)
                                    ? "bg-primary text-primary-foreground scale-105"
                                    : "bg-background text-foreground/80"
                            )}
                        >
                            {selectedSkills.includes(skill) && <CheckCircle2 size={16} className="inline mr-1" />}
                            {skill}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-base font-bold mb-2">Location</label>
                    <div className="relative">
                        <MapPin className="absolute left-4 top-4 text-foreground/60" size={24} />
                        <input type="text" readOnly className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm cursor-pointer hover:bg-input/80 transition-colors" placeholder="Select on Map..." title="Mock Google Maps picker" />
                    </div>
                </div>
                <div>
                    <label className="block text-base font-bold mb-2">Availability</label>
                    <div className="relative">
                        <Calendar className="absolute left-4 top-4 text-foreground/60" size={24} />
                        <input type="text" readOnly className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm cursor-pointer hover:bg-input/80 transition-colors" placeholder="Set timeslots..." title="Mock calendar picker" />
                    </div>
                </div>
            </div>

            <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-4">
                Complete AI Onboarding Settings
            </button>
        </form>
    );

    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center py-12 px-4 sm:px-6">
            <div className="w-full max-w-2xl bg-card p-8 sm:p-12 rounded-[2rem] border-2 border-foreground shadow-pop bg-white dark:bg-zinc-900 transition-all duration-300">
                <div className="text-center mb-8">
                    <p className="text-lg font-bold text-primary mb-2">Welcome, {user?.name}!</p>
                </div>
                {user.role === 'NGO' && renderNGOForm()}
                {user.role === 'VOLUNTEER' && renderVolunteerForm()}
            </div>
        </div>
    );
};

export default Onboarding;
