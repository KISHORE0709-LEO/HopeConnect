import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Building2, Heart, Users, ArrowLeft, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Role = 'NGO' | 'VOLUNTEER' | 'COMMUNITY' | null;

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState<Role>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    // Mock states for volunteer form
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

    const MOCK_SKILLS = ["Healthcare", "Logistics", "Teaching", "Counseling", "Tech Support", "Manual Labor"];

    const handleRoleSelect = (role: Role) => {
        setIsAnimating(true);
        setTimeout(() => {
            setSelectedRole(role);
            setIsAnimating(false);
        }, 200); // Wait for fade out
    };

    const handleBack = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setSelectedRole(null);
            setIsAnimating(false);
        }, 200);
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login();
        navigate("/dashboard");
    };

    const toggleSkill = (skill: string) => {
        if (selectedSkills.includes(skill)) {
            setSelectedSkills(selectedSkills.filter(s => s !== skill));
        } else {
            setSelectedSkills([...selectedSkills, skill]);
        }
    };

    const renderRoleSelection = () => (
        <div className={cn("transition-all duration-200", isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0")}>
            <div className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-foreground">Join HopeConnect</h1>
                <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">Select your role to access the AI-powered coordination hub.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <button
                    onClick={() => handleRoleSelect('NGO')}
                    className="group flex flex-col items-center p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm active:translate-y-0 transition-all text-left text-foreground bg-white dark:bg-zinc-900 focus:outline-none"
                >
                    <div className="h-20 w-20 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                        <Building2 size={36} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">NGO Admin</h3>
                    <p className="text-base text-center text-foreground/70 font-medium">Manage operations, create tasks, and verify volunteers in the system.</p>
                </button>

                <button
                    onClick={() => handleRoleSelect('VOLUNTEER')}
                    className="group flex flex-col items-center p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm active:translate-y-0 transition-all text-left text-foreground bg-white dark:bg-zinc-900 focus:outline-none"
                >
                    <div className="h-20 w-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                        <Heart size={36} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Volunteer</h3>
                    <p className="text-base text-center text-foreground/70 font-medium">Onboard your skills, let AI match you to tasks, and make an impact.</p>
                </button>

                <button
                    onClick={() => handleRoleSelect('COMMUNITY')}
                    className="group flex flex-col items-center p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm active:translate-y-0 transition-all text-left text-foreground bg-white dark:bg-zinc-900 focus:outline-none"
                >
                    <div className="h-20 w-20 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300">
                        <Users size={36} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Community Member</h3>
                    <p className="text-base text-center text-foreground/70 font-medium">Quickly report incidents, see local alerts, and request help seamlessly.</p>
                </button>
            </div>
        </div>
    );

    const renderNGOForm = () => (
        <form onSubmit={handleLogin} className="space-y-5">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Building2 className="text-blue-500" size={32} />
                NGO Admin Access
            </h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-base font-bold mb-2">Organization Name</label>
                    <input type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="e.g. Red Cross" />
                </div>
                <div>
                    <label className="block text-base font-bold mb-2">Work Email</label>
                    <input type="email" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="name@ngo.org" />
                </div>
                <div>
                    <label className="block text-base font-bold mb-2">Password</label>
                    <input type="password" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="••••••••" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                    <input type="checkbox" id="verify-role" className="w-6 h-6 rounded border-2 border-foreground text-primary focus:ring-primary cursor-pointer shadow-sm" />
                    <label htmlFor="verify-role" className="text-base font-bold cursor-pointer">I have documentation to verify my NGO status</label>
                </div>
            </div>
            <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-8">
                Access NGO Dashboard Setup
            </button>
        </form>
    );

    const renderVolunteerForm = () => (
        <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Heart className="text-green-500" size={32} />
                Volunteer Onboarding
            </h2>
            <p className="text-base text-foreground/70 mb-6 font-medium">Complete your profile so the AI matching engine can pair you correctly.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label className="block text-base font-bold mb-2">Full Name</label>
                    <input type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
                </div>
                <div>
                    <label className="block text-base font-bold mb-2">Email</label>
                    <input type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@example.com" />
                </div>
            </div>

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

            <div>
                <label className="block text-base font-bold mb-2">Require a Password for Future Logins</label>
                <input type="password" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
            </div>

            <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-4">
                Complete AI Onboarding Settings
            </button>
        </form>
    );

    const renderCommunityForm = () => (
        <form onSubmit={handleLogin} className="space-y-6">
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                <Users className="text-yellow-500" size={32} />
                Community Member
            </h2>
            <p className="text-base text-foreground/70 mb-8 font-medium">Need to request help or report an incident? You can enter quickly as a guest or sign in to track reports.</p>

            <div className="space-y-5">
                <div>
                    <label className="block text-base font-bold mb-2">Email (Optional for tracking)</label>
                    <input type="email" className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="name@example.com" />
                </div>
            </div>

            <div className="flex flex-col gap-4 pt-6">
                <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all">
                    Sign In & Track Reports
                </button>
                <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t-2 border-foreground"></div>
                    <span className="flex-shrink-0 mx-4 text-foreground font-black text-sm uppercase px-2 py-1 bg-background border-2 border-foreground rounded-md shadow-pop-sm">Or</span>
                    <div className="flex-grow border-t-2 border-foreground"></div>
                </div>
                <button type="button" onClick={handleLogin} className="w-full bg-accent text-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all">
                    Continue as Guest to Report
                </button>
            </div>
        </form>
    );

    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center py-12 px-4 sm:px-6">
            <div className="w-full max-w-6xl mx-auto">
                {selectedRole === null ? (
                    <>
                        {renderRoleSelection()}
                    </>
                ) : (
                    <div className="flex items-center justify-center">
                        <div className={cn("w-full max-w-2xl bg-card p-8 sm:p-12 rounded-[2rem] border-2 border-foreground shadow-pop bg-white dark:bg-zinc-900 transition-all duration-300 relative", isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0")}>
                            <button
                                onClick={handleBack}
                                type="button"
                                className="absolute left-4 top-4 sm:left-8 sm:top-8 p-3 rounded-full border-2 border-foreground shadow-pop-sm hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center focus:outline-none bg-background text-foreground group"
                                aria-label="Go back to role selection"
                            >
                                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
                            </button>
                            <div className="pt-12 sm:pt-14">
                                {selectedRole === 'NGO' && renderNGOForm()}
                                {selectedRole === 'VOLUNTEER' && renderVolunteerForm()}
                                {selectedRole === 'COMMUNITY' && renderCommunityForm()}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Login;
