import React, { useState, useEffect, useRef } from "react";
import { useAuth, Role } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { 
  Camera, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, 
  Building2, Briefcase, Info, Lock, Trash2, Edit2, X, Plus, Clock, Save
} from "lucide-react";
import { storage, auth } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { updatePassword, deleteUser, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const Profile = () => {
  const { currentUser, updateRoleProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  // Progress tracking
  const [profileProgress, setProfileProgress] = useState(0);

  // Common State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [locationCityState, setLocationCityState] = useState("");

  // Volunteer State
  const [skillsList, setSkillsList] = useState(["Healthcare", "Logistics", "Teaching", "Counseling", "Tech Support", "Manual Labor"]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [customSkillInput, setCustomSkillInput] = useState("");
  const INTERESTS = ["Environment", "Education", "Healthcare", "Animal Welfare", "Disaster Relief", "Community Development"];
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [experienceLevel, setExperienceLevel] = useState("");
  const [availDays, setAvailDays] = useState<string[]>([]);
  const [availTimes, setAvailTimes] = useState<string[]>([]);
  const [commitmentType, setCommitType] = useState("");
  const [willingToTravel, setWillingToTravel] = useState(false);
  const [travelDistance, setTravelDistance] = useState("Within 5 km");
  const [bio, setBio] = useState("");
  const [isVerified, setIsVerified] = useState(false);

  // NGO State
  const [orgName, setOrgName] = useState("");
  const [orgType, setOrgType] = useState("");
  const [orgSize, setOrgSize] = useState("");
  const [registration, setRegistration] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");

  // Community Member State
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(false);

  // Security State
  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState(""); // For re-authentication if needed
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (!currentUser) return;
    const extra = currentUser.extra || {};
    
    // Common
    setName(currentUser.name || extra.name || "");
    setEmail(currentUser.email || "");
    setPhone(extra.phone || "");
    setAvatarUrl(currentUser.avatarUrl || "");
    setLocationCityState(extra.location || extra.address || "");

    // Volunteer
    if (currentUser.role === "VOLUNTEER") {
      setSelectedSkills(Array.isArray(extra.skills) ? extra.skills : []);
      setSelectedInterests(Array.isArray(extra.interests) ? extra.interests : []);
      setExperienceLevel(extra.experienceLevel || "");
      setAvailDays(extra.availability?.days || []);
      setAvailTimes(extra.availability?.times || []);
      setCommitType(extra.commitmentType || "");
      setWillingToTravel(extra.travelPreferences?.willingToTravel || false);
      setTravelDistance(extra.travelPreferences?.distance || "Within 5 km");
      setBio(extra.bio || "");
      setIsVerified(extra.isVerified || false);
    }

    // NGO
    if (currentUser.role === "NGO") {
      setOrgName(extra.orgName || "");
      setOrgType(extra.orgType || "");
      setOrgSize(extra.orgSize || "");
      setRegistration(extra.registration || "");
      setWebsite(extra.website || "");
      setDescription(extra.description || "");
      setIsVerified(extra.isVerified || false);
    }

    // Community
    if (currentUser.role === "COMMUNITY") {
      setEmailAlerts(extra.notificationPreferences?.emailAlerts ?? true);
      setSmsAlerts(extra.notificationPreferences?.smsAlerts ?? false);
    }

    calculateProgress(currentUser.role, extra);
  }, [currentUser]);

  const calculateProgress = (role: Role, extra: any) => {
    let filled = 0;
    let total = 0;
    const check = (val: any) => {
      total++;
      if (val && (Array.isArray(val) ? val.length > 0 : String(val).trim() !== "")) filled++;
    };

    check(currentUser?.name);
    check(currentUser?.email);
    check(extra.phone);
    check(currentUser?.avatarUrl);
    check(extra.location || extra.address);

    if (role === "VOLUNTEER") {
      check(extra.skills);
      check(extra.interests);
      check(extra.experienceLevel);
      check(extra.commitmentType);
      check(extra.bio);
    } else if (role === "NGO") {
      check(extra.orgName);
      check(extra.orgType);
      check(extra.orgSize);
      check(extra.registration);
      check(extra.description);
    }
    
    setProfileProgress(total > 0 ? Math.round((filled / total) * 100) : 0);
  };

  if (!currentUser) return <div className="p-8 font-black text-center text-xl">Please sign in to view your profile.</div>;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !currentUser) return;

    try {
      toast.info("Uploading image...");
      const storageRef = ref(storage, `avatars/${currentUser.uid}_${Date.now()}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setAvatarUrl(url);
      
      // Optionally save it immediately
      await updateRoleProfile(currentUser.uid, currentUser.role, { avatarUrl: url });
      toast.success("Profile picture updated!");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !isEditing) return;
    setSaving(true);
    try {
      const role = currentUser.role;
      let updates: Record<string, any> = {
        name,
        phone,
        avatarUrl,
        location: locationCityState,
      };

      if (role === "VOLUNTEER") {
        updates = { ...updates, 
          skills: selectedSkills,
          interests: selectedInterests,
          experienceLevel,
          availability: { days: availDays, times: availTimes },
          commitmentType,
          travelPreferences: { willingToTravel, distance: willingToTravel ? travelDistance : null },
          bio
        };
      } else if (role === "NGO") {
        updates = { ...updates,
          orgName,
          orgType,
          orgSize,
          registration,
          website,
          description
        };
      } else if (role === "COMMUNITY") {
        updates = { ...updates,
          notificationPreferences: { emailAlerts, smsAlerts }
        };
      }

      await updateRoleProfile(currentUser.uid, currentUser.role, updates);
      setIsEditing(false);
      calculateProgress(currentUser.role, updates);
      toast.success("Profile updated successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (!newPassword) return;
    try {
      if (auth.currentUser) {
        await updatePassword(auth.currentUser, newPassword);
        setNewPassword("");
        setCurrentPassword("");
        toast.success("Password updated successfully");
      }
    } catch (error: any) {
      if (error.code === 'auth/requires-recent-login') {
        // Try re-authenticating if they provided current password
        if (!currentPassword) {
           toast.error("Please enter your current password to confirm changes.");
           return;
        }
        try {
           const credential = EmailAuthProvider.credential(auth.currentUser!.email!, currentPassword);
           await reauthenticateWithCredential(auth.currentUser!, credential);
           await updatePassword(auth.currentUser!, newPassword);
           setNewPassword("");
           setCurrentPassword("");
           toast.success("Password updated successfully");
        } catch(e) {
           toast.error("Authentication failed. Check your current password.");
        }
      } else {
        toast.error("Failed to update password: " + error.message);
      }
    }
  };

  const handleDeleteAccount = async () => {
    try {
      if (auth.currentUser) {
        await deleteUser(auth.currentUser);
        toast.success("Account deleted successfully");
        logout();
        navigate("/");
      }
    } catch (error: any) {
       if (error.code === 'auth/requires-recent-login') {
         toast.error("This action requires recent login. Please log out and log back in, then try again.");
       } else {
         toast.error("Failed to delete account.");
       }
    }
  };

  // Common UI Handlers
  const toggleSkill = (skill: string) => isEditing && setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  const handleAddCustomSkill = () => {
    if (isEditing && customSkillInput.trim() && !skillsList.includes(customSkillInput.trim())) {
      const newSkill = customSkillInput.trim();
      setSkillsList([...skillsList, newSkill]);
      setSelectedSkills([...selectedSkills, newSkill]);
      setCustomSkillInput("");
    }
  };
  const toggleInterest = (interest: string) => isEditing && setSelectedInterests(prev => prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]);
  const toggleAvailDay = (day: string) => isEditing && setAvailDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  const toggleAvailTime = (time: string) => isEditing && setAvailTimes(prev => prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 animate-in fade-in pb-20">
      
      {/* ── PROFILE HEADER CARD ── */}
      <div className="bg-card rounded-[2rem] border-2 border-foreground shadow-pop p-8 sm:p-10 relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-8 bg-white dark:bg-zinc-900">
        
        {/* Avatar */}
        <div className="relative group shrink-0">
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-foreground overflow-hidden bg-muted flex items-center justify-center shadow-pop-sm relative">
            {avatarUrl ? (
              <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-4xl font-black text-foreground/40">{name?.slice(0, 2).toUpperCase() || "U"}</span>
            )}
            
            {/* Upload Overlay */}
            <div className={cn(
              "absolute inset-0 bg-foreground/50 flex flex-col items-center justify-center text-background opacity-0 transition-opacity cursor-pointer",
              isEditing && "group-hover:opacity-100"
            )} onClick={() => isEditing && fileInputRef.current?.click()}>
              <Camera size={32} className="mb-2" />
              <span className="text-sm font-bold">Change</span>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
          </div>
        </div>

        {/* Info & Actions */}
        <div className="flex-1 text-center md:text-left flex flex-col justify-center w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center md:items-start gap-4 mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-black mb-2 flex items-center justify-center md:justify-start gap-3">
                {name || "Anonymous User"}
                {(currentUser.role === "VOLUNTEER" || currentUser.role === "NGO") && isVerified && (
                  <ShieldCheck className="text-blue-500" size={28} />
                )}
              </h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <span className="px-3 py-1 rounded-md text-xs font-black uppercase tracking-widest bg-primary text-primary-foreground border-2 border-foreground">
                  {currentUser.role}
                </span>
                <span className="text-foreground/60 font-bold flex items-center gap-1">
                  <Mail size={16} /> {email}
                </span>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {!isEditing ? (
                <button type="button" onClick={() => setIsEditing(true)}
                  className="px-6 py-3 bg-foreground text-background font-black rounded-xl border-2 border-foreground shadow-pop-sm hover:-translate-y-1 hover:shadow-pop transition-all flex items-center gap-2">
                  <Edit2 size={18} /> Edit Profile
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => { setIsEditing(false); window.location.reload(); }}
                    className="px-4 py-3 bg-card text-foreground font-black rounded-xl border-2 border-foreground hover:bg-accent transition-all">
                    Cancel
                  </button>
                  <button type="button" onClick={handleSave} disabled={saving}
                    className="px-6 py-3 bg-primary text-primary-foreground font-black rounded-xl border-2 border-foreground shadow-pop-sm hover:-translate-y-1 hover:shadow-pop transition-all flex items-center gap-2 disabled:opacity-60">
                    {saving ? "Saving..." : <><Save size={18} /> Save Changes</>}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md mt-4">
             <div className="flex justify-between text-xs font-bold mb-1 uppercase tracking-widest">
               <span>Profile Completion</span>
               <span>{profileProgress}%</span>
             </div>
             <div className="h-3 w-full bg-accent rounded-full border-2 border-foreground overflow-hidden">
                <div className="h-full bg-green-500 transition-all duration-500 ease-out border-r-2 border-foreground" style={{ width: `${profileProgress}%` }} />
             </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* ── PERSONAL INFORMATION ── */}
        <div className="bg-card rounded-3xl border-2 border-foreground p-8 shadow-pop-sm bg-white dark:bg-zinc-900">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-2 border-b-2 border-foreground/10 pb-4">
            <Info size={28} className="text-primary" /> Personal Information
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2">Full Name</label>
              <input value={name} onChange={e => setName(e.target.value)} disabled={!isEditing}
                className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" />
            </div>
            <div>
              <label className="block text-sm font-bold uppercase tracking-widest mb-2">Phone Number</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} disabled={!isEditing}
                className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="+1 234 567 8900" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-bold uppercase tracking-widest mb-2">Location (City, State)</label>
              <input value={locationCityState} onChange={e => setLocationCityState(e.target.value)} disabled={!isEditing}
                className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all" placeholder="New York, NY" />
            </div>
          </div>

          {/* ── VOLUNTEER SPECIFIC ── */}
          {currentUser.role === "VOLUNTEER" && (
            <div className="space-y-8 border-t-2 border-foreground/10 pt-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-3">Experience Level</label>
                  <div className="flex gap-4">
                    {["Beginner", "Intermediate", "Expert"].map(level => (
                      <label key={level} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" value={level} checked={experienceLevel === level} disabled={!isEditing} onChange={() => setExperienceLevel(level)} className="w-5 h-5 border-2 border-foreground accent-primary disabled:opacity-50" />
                        <span className={cn("font-bold", isEditing && "group-hover:text-primary transition-colors")}>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-3">Commitment Type</label>
                  <div className="flex gap-4">
                    {["One-time", "Part-time", "Full-time"].map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer group">
                        <input type="radio" value={type} checked={commitmentType === type} disabled={!isEditing} onChange={() => setCommitType(type)} className="w-5 h-5 border-2 border-foreground accent-primary disabled:opacity-50" />
                        <span className={cn("font-bold", isEditing && "group-hover:text-primary transition-colors")}>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-3">Skills</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {skillsList.map(skill => (
                    <button key={skill} type="button" onClick={() => toggleSkill(skill)} disabled={!isEditing}
                      className={cn("px-4 py-2 rounded-full text-sm font-black border-2 border-foreground transition-all shadow-pop-sm disabled:cursor-not-allowed",
                        selectedSkills.includes(skill) ? "bg-primary text-primary-foreground" : "bg-background text-foreground/80",
                        isEditing && "hover:-translate-y-0.5 cursor-pointer")}>
                      {selectedSkills.includes(skill) && <CheckCircle2 size={16} className="inline mr-1" />}
                      {skill}
                    </button>
                  ))}
                </div>
                {isEditing && (
                  <div className="flex max-w-sm gap-2 mt-2">
                    <input type="text" value={customSkillInput} onChange={e => setCustomSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCustomSkill())} placeholder="+ Add Custom Skill" className="flex-1 px-4 py-2 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold text-sm" />
                    <button type="button" onClick={handleAddCustomSkill} className="px-4 py-2 bg-foreground text-background font-black rounded-xl hover:bg-foreground/80 transition-all border-2 border-foreground text-sm">Add</button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-3">Interests</label>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map(interest => (
                    <button key={interest} type="button" onClick={() => toggleInterest(interest)} disabled={!isEditing}
                      className={cn("px-4 py-2 rounded-xl text-sm font-black border-2 border-foreground transition-all shadow-pop-sm disabled:cursor-not-allowed",
                        selectedInterests.includes(interest) ? "bg-yellow-400 text-yellow-950" : "bg-background text-foreground/80",
                        isEditing && "hover:-translate-y-0.5 cursor-pointer")}>
                      {selectedInterests.includes(interest) && <CheckCircle2 size={16} className="inline mr-1" />}
                      {interest}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-3">Availability</label>
                  <div className="flex gap-2 mb-3">
                    {["Weekdays", "Weekends"].map(day => (
                      <button key={day} type="button" onClick={() => toggleAvailDay(day)} disabled={!isEditing} className={cn("flex-1 py-2 rounded-xl font-bold border-2 border-foreground transition-all shadow-pop-sm disabled:cursor-not-allowed", availDays.includes(day) ? "bg-primary text-primary-foreground" : "bg-background text-foreground/80", isEditing && "hover:bg-accent")}>{day}</button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    {["Morning", "Afternoon", "Evening"].map(time => (
                      <button key={time} type="button" onClick={() => toggleAvailTime(time)} disabled={!isEditing} className={cn("flex-1 py-2 rounded-xl text-sm font-bold border-2 border-foreground transition-all shadow-pop-sm disabled:cursor-not-allowed", availTimes.includes(time) ? "bg-green-500 text-green-950" : "bg-background text-foreground/80", isEditing && "hover:bg-accent")}>{time}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-3">Travel Preferences</label>
                  <label className="flex items-center gap-3 cursor-pointer group mb-3">
                    <input type="checkbox" checked={willingToTravel} disabled={!isEditing} onChange={() => setWillingToTravel(!willingToTravel)} className="w-5 h-5 rounded border-2 border-foreground accent-primary disabled:opacity-50" />
                    <span className={cn("font-bold", isEditing && "group-hover:text-primary transition-colors")}>Willing to travel</span>
                  </label>
                  {willingToTravel && (
                    <select value={travelDistance} disabled={!isEditing} onChange={e => setTravelDistance(e.target.value)} className="w-full px-5 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted focus:ring-2 focus:ring-primary font-bold shadow-pop-sm appearance-none">
                      {["Within 5 km", "Within 10 km", "Within 25 km", "No limit"].map(dist => <option key={dist} value={dist}>{dist}</option>)}
                    </select>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2">Short Bio</label>
                <textarea value={bio} onChange={e => setBio(e.target.value)} disabled={!isEditing} rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted focus:ring-2 focus:ring-primary font-bold shadow-pop-sm transition-all resize-none" placeholder="Tell us about your background..." />
              </div>

              <div className="flex items-center gap-4 bg-accent/20 p-4 rounded-xl border-2 border-foreground">
                <ShieldCheck size={32} className={isVerified ? "text-green-500" : "text-yellow-500"} />
                <div>
                  <p className="font-black">Verification Status</p>
                  <p className={cn("text-sm font-bold", isVerified ? "text-green-600" : "text-yellow-600")}>
                    {isVerified ? "Your ID has been verified." : "You are not verified yet. Visit the settings to upload your ID."}
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* ── NGO SPECIFIC ── */}
          {currentUser.role === "NGO" && (
             <div className="space-y-6 border-t-2 border-foreground/10 pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">Organization Name</label>
                    <input value={orgName} onChange={e => setOrgName(e.target.value)} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">Registration ID / License</label>
                    <input value={registration} onChange={e => setRegistration(e.target.value)} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">Organization Type</label>
                    <select value={orgType} onChange={e => setOrgType(e.target.value)} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm appearance-none">
                      <option value="">Select Type...</option>
                      {["Education", "Healthcare", "Disaster Relief", "Animal Welfare", "Community Development", "Other"].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">Organization Size</label>
                    <select value={orgSize} onChange={e => setOrgSize(e.target.value)} disabled={!isEditing} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm appearance-none">
                      <option value="">Select Size...</option>
                      {["Small (1-10)", "Medium (11-50)", "Large (50+)"].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">Website</label>
                    <input value={website} onChange={e => setWebsite(e.target.value)} disabled={!isEditing} placeholder="https://" className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold uppercase tracking-widest mb-2">About NGO</label>
                    <textarea value={description} onChange={e => setDescription(e.target.value)} disabled={!isEditing} rows={4} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background disabled:bg-muted font-bold shadow-pop-sm resize-none" placeholder="Describe your mission..." />
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-accent/20 p-4 rounded-xl border-2 border-foreground">
                  <ShieldCheck size={32} className={isVerified ? "text-green-500" : "text-yellow-500"} />
                  <div>
                    <p className="font-black">Verification Status</p>
                    <p className={cn("text-sm font-bold", isVerified ? "text-green-600" : "text-yellow-600")}>
                      {isVerified ? "Verified Organization." : "Pending Verification. Please contact support."}
                    </p>
                  </div>
                </div>
             </div>
          )}

          {/* ── COMMUNITY MEMBER SPECIFIC ── */}
          {currentUser.role === "COMMUNITY" && (
             <div className="space-y-6 border-t-2 border-foreground/10 pt-6">
                <div>
                  <h3 className="font-black text-lg mb-4">Notification Preferences</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-4 rounded-xl border-2 border-foreground bg-background cursor-pointer group">
                      <span className="font-bold flex items-center gap-2"><Mail size={18}/> Email Alerts</span>
                      <input type="checkbox" checked={emailAlerts} disabled={!isEditing} onChange={() => setEmailAlerts(!emailAlerts)} className="w-5 h-5 rounded border-2 border-foreground accent-primary disabled:opacity-50" />
                    </label>
                    <label className="flex items-center justify-between p-4 rounded-xl border-2 border-foreground bg-background cursor-pointer group">
                      <span className="font-bold flex items-center gap-2"><Phone size={18}/> SMS Alerts</span>
                      <input type="checkbox" checked={smsAlerts} disabled={!isEditing} onChange={() => setSmsAlerts(!smsAlerts)} className="w-5 h-5 rounded border-2 border-foreground accent-primary disabled:opacity-50" />
                    </label>
                  </div>
                </div>

                <div>
                  <h3 className="font-black text-lg mb-4">Report History Summary</h3>
                  <div className="bg-muted rounded-xl p-6 border-2 border-foreground/20 text-center">
                     <p className="text-4xl font-black mb-1">0</p>
                     <p className="text-sm font-bold text-foreground/60 uppercase tracking-widest">Issues Reported</p>
                  </div>
                </div>
             </div>
          )}
        </div>

        {/* ── SECURITY SETTINGS ── */}
        <div className="bg-card rounded-3xl border-2 border-foreground p-8 shadow-pop-sm bg-white dark:bg-zinc-900">
          <h2 className="text-2xl font-black mb-6 flex items-center gap-2 border-b-2 border-foreground/10 pb-4">
            <Lock size={28} className="text-red-500" /> Security & Account
          </h2>
          
          <div className="space-y-6">
            <div className="p-6 rounded-xl border-2 border-foreground bg-accent/10">
               <h3 className="font-black text-lg mb-2">Change Password</h3>
               <p className="text-sm text-foreground/70 font-medium mb-4">Update your password to keep your account secure.</p>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                 <div>
                   <label className="block text-xs font-bold uppercase tracking-widest mb-2">Current Password (if required)</label>
                   <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background font-bold shadow-pop-sm" placeholder="••••••••" />
                 </div>
                 <div>
                   <label className="block text-xs font-bold uppercase tracking-widest mb-2">New Password</label>
                   <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full px-4 py-3 rounded-xl border-2 border-foreground bg-background font-bold shadow-pop-sm" placeholder="••••••••" />
                 </div>
               </div>
               <button type="button" onClick={handleUpdatePassword} disabled={!newPassword} className="mt-4 px-6 py-3 bg-foreground text-background font-black rounded-xl border-2 border-foreground shadow-pop-sm hover:-translate-y-1 hover:shadow-pop transition-all disabled:opacity-50">
                 Update Password
               </button>
            </div>

            <div className="p-6 rounded-xl border-2 border-red-500/50 bg-red-50 dark:bg-red-950/20">
               <h3 className="font-black text-lg text-red-600 dark:text-red-400 mb-2">Danger Zone</h3>
               <p className="text-sm text-red-600/80 dark:text-red-400/80 font-medium mb-4">Once you delete your account, there is no going back. Please be certain.</p>
               
               {!showDeleteConfirm ? (
                 <button type="button" onClick={() => setShowDeleteConfirm(true)} className="px-6 py-3 bg-red-500 text-white font-black rounded-xl border-2 border-red-700 shadow-pop-sm hover:-translate-y-1 hover:shadow-pop transition-all flex items-center gap-2">
                   <Trash2 size={18} /> Delete Account
                 </button>
               ) : (
                 <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border-2 border-red-500">
                    <p className="font-bold mb-4">Are you absolutely sure?</p>
                    <div className="flex gap-3">
                      <button type="button" onClick={handleDeleteAccount} className="px-4 py-2 bg-red-500 text-white font-black rounded-lg border-2 border-red-700 hover:bg-red-600">Yes, Delete</button>
                      <button type="button" onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 bg-muted text-foreground font-black rounded-lg border-2 border-foreground hover:bg-accent">Cancel</button>
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};

export default Profile;
