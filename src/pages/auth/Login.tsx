import React, { useState } from "react";
import { useAuth, GoogleUser } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
    Building2, Heart, Users, ArrowLeft, MapPin, Calendar, CheckCircle2, Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";

type Role = 'NGO' | 'VOLUNTEER' | 'COMMUNITY' | null;

// ────────────────────────────────────────────────────────────
// Google "G" SVG logo (official brand colors)
// ────────────────────────────────────────────────────────────
const GoogleLogo = () => (
    <svg viewBox="0 0 48 48" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
        <path fill="none" d="M0 0h48v48H0z" />
    </svg>
);

// ────────────────────────────────────────────────────────────
// Google sign-in button (consistent neo-brutalist style)
// ────────────────────────────────────────────────────────────
const GoogleSignInButton = ({
    onClick,
    loading,
}: {
    onClick: () => void;
    loading: boolean;
}) => (
    <button
        type="button"
        onClick={onClick}
        disabled={loading}
        className="w-full flex items-center justify-center gap-3 bg-white dark:bg-zinc-800 text-foreground text-base font-black py-4 px-6 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 transition-all"
    >
        {loading ? (
            <Loader2 size={22} className="animate-spin text-foreground/60" />
        ) : (
            <GoogleLogo />
        )}
        <span>{loading ? "Connecting to Google…" : "Continue with Google"}</span>
    </button>
);

// ────────────────────────────────────────────────────────────
// Separator: "or continue with manual setup"
// ────────────────────────────────────────────────────────────
const OrSeparator = ({ label = "or continue with manual setup" }: { label?: string }) => (
    <div className="relative flex py-3 items-center">
        <div className="flex-grow border-t-2 border-foreground/30" />
        <span className="flex-shrink-0 mx-4 text-foreground/60 font-bold text-xs uppercase tracking-widest bg-card px-2 py-1 rounded-md border border-foreground/20">
            {label}
        </span>
        <div className="flex-grow border-t-2 border-foreground/30" />
    </div>
);

// ────────────────────────────────────────────────────────────
// Auto-fill identity pill shown after Google sign-in
// ────────────────────────────────────────────────────────────
const GoogleIdentityPill = ({
    user,
    onReset,
}: {
    user: GoogleUser;
    onReset: () => void;
}) => (
    <div className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-green-500 bg-green-50 dark:bg-green-900/20 shadow-pop-sm mb-1">
        <div className="h-9 w-9 rounded-full border-2 border-green-500 overflow-hidden flex items-center justify-center bg-green-100 dark:bg-green-800 shrink-0">
            {user.avatarUrl ? (
                <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
            ) : (
                <span className="text-xs font-black text-green-700 dark:text-green-300">
                    {user.name.slice(0, 2).toUpperCase()}
                </span>
            )}
        </div>
        <div className="flex-1 min-w-0">
            <p className="font-black text-sm text-green-800 dark:text-green-300 truncate">{user.name}</p>
            <p className="text-xs text-green-600 dark:text-green-400 truncate">{user.email}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
            <CheckCircle2 size={18} className="text-green-600 dark:text-green-400" />
            <button
                type="button"
                onClick={onReset}
                className="text-xs text-foreground/50 hover:text-foreground underline ml-2 font-bold"
                title="Use a different account"
            >
                Change
            </button>
        </div>
    </div>
);

// ════════════════════════════════════════════════════════════
// Main Login component
// ════════════════════════════════════════════════════════════
const Login = () => {
    const { login, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState<Role>(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(false);

    // Per-form Google state
    const [googleUser, setGoogleUser] = useState<GoogleUser | null>(null);
    const [googleLoading, setGoogleLoading] = useState(false);

    // Volunteer-specific
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const MOCK_SKILLS = ["Healthcare", "Logistics", "Teaching", "Counseling", "Tech Support", "Manual Labor"];

    // ── navigation ───────────────────────────────────────────
    const handleRoleSelect = (role: Role) => {
        setIsAnimating(true);
        setGoogleUser(null);
        setIsLoginMode(false);
        setTimeout(() => {
            setSelectedRole(role);
            setIsAnimating(false);
        }, 200);
    };

    const handleBack = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setSelectedRole(null);
            setGoogleUser(null);
            setIsLoginMode(false);
            setIsAnimating(false);
        }, 200);
    };

    const renderModeToggle = () => (
        <div className="mt-8 text-center text-lg sm:text-xl">
            <span className="text-foreground/80 font-bold">
                {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button
                type="button"
                onClick={() => setIsLoginMode(!isLoginMode)}
                className="text-primary font-black hover:underline ml-2"
            >
                {isLoginMode ? "Sign up" : "Sign in"}
            </button>
        </div>
    );

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login();
        navigate("/dashboard");
    };

    // ── Google sign-in ────────────────────────────────────────
    const handleGoogleSignIn = async () => {
        if (!selectedRole) return;
        setGoogleLoading(true);
        try {
            const user = await loginWithGoogle(selectedRole);
            setGoogleUser(user);
        } finally {
            setGoogleLoading(false);
        }
    };

    const handleResetGoogle = () => setGoogleUser(null);

    // ── skills toggle ─────────────────────────────────────────
    const toggleSkill = (skill: string) => {
        setSelectedSkills(prev =>
            prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]
        );
    };

    // ────────────────────────────────────────────────────────────
    // ROLE SELECTION SCREEN
    // ────────────────────────────────────────────────────────────
    const renderRoleSelection = () => (
        <div className={cn("transition-all duration-200", isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0")}>
            <div className="text-center mb-10">
                <div className="flex items-center justify-center mb-10 gap-6">
                    <img
                        src="/favicon.ico"
                        alt="HopeConnect Logo"
                        className="h-28 w-auto object-contain"
                    />
                    <div className="text-6xl font-black tracking-normal flex items-center text-[#60a5fa]">
                        HopeConnect
                    </div>
                </div>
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

    // ────────────────────────────────────────────────────────────
    // NGO ADMIN FORM
    // ────────────────────────────────────────────────────────────
    const renderNGOForm = () => (
        <div className="space-y-5">
            <form onSubmit={handleLogin} className="space-y-5">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                    <Building2 className="text-blue-500" size={32} />
                    {isLoginMode ? "NGO Admin Sign In" : "NGO Admin Access"}
                </h2>

                {/* ── Google primary CTA ── */}
                <GoogleSignInButton onClick={handleGoogleSignIn} loading={googleLoading} />

                <OrSeparator label={isLoginMode ? "or sign in with email" : "or continue with manual setup"} />

                {/* ── Identity (auto-filled or manual) ── */}
                {googleUser ? (
                    <GoogleIdentityPill user={googleUser} onReset={handleResetGoogle} />
                ) : (
                    <>
                        <div>
                            <label className="block text-base font-bold mb-2">Work Email</label>
                            <input type="email" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="name@ngo.org" />
                        </div>
                        <div>
                            <label className="block text-base font-bold mb-2">Password</label>
                            <input type="password" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="••••••••" />
                        </div>
                    </>
                )}

                {/* ── Additional fields for signup only ── */}
                {!isLoginMode && (
                    <>
                        <div>
                            <label className="block text-base font-bold mb-2">Organization Name</label>
                            <input type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="e.g. Red Cross" />
                        </div>

                        <div className="flex items-center gap-3 pt-1">
                            <input type="checkbox" id="verify-role" required className="w-6 h-6 rounded border-2 border-foreground text-primary focus:ring-primary cursor-pointer shadow-sm" />
                            <label htmlFor="verify-role" className="text-base font-bold cursor-pointer">I have documentation to verify my NGO status</label>
                        </div>
                    </>
                )}

                <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-4">
                    {isLoginMode ? "Sign In" : "Access NGO Dashboard Setup"}
                </button>
            </form>
            {renderModeToggle()}
        </div>
    );


    // ────────────────────────────────────────────────────────────
    // VOLUNTEER FORM
    // ────────────────────────────────────────────────────────────
    const renderVolunteerForm = () => (
        <div className="space-y-5">
            <form onSubmit={handleLogin} className="space-y-5">
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                    <Heart className="text-green-500" size={32} />
                    {isLoginMode ? "Volunteer Sign In" : "Volunteer Onboarding"}
                </h2>
                {!isLoginMode && <p className="text-base text-foreground/70 font-medium">Complete your profile so the AI matching engine can pair you correctly.</p>}

                {/* ── Google primary CTA ── */}
                <GoogleSignInButton onClick={handleGoogleSignIn} loading={googleLoading} />

                <OrSeparator label={isLoginMode ? "or sign in with email" : "or continue with manual setup"} />

                {/* ── Identity (auto-filled or manual) ── */}
                {googleUser ? (
                    <GoogleIdentityPill user={googleUser} onReset={handleResetGoogle} />
                ) : (
                    <>
                        {!isLoginMode && (
                            <div className="mb-4">
                                <label className="block text-base font-bold mb-2">Full Name</label>
                                <input type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
                            </div>
                        )}
                        <div className="mb-4">
                            <label className="block text-base font-bold mb-2">Email</label>
                            <input type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@example.com" />
                        </div>
                        {isLoginMode && (
                            <div className="mb-4">
                                <label className="block text-base font-bold mb-2">Password</label>
                                <input type="password" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                            </div>
                        )}
                    </>
                )}

                {/* ── Skills — always shown ── */}
                {!isLoginMode && (
                    <>
                        <div>
                            <label className="block text-base font-bold mb-3">My Skills <span className="text-foreground/50 font-medium">(Select multiple)</span></label>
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

                        {/* ── Location & Availability — always shown ── */}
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

                        {/* ── Password — only if not using Google ── */}
                        {!googleUser && (
                            <div>
                                <label className="block text-base font-bold mb-2">Set a Password for Future Logins</label>
                                <input type="password" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                            </div>
                        )}
                    </>
                )}

                <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-2">
                    {isLoginMode ? "Sign In" : "Complete AI Onboarding Settings"}
                </button>
            </form>
            {renderModeToggle()}
        </div>
    );

    // ────────────────────────────────────────────────────────────
    // COMMUNITY MEMBER FORM
    // ────────────────────────────────────────────────────────────
    const renderCommunityForm = () => (
        <div className="space-y-5">
            <form onSubmit={handleLogin} className="space-y-5">
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                    <Users className="text-yellow-500" size={32} />
                    {isLoginMode ? "Community Sign In" : "Community Member"}
                </h2>
                {!isLoginMode && <p className="text-base text-foreground/70 mb-2 font-medium">Need to request help or report an incident? Join to track your reports or continue as a guest.</p>}

                {/* ── Google primary CTA ── */}
                <GoogleSignInButton onClick={handleGoogleSignIn} loading={googleLoading} />

                {/* ── Auto-filled identity or manual email ── */}
                {googleUser ? (
                    <>
                        <div className="pt-1">
                            <GoogleIdentityPill user={googleUser} onReset={handleResetGoogle} />
                        </div>
                        <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all">
                            Sign In &amp; Track Reports
                        </button>
                    </>
                ) : (
                    <>
                        <OrSeparator label={isLoginMode ? "or sign in with email" : "or continue with manual setup"} />

                        <div>
                            <label className="block text-base font-bold mb-2">Email {(!isLoginMode && <span className="text-foreground/50 font-medium">(Optional — for tracking)</span>)}</label>
                            <input type="email" required={isLoginMode} className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="name@example.com" />
                        </div>

                        {isLoginMode && (
                            <div>
                                <label className="block text-base font-bold mb-2">Password</label>
                                <input type="password" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                            </div>
                        )}
                        
                        {!isLoginMode && (
                            <div>
                                <label className="block text-base font-bold mb-2">Set a Password <span className="text-foreground/50 font-medium">(Optional)</span></label>
                                <input type="password" className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                            </div>
                        )}

                        <div className="flex flex-col gap-4 pt-2">
                            <button type="submit" className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all">
                                {isLoginMode ? "Sign In" : "Sign Up & Track Reports"}
                            </button>
                            {!isLoginMode && (
                                <>
                                    <div className="relative flex py-1 items-center">
                                        <div className="flex-grow border-t-2 border-foreground" />
                                        <span className="flex-shrink-0 mx-4 text-foreground font-black text-sm uppercase px-2 py-1 bg-background border-2 border-foreground rounded-md shadow-pop-sm">Or</span>
                                        <div className="flex-grow border-t-2 border-foreground" />
                                    </div>
                                    <button type="button" onClick={handleLogin} className="w-full bg-accent text-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all">
                                        Continue as Guest to Report
                                    </button>
                                </>
                            )}
                        </div>
                    </>
                )}
            </form>
            {renderModeToggle()}
        </div>
    );

    // ────────────────────────────────────────────────────────────
    // ROOT RENDER
    // ────────────────────────────────────────────────────────────
    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center py-12 px-4 sm:px-6">
            <div className="w-full max-w-6xl mx-auto">
                {selectedRole === null ? (
                    <>{renderRoleSelection()}</>
                ) : (
                    <div className="flex items-center justify-center">
                        <div className={cn(
                            "w-full max-w-2xl bg-card p-8 sm:p-12 rounded-[2rem] border-2 border-foreground shadow-pop bg-white dark:bg-zinc-900 transition-all duration-300 relative",
                            isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
                        )}>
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
