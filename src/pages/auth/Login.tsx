import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useAuth, Role, AppUser } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  Building2, Heart, Users, ArrowLeft, MapPin, Calendar, CheckCircle2, Loader2,
  Eye, EyeOff, Upload, ShieldCheck, ChevronDown, ChevronUp, Info, Plus
} from "lucide-react";
import { cn } from "@/lib/utils";

const ROLE_REDIRECT: Record<Role, string> = {
  NGO: "/dashboard/ngo",
  VOLUNTEER: "/dashboard/volunteer",
  COMMUNITY: "/dashboard/member",
};

const GoogleLogo = () => (
  <svg viewBox="0 0 48 48" className="w-6 h-6 shrink-0" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    <path fill="none" d="M0 0h48v48H0z" />
  </svg>
);

const GoogleSignInButton = ({ onClick, loading }: { onClick: () => void; loading: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={loading}
    className="w-full flex items-center justify-center gap-3 bg-white dark:bg-zinc-800 text-foreground text-base font-black py-4 px-6 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 transition-all"
  >
    {loading ? <Loader2 size={22} className="animate-spin text-foreground/60" /> : <GoogleLogo />}
    <span>{loading ? "Connecting to Google…" : "Continue with Google"}</span>
  </button>
);

const OrSeparator = ({ label = "or continue with email" }: { label?: string }) => (
  <div className="relative flex py-3 items-center">
    <div className="flex-grow border-t-2 border-foreground/30" />
    <span className="flex-shrink-0 mx-4 text-foreground/60 font-bold text-xs uppercase tracking-widest bg-card px-2 py-1 rounded-md border border-foreground/20">
      {label}
    </span>
    <div className="flex-grow border-t-2 border-foreground/30" />
  </div>
);

const GoogleIdentityPill = ({ user, onReset }: { user: AppUser; onReset: () => void }) => (
  <div className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border-2 border-green-500 bg-green-50 dark:bg-green-900/20 shadow-pop-sm mb-1">
    <div className="h-9 w-9 rounded-full border-2 border-green-500 overflow-hidden flex items-center justify-center bg-green-100 dark:bg-green-800 shrink-0">
      {user.avatarUrl ? (
        <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
      ) : (
        <span className="text-xs font-black text-green-700 dark:text-green-300">{user.name.slice(0, 2).toUpperCase()}</span>
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="font-black text-sm text-green-800 dark:text-green-300 truncate">{user.name}</p>
      <p className="text-xs text-green-600 dark:text-green-400 truncate">{user.email}</p>
    </div>
    <div className="flex items-center gap-1 shrink-0">
      <CheckCircle2 size={18} className="text-green-600 dark:text-green-400" />
      <button type="button" onClick={onReset} className="text-xs text-foreground/50 hover:text-foreground underline ml-2 font-bold">
        Change
      </button>
    </div>
  </div>
);

const ErrorBanner = ({ message }: { message: string }) => (
  <div className="w-full px-4 py-3 rounded-xl border-2 border-red-400 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 text-sm font-bold">
    {message}
  </div>
);

// Used when email already exists — sign in then create the new role profile
const signupExistingUser = async (email: string, password: string, name: string, role: Role, orgName?: string) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  const roleRef = doc(db, "users", result.user.uid, "roles", role);
  await setDoc(roleRef, {
    uid: result.user.uid,
    name: result.user.displayName ?? name,
    email,
    role,
    avatarUrl: result.user.photoURL ?? "",
    createdAt: new Date().toISOString(),
    ...(orgName ? { orgName } : {}),
  }, { merge: true });
  sessionStorage.setItem("activeRole", role);
};

// ════════════════════════════════════════════════════════════
const Login = () => {
  const { googleSignInOnly, saveGoogleProfile, loginWithEmail, signupWithEmail } = useAuth();
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [googleUser, setGoogleUser] = useState<AppUser | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [error, setError] = useState("");

  // Volunteer Extended State
  const [skillsList, setSkillsList] = useState(["Healthcare", "Logistics", "Teaching", "Counseling", "Tech Support", "Manual Labor"]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState("");

  const [experienceLevel, setExperienceLevel] = useState("");

  const INTERESTS = ["Environment", "Education", "Healthcare", "Animal Welfare", "Disaster Relief", "Community Development"];
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const [availDays, setAvailDays] = useState<string[]>([]);
  const [availTimes, setAvailTimes] = useState<string[]>([]);

  const [commitmentType, setCommitType] = useState("");

  const [willingToTravel, setWillingToTravel] = useState(false);
  const [travelDistance, setTravelDistance] = useState("Within 5 km");

  const [showVerification, setShowVerification] = useState(false);
  const [verificationFile, setVerificationFile] = useState<File | null>(null);

  const [bio, setBio] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsAgreed, setTermsAgreed] = useState(false);


  const goToDashboard = (role: Role) => navigate(ROLE_REDIRECT[role]);

  const handleRoleSelect = (role: Role) => {
    if (role === "NGO") {
      navigate("/auth/ngo");
      return;
    }
    if (role === "COMMUNITY") {
      navigate("/auth/community");
      return;
    }
    
    setIsAnimating(true);
    setError("");
    setGoogleUser(null);
    setIsLoginMode(false);
    setTimeout(() => { setSelectedRole(role); setIsAnimating(false); }, 200);
  };

  const handleBack = () => {
    setIsAnimating(true);
    setTimeout(() => { setSelectedRole(null); setGoogleUser(null); setError(""); setIsAnimating(false); }, 200);
  };

  const handleGoogleSignIn = async () => {
    if (!selectedRole) return;
    setGoogleLoading(true);
    setError("");
    try {
      const user = await googleSignInOnly();
      setGoogleUser(user as AppUser);
    } catch (e: unknown) {
      setError((e as Error).message ?? "Google sign-in failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleGoogleDetailsSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedRole || !googleUser) return;
    setSubmitLoading(true);
    setError("");
    const form = e.currentTarget;
    try {
      const extra: Record<string, unknown> = {};
      if (selectedRole === "NGO") {
        const orgName = (form.elements.namedItem("orgName") as HTMLInputElement)?.value;
        const orgTypeVal = (form.elements.namedItem("orgType") as HTMLSelectElement)?.value;
        const regVal = (form.elements.namedItem("registration") as HTMLInputElement)?.value;
        const webVal = (form.elements.namedItem("website") as HTMLInputElement)?.value;
        const agreed = (form.elements.namedItem("agreed") as HTMLInputElement)?.checked;
        if (!agreed) { setError("Please agree to the terms to continue."); setSubmitLoading(false); return; }
        if (orgName) extra.orgName = orgName;
        if (orgTypeVal) extra.orgType = orgTypeVal;
        if (regVal) extra.registration = regVal;
        if (webVal) extra.website = webVal;
      }
      if (selectedRole === "VOLUNTEER") {
        const location = (form.elements.namedItem("location") as HTMLInputElement)?.value;
        if (selectedSkills.length) extra.skills = selectedSkills;
        if (location) extra.location = location;
        extra.experienceLevel = experienceLevel;
        extra.interests = selectedInterests;
        extra.availability = { days: availDays, times: availTimes };
        extra.commitmentType = commitmentType;
        extra.travelPreferences = { willingToTravel, distance: willingToTravel ? travelDistance : null };
        extra.bio = bio;
        extra.isVerified = !!verificationFile;
      }
      await saveGoogleProfile(googleUser.uid, selectedRole, extra);
      goToDashboard(selectedRole);
    } catch (e: unknown) {
      setError((e as Error).message ?? "Failed to save profile.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedRole) return;
    setSubmitLoading(true);
    setError("");
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;

    if (!isLoginMode && selectedRole === "VOLUNTEER") {
      const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement)?.value;
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        setSubmitLoading(false);
        return;
      }
      if (password.length < 8 || !/\d/.test(password) || !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        setError("Password must be at least 8 chars, 1 number, and 1 special character.");
        setSubmitLoading(false);
        return;
      }
    }

    try {
      if (isLoginMode) {
        await loginWithEmail(email, password, selectedRole);
      } else {
        const name = (form.elements.namedItem("name") as HTMLInputElement)?.value ?? email;
        const orgName = (form.elements.namedItem("orgName") as HTMLInputElement)?.value;
        const locationCityState = (form.elements.namedItem("location") as HTMLInputElement)?.value;
        
        let extraData: Record<string, any> = {};
        if (selectedRole === "NGO") {
          const orgTypeVal = (form.elements.namedItem("orgType") as HTMLSelectElement)?.value;
          const regVal = (form.elements.namedItem("registration") as HTMLInputElement)?.value;
          const webVal = (form.elements.namedItem("website") as HTMLInputElement)?.value;
          if (orgName) extraData.orgName = orgName;
          if (orgTypeVal) extraData.orgType = orgTypeVal;
          if (regVal) extraData.registration = regVal;
          if (webVal) extraData.website = webVal;
        }
        if (selectedRole === "VOLUNTEER") {
           extraData = {
             skills: selectedSkills,
             experienceLevel,
             interests: selectedInterests,
             availability: { days: availDays, times: availTimes },
             commitmentType,
             location: locationCityState,
             travelPreferences: { willingToTravel, distance: willingToTravel ? travelDistance : null },
             bio,
             isVerified: !!verificationFile
           };
        }

        try {
          await signupWithEmail(email, password, name, selectedRole, extraData);
        } catch (e: unknown) {
          if ((e as Error).message === "EMAIL_EXISTS") {
            await signupExistingUser(email, password, name, selectedRole, orgName);
          } else {
            throw e;
          }
        }
      }
      goToDashboard(selectedRole);
    } catch (e: unknown) {
      setError((e as Error).message ?? "Authentication failed.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleSkipForNow = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!selectedRole) return;
    const form = e.currentTarget.closest("form");
    if (!form) return;
    
    const name = (form.elements.namedItem("name") as HTMLInputElement)?.value;
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)?.value;
    const confirmPassword = (form.elements.namedItem("confirmPassword") as HTMLInputElement)?.value;

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in required fields: Name, Email, and Passwords to skip.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!termsAgreed) {
      setError("You must agree to the Terms & Privacy Policy to continue.");
      return;
    }

    setSubmitLoading(true);
    setError("");

    try {
      try {
        await signupWithEmail(email, password, name, selectedRole, {});
      } catch (e: unknown) {
        if ((e as Error).message === "EMAIL_EXISTS") {
          await signupExistingUser(email, password, name, selectedRole);
        } else {
          throw e;
        }
      }
      goToDashboard(selectedRole);
    } catch (e: unknown) {
      setError((e as Error).message ?? "Authentication failed.");
    } finally {
      setSubmitLoading(false);
    }
  };

  const toggleSkill = (skill: string) => setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  const handleAddCustomSkill = () => {
    if (customSkillInput.trim() && !skillsList.includes(customSkillInput.trim())) {
      const newSkill = customSkillInput.trim();
      setSkillsList([...skillsList, newSkill]);
      setSelectedSkills([...selectedSkills, newSkill]);
      setCustomSkillInput("");
    }
  };

  const toggleInterest = (interest: string) => setSelectedInterests(prev => prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]);
  const toggleAvailDay = (day: string) => setAvailDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  const toggleAvailTime = (time: string) => setAvailTimes(prev => prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]);

  const renderModeToggle = () => (
    <div className="mt-8 text-center text-lg sm:text-xl">
      <span className="text-foreground/80 font-bold">
        {isLoginMode ? "Don't have an account? " : "Already have an account? "}
      </span>
      <button type="button" onClick={() => { setIsLoginMode(!isLoginMode); setError(""); }}
        className="text-primary font-black hover:underline ml-2">
        {isLoginMode ? "Sign up" : "Sign in"}
      </button>
    </div>
  );

  // ── ROLE SELECTION ────────────────────────────────────────
  const renderRoleSelection = () => (
    <div className={cn("transition-all duration-200", isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0")}>
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 text-foreground">Join HopeConnect</h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto">Select your role to access the AI-powered coordination hub.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[
          { role: "NGO" as Role, icon: <Building2 size={36} />, color: "blue", title: "NGO Admin", desc: "Manage operations, create tasks, and verify volunteers in the system." },
          { role: "VOLUNTEER" as Role, icon: <Heart size={36} />, color: "green", title: "Volunteer", desc: "Onboard your skills, let AI match you to tasks, and make an impact." },
          { role: "COMMUNITY" as Role, icon: <Users size={36} />, color: "yellow", title: "Community Member", desc: "Quickly report incidents, see local alerts, and request help seamlessly." },
        ].map(({ role, icon, color, title, desc }) => (
          <button key={role} onClick={() => handleRoleSelect(role)}
            className={`group flex flex-col items-center p-8 sm:p-10 bg-card rounded-3xl border-2 border-foreground shadow-pop hover:-translate-y-2 hover:shadow-pop-sm active:translate-y-0 transition-all text-left text-foreground bg-white dark:bg-zinc-900 focus:outline-none`} >
            <div className={`h-20 w-20 bg-${color}-100 dark:bg-${color}-900/30 text-${color}-600 dark:text-${color}-400 rounded-full flex items-center justify-center mb-6 border-2 border-foreground shadow-pop-sm group-hover:scale-110 transition-transform duration-300`}>
              {icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{title}</h3>
            <p className="text-base text-center text-foreground/70 font-medium">{desc}</p>
          </button>
        ))}
      </div>
    </div>
  );

  // ── GOOGLE EXTRA DETAILS FORMS ────────────────────────────
  const renderGoogleDetailsForm = () => {
    if (!googleUser) return null;
    return (
      <form onSubmit={handleGoogleDetailsSubmit} className="space-y-5">
        <GoogleIdentityPill user={googleUser} onReset={() => setGoogleUser(null)} />
        {error && <ErrorBanner message={error} />}
        {selectedRole === "NGO" && (
          <div className="space-y-4">
            <div>
              <label className="block text-base font-bold mb-2">Organization Name <span className="text-red-500">*</span></label>
              <input name="orgName" type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. Red Cross" />
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Organization Type</label>
              <select name="orgType" className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm appearance-none">
                <option value="">Select Type...</option>
                {["Education", "Health", "Disaster Relief", "Animal Welfare", "Community Development", "Other"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Registration ID / License Number <span className="text-red-500">*</span></label>
              <input name="registration" type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. REG-12345" />
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Website (Optional)</label>
              <input name="website" type="text" className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="https://" />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input name="agreed" type="checkbox" className="w-5 h-5 rounded border-2 border-foreground accent-primary" />
              <span className="text-sm font-bold text-foreground/80">I confirm this is an official NGO account <span className="text-red-500">*</span></span>
            </label>
          </div>
        )}
        {selectedRole === "VOLUNTEER" && (
          <div className="space-y-6">
            <div>
              <label className="block text-base font-bold mb-2">Experience Level</label>
              <div className="flex gap-4">
                {["Beginner", "Intermediate", "Expert"].map(level => (
                  <label key={level} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="googleExpLevel" value={level} checked={experienceLevel === level} onChange={() => setExperienceLevel(level)} className="w-4 h-4 accent-primary" />
                    <span className="font-bold">{level}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-base font-bold mb-3">My Skills</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {skillsList.map(skill => (
                  <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                    className={cn("px-4 py-2 rounded-full text-sm font-black border-2 border-foreground transition-all shadow-pop-sm cursor-pointer hover:bg-accent",
                      selectedSkills.includes(skill) ? "bg-primary text-primary-foreground scale-105" : "bg-background text-foreground/80")}>
                    {selectedSkills.includes(skill) && <CheckCircle2 size={16} className="inline mr-1" />}
                    {skill}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={customSkillInput} onChange={e => setCustomSkillInput(e.target.value)} placeholder="+ Add Custom Skill" className="flex-1 px-4 py-2 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm text-sm" />
                <button type="button" onClick={handleAddCustomSkill} className="px-4 py-2 bg-foreground text-background font-black rounded-xl hover:bg-foreground/80 transition-all border-2 border-foreground">Add</button>
              </div>
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Location</label>
              <div className="relative mb-3">
                <MapPin className="absolute left-4 top-4 text-foreground/60" size={24} />
                <input name="location" type="text" className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="City, State" />
              </div>
            </div>
          </div>
        )}
        <button type="submit" disabled={submitLoading}
          className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-2 disabled:opacity-60">
          {submitLoading ? <Loader2 size={22} className="animate-spin mx-auto" /> : "Complete Setup"}
        </button>
      </form>
    );
  };

  // ── NGO FORM ──────────────────────────────────────────────
  const renderNGOForm = () => (
    <div className="space-y-5">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <Building2 className="text-blue-500" size={32} />
        {googleUser ? "Complete NGO Setup" : isLoginMode ? "NGO Admin Sign In" : "NGO Admin Access"}
      </h2>
      {googleUser ? renderGoogleDetailsForm() : (
      <form onSubmit={handleEmailSubmit} className="space-y-5">
        <GoogleSignInButton onClick={handleGoogleSignIn} loading={googleLoading} />
        {error && <ErrorBanner message={error} />}
        <OrSeparator label={isLoginMode ? "or sign in with email" : "or sign up with email"} />
        {!isLoginMode && (
          <div>
            <label className="block text-base font-bold mb-2">Full Name</label>
            <input name="name" type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
          </div>
        )}
        <div>
          <label className="block text-base font-bold mb-2">Work Email</label>
          <input name="email" type="email" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="name@ngo.org" />
        </div>
        <div>
          <label className="block text-base font-bold mb-2">Password</label>
          <input name="password" type="password" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
        </div>
        {!isLoginMode && (
          <div className="space-y-4">
            <div>
              <label className="block text-base font-bold mb-2">Organization Name <span className="text-red-500">*</span></label>
              <input name="orgName" type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. Red Cross" />
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Organization Type</label>
              <select name="orgType" className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm appearance-none">
                <option value="">Select Type...</option>
                {["Education", "Health", "Disaster Relief", "Animal Welfare", "Community Development", "Other"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Registration ID / License Number <span className="text-red-500">*</span></label>
              <input name="registration" type="text" required className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. REG-12345" />
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Website (Optional)</label>
              <input name="website" type="text" className="w-full px-5 py-4 text-base rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="https://" />
            </div>
          </div>
        )}
        <button type="submit" disabled={submitLoading}
          className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all mt-4 disabled:opacity-60">
          {submitLoading ? <Loader2 size={22} className="animate-spin mx-auto" /> : isLoginMode ? "Sign In" : "Create NGO Account"}
        </button>
      </form>
      )}
      {!googleUser && renderModeToggle()}
    </div>
  );

  // ── VOLUNTEER FORM ────────────────────────────────────────
  const renderVolunteerForm = () => (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
        <Heart className="text-green-500" size={32} />
        {googleUser ? "Complete Volunteer Setup" : isLoginMode ? "Volunteer Sign In" : "Volunteer Onboarding"}
      </h2>
      {googleUser ? renderGoogleDetailsForm() : (
      <form onSubmit={handleEmailSubmit} className="space-y-6">
        <GoogleSignInButton onClick={handleGoogleSignIn} loading={googleLoading} />
        {error && <ErrorBanner message={error} />}
        <OrSeparator label={isLoginMode ? "or sign in with email" : "or sign up with email"} />
        
        {!isLoginMode && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-base font-bold mb-2">Full Name <span className="text-red-500">*</span></label>
              <input name="name" type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="block text-base font-bold mb-2">Email <span className="text-red-500">*</span></label>
              <input name="email" type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@example.com" />
            </div>
          </div>
        )}

        {isLoginMode && (
           <div>
             <label className="block text-base font-bold mb-2">Email</label>
             <input name="email" type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@example.com" />
           </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-base font-bold mb-2">Password { !isLoginMode && <span className="text-red-500">*</span> }</label>
            <div className="relative">
              <input name="password" type={showPassword ? "text" : "password"} required className="w-full px-5 py-4 pr-12 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-foreground/60 hover:text-foreground">
                {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
              </button>
            </div>
            {!isLoginMode && <p className="text-xs text-foreground/60 font-bold mt-2 flex items-center gap-1"><Info size={14}/> Min 8 chars, 1 number, 1 special char</p>}
          </div>
          {!isLoginMode && (
            <div>
              <label className="block text-base font-bold mb-2">Confirm Password <span className="text-red-500">*</span></label>
              <div className="relative">
                <input name="confirmPassword" type={showConfirmPassword ? "text" : "password"} required className="w-full px-5 py-4 pr-12 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-4 text-foreground/60 hover:text-foreground">
                  {showConfirmPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                </button>
              </div>
            </div>
          )}
        </div>

        {!isLoginMode && (
          <div className="space-y-8 mt-4 pt-6 border-t-2 border-foreground/20">
            
            {/* Experience & Commitment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-base font-bold mb-3">Experience Level</label>
                <div className="flex flex-wrap gap-4">
                  {["Beginner", "Intermediate", "Expert"].map(level => (
                    <label key={level} className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="expLevel" value={level} checked={experienceLevel === level} onChange={() => setExperienceLevel(level)} className="w-5 h-5 border-2 border-foreground accent-primary" />
                      <span className="font-bold group-hover:text-primary transition-colors">{level}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-base font-bold mb-3">Commitment Type</label>
                <div className="flex flex-wrap gap-4">
                  {["One-time", "Part-time", "Full-time"].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer group">
                      <input type="radio" name="commitType" value={type} checked={commitmentType === type} onChange={() => setCommitType(type)} className="w-5 h-5 border-2 border-foreground accent-primary" />
                      <span className="font-bold group-hover:text-primary transition-colors">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills & Interests */}
            <div>
              <label className="block text-base font-bold mb-3">My Skills</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {skillsList.map(skill => (
                  <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                    className={cn("px-4 py-2 rounded-full text-sm font-black border-2 border-foreground transition-all shadow-pop-sm cursor-pointer hover:bg-accent",
                      selectedSkills.includes(skill) ? "bg-primary text-primary-foreground scale-105" : "bg-background text-foreground/80")}>
                    {selectedSkills.includes(skill) && <CheckCircle2 size={16} className="inline mr-1" />}
                    {skill}
                  </button>
                ))}
              </div>
              <div className="flex max-w-sm gap-2">
                <input type="text" value={customSkillInput} onChange={e => setCustomSkillInput(e.target.value)} onKeyDown={(e) => { if(e.key === 'Enter') { e.preventDefault(); handleAddCustomSkill(); }}} placeholder="+ Add Custom Skill" className="flex-1 px-4 py-2 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm text-sm" />
                <button type="button" onClick={handleAddCustomSkill} className="px-4 py-2 bg-foreground text-background font-black rounded-xl hover:bg-foreground/80 transition-all border-2 border-foreground flex items-center gap-1"><Plus size={16}/> Add</button>
              </div>
            </div>

            <div>
              <label className="block text-base font-bold mb-3">Interests</label>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map(interest => (
                  <button key={interest} type="button" onClick={() => toggleInterest(interest)}
                    className={cn("px-4 py-2 rounded-xl text-sm font-black border-2 border-foreground transition-all shadow-pop-sm cursor-pointer hover:bg-accent",
                      selectedInterests.includes(interest) ? "bg-yellow-400 text-yellow-950 scale-105" : "bg-background text-foreground/80")}>
                    {selectedInterests.includes(interest) && <CheckCircle2 size={16} className="inline mr-1" />}
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            {/* Location & Availability */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div>
                  <label className="block text-base font-bold mb-2">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-foreground/60" size={24} />
                    <input name="location" type="text" className="w-full pl-12 pr-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="City, State" />
                  </div>
                </div>
                <div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" checked={willingToTravel} onChange={() => setWillingToTravel(!willingToTravel)} className="w-5 h-5 rounded border-2 border-foreground accent-primary" />
                    <span className="font-bold group-hover:text-primary transition-colors">Willing to travel</span>
                  </label>
                  {willingToTravel && (
                    <div className="mt-3">
                      <select value={travelDistance} onChange={e => setTravelDistance(e.target.value)} className="w-full px-5 py-3 rounded-xl border-2 border-foreground bg-background focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm appearance-none cursor-pointer">
                        {["Within 5 km", "Within 10 km", "Within 25 km", "No limit"].map(dist => <option key={dist} value={dist}>{dist}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-base font-bold mb-2">Availability</label>
                <div className="flex gap-2">
                  {["Weekdays", "Weekends"].map(day => (
                    <button key={day} type="button" onClick={() => toggleAvailDay(day)} className={cn("flex-1 py-2 rounded-xl font-bold border-2 border-foreground transition-all shadow-pop-sm", availDays.includes(day) ? "bg-primary text-primary-foreground" : "bg-background hover:bg-accent text-foreground/80")}>{day}</button>
                  ))}
                </div>
                <div className="flex gap-2">
                  {["Morning", "Afternoon", "Evening"].map(time => (
                    <button key={time} type="button" onClick={() => toggleAvailTime(time)} className={cn("flex-1 py-2 rounded-xl text-sm font-bold border-2 border-foreground transition-all shadow-pop-sm", availTimes.includes(time) ? "bg-green-500 text-green-950" : "bg-background hover:bg-accent text-foreground/80")}>{time}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Verification (Optional) */}
            <div className="border-2 border-foreground rounded-2xl p-4 bg-accent/20">
              <button type="button" onClick={() => setShowVerification(!showVerification)} className="w-full flex items-center justify-between font-bold text-lg focus:outline-none group">
                <span className="flex items-center gap-2"><ShieldCheck className="text-blue-500" /> ID Verification <span className="text-sm font-medium text-foreground/60">(Optional)</span></span>
                {showVerification ? <ChevronUp className="group-hover:text-primary" /> : <ChevronDown className="group-hover:text-primary" />}
              </button>
              {showVerification && (
                <div className="mt-4 pt-4 border-t-2 border-foreground/10 space-y-4 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm">Status:</span>
                    <span className={cn("px-3 py-1 rounded-full text-xs font-black border-2", verificationFile ? "bg-green-100 text-green-800 border-green-500" : "bg-yellow-100 text-yellow-800 border-yellow-500")}>
                      {verificationFile ? "Verified" : "Not Verified"}
                    </span>
                  </div>
                  <label className="flex items-center justify-center gap-2 w-full py-6 border-2 border-dashed border-foreground/40 rounded-xl bg-background cursor-pointer hover:bg-accent/50 hover:border-foreground transition-all group">
                    <Upload size={20} className="text-foreground/60 group-hover:text-primary transition-colors" />
                    <span className="font-bold text-foreground/80 group-hover:text-foreground transition-colors">{verificationFile ? verificationFile.name : "Upload Government ID"}</span>
                    <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => setVerificationFile(e.target.files?.[0] || null)} />
                  </label>
                  <p className="text-xs text-foreground/60 font-bold text-center">Uploading an ID increases trust and allows you to match with sensitive tasks.</p>
                </div>
              )}
            </div>

            {/* Short Bio */}
            <div>
              <label className="block text-base font-bold mb-2">Short Bio <span className="text-foreground/50 font-medium">(Optional)</span></label>
              <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm resize-none" placeholder="Tell us about yourself, your motivation, or past volunteering experience..." />
            </div>

            {/* Terms */}
            <div className="pt-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input type="checkbox" checked={termsAgreed} onChange={() => setTermsAgreed(!termsAgreed)} className="w-6 h-6 rounded border-2 border-foreground accent-primary" />
                <span className="font-bold text-foreground/80 group-hover:text-foreground transition-colors">I agree to the <a href="#" className="text-primary hover:underline">Terms of Service</a> & <a href="#" className="text-primary hover:underline">Privacy Policy</a> <span className="text-red-500">*</span></span>
              </label>
            </div>

          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <button type="submit" disabled={submitLoading || (!isLoginMode && !termsAgreed)}
            className="flex-1 bg-primary text-primary-foreground text-xl font-black py-4 px-6 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-60">
            {submitLoading ? <Loader2 size={22} className="animate-spin mx-auto" /> : isLoginMode ? "Sign In" : "Complete Onboarding"}
          </button>
          {!isLoginMode && (
             <button type="button" disabled={submitLoading} onClick={handleSkipForNow}
               className="flex-none bg-card text-foreground text-lg font-bold py-4 px-6 rounded-xl border-2 border-foreground shadow-pop-sm hover:-translate-y-1 hover:bg-accent active:translate-y-0 transition-all disabled:opacity-60">
               Skip for now
             </button>
          )}
        </div>
      </form>
      )}
      {!googleUser && renderModeToggle()}
    </div>
  );

  // ── COMMUNITY FORM ────────────────────────────────────────
  const renderCommunityForm = () => (
    <div className="space-y-5">
      <form onSubmit={handleEmailSubmit} className="space-y-5">
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
          <Users className="text-yellow-500" size={32} />
          {isLoginMode ? "Community Sign In" : "Community Member"}
        </h2>
        <GoogleSignInButton onClick={async () => {
          setGoogleLoading(true); setError("");
          try {
            const user = await googleSignInOnly();
            await saveGoogleProfile(user.uid, "COMMUNITY");
            goToDashboard("COMMUNITY");
          } catch (e: unknown) { setError((e as Error).message ?? "Google sign-in failed."); }
          finally { setGoogleLoading(false); }
        }} loading={googleLoading} />
        {error && <ErrorBanner message={error} />}
        <OrSeparator label={isLoginMode ? "or sign in with email" : "or sign up with email"} />
        {!isLoginMode && (
          <div>
            <label className="block text-base font-bold mb-2">Full Name</label>
            <input name="name" type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
          </div>
        )}
        <div>
          <label className="block text-base font-bold mb-2">Email</label>
          <input name="email" type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="name@example.com" />
        </div>
        <div>
          <label className="block text-base font-bold mb-2">Password</label>
          <input name="password" type="password" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
        </div>
        <button type="submit" disabled={submitLoading}
          className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-60">
          {submitLoading ? <Loader2 size={22} className="animate-spin mx-auto" /> : isLoginMode ? "Sign In" : "Sign Up & Track Reports"}
        </button>
      </form>
      {renderModeToggle()}
    </div>
  );

  // ── ROOT RENDER ───────────────────────────────────────────
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] bg-background flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-6xl mx-auto">
        {selectedRole === null ? (
          renderRoleSelection()
        ) : (
          <div className="flex items-center justify-center">
            <div className={cn(
              "w-full max-w-2xl bg-card p-8 sm:p-12 rounded-[2rem] border-2 border-foreground shadow-pop bg-white dark:bg-zinc-900 transition-all duration-300 relative",
              isAnimating ? "opacity-0 translate-x-8" : "opacity-100 translate-x-0"
            )}>
              <button onClick={handleBack} type="button"
                className="absolute left-4 top-4 sm:left-8 sm:top-8 p-3 rounded-full border-2 border-foreground shadow-pop-sm hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center focus:outline-none bg-background text-foreground group"
                aria-label="Go back to role selection">
                <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
              </button>
              <div className="pt-12 sm:pt-14">
                {selectedRole === "NGO" && renderNGOForm()}
                {selectedRole === "VOLUNTEER" && renderVolunteerForm()}
                {selectedRole === "COMMUNITY" && renderCommunityForm()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
