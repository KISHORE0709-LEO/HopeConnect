import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { History, Clock, CheckCircle2 } from "lucide-react";

const Profile = () => {
  const { currentUser, updateRoleProfile } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);

  // Volunteer fields
  const [name, setName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [skills, setSkills] = useState("");
  const [availability, setAvailability] = useState("");
  const [bio, setBio] = useState("");

  // NGO fields
  const [orgName, setOrgName] = useState("");
  const [registration, setRegistration] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [logoUrl, setLogoUrl] = useState("");

  // Community fields
  const [phone, setPhone] = useState("");
  const [householdSize, setHouseholdSize] = useState("");

  useEffect(() => {
    if (!currentUser) return;
    const extra = currentUser.extra || {};
    // common
    setName(currentUser.name || "");
    setAvatarUrl(currentUser.avatarUrl || "");

    // volunteer
    setSkills((extra.skills && Array.isArray(extra.skills)) ? (extra.skills.join(", ")) : (extra.skills || ""));
    setAvailability(extra.availability || "");
    setBio(extra.bio || "");

    // ngo
    setOrgName(extra.orgName || currentUser.name || "");
    setRegistration(extra.registration || "");
    setContactEmail(extra.contactEmail || currentUser.email || "");
    setAddress(extra.address || "");
    setDescription(extra.description || "");
    setLogoUrl(extra.logoUrl || currentUser.avatarUrl || "");

    // community
    setPhone(extra.phone || "");
    setHouseholdSize(extra.householdSize ? String(extra.householdSize) : "");
  }, [currentUser]);

  if (!currentUser) return <div className="p-8">Please sign in to edit your profile.</div>;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    setSaving(true);
    try {
      const role = currentUser.role;
      let updates: Record<string, any> = {};
      if (role === "VOLUNTEER") {
        updates = {
          name,
          avatarUrl,
          skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
          availability,
          bio,
        };
      } else if (role === "NGO") {
        updates = {
          name: orgName,
          avatarUrl: logoUrl,
          orgName,
          registration,
          contactEmail,
          address,
          description,
          logoUrl,
        };
      } else if (role === "COMMUNITY") {
        updates = {
          name,
          avatarUrl,
          address,
          phone,
          householdSize: householdSize ? Number(householdSize) : null,
        };
      }
      await updateRoleProfile(currentUser.uid, currentUser.role, updates);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h2 className="text-2xl font-black mb-6">Profile — {currentUser.role}</h2>
      <form onSubmit={handleSave} className="space-y-6">
        {/* Common header */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-foreground">
            {avatarUrl ? <img src={avatarUrl} alt={name} className="w-full h-full object-cover" /> : (
              <div className="w-full h-full bg-background flex items-center justify-center text-foreground">No</div>
            )}
          </div>
          <div className="flex-1">
            <label className="text-xs font-black uppercase tracking-widest">Display name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            <label className="text-xs font-black uppercase tracking-widest mt-3 block">Avatar URL</label>
            <input value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
          </div>
        </div>

        {currentUser.role === "VOLUNTEER" && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Skills (comma separated)</label>
              <input value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Availability</label>
              <input value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder="Weekdays, Evenings, Weekends" className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Short bio</label>
              <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" rows={4} />
            </div>
          </div>
        )}

        {currentUser.role === "NGO" && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Organization name</label>
              <input value={orgName} onChange={(e) => setOrgName(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-widest">Registration #</label>
                <input value={registration} onChange={(e) => setRegistration(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest">Contact email</label>
                <input value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
              </div>
            </div>
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" rows={4} />
            </div>
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Logo URL</label>
              <input value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
          </div>
        )}

        {currentUser.role === "COMMUNITY" && (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-black uppercase tracking-widest">Address</label>
              <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-black uppercase tracking-widest">Phone</label>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest">Household size</label>
                <input value={householdSize} onChange={(e) => setHouseholdSize(e.target.value)} className="w-full mt-2 p-3 rounded-xl border-2 border-foreground bg-background" />
              </div>
            </div>
          </div>
        )}

        <div className="pt-4 flex items-center gap-3">
          <button type="submit" className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-black" disabled={saving}>
            {saving ? "Saving..." : "Save Profile"}
          </button>
          <button type="button" onClick={() => navigate(-1)} className="px-4 py-3 rounded-2xl border-2 border-foreground font-black">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
