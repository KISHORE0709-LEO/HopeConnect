import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Building2, ArrowLeft, Loader2, Eye, EyeOff, Upload, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { storage } from "@/lib/firebase";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from "sonner";

const NgoAuth = () => {
  const { loginWithEmail, signupWithEmail, resetPassword, googleSignInOnly, saveGoogleProfile } = useAuth();
  const navigate = useNavigate();

  const [isLoginMode, setIsLoginMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [orgName, setOrgName] = useState("");
  const [orgType, setOrgType] = useState("");
  const [registration, setRegistration] = useState("");
  const [website, setWebsite] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // File upload state
  const [proofFile, setProofFile] = useState<File | null>(null);

  const validatePassword = (pass: string) => {
    return pass.length >= 8 && /[A-Z]/.test(pass) && /\d/.test(pass) && /[!@#$%^&*(),.?":{}|<>]/.test(pass);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLoginMode) {
        await loginWithEmail(email, password, "NGO", rememberMe);
        toast.success("Successfully logged in!");
        navigate("/dashboard/ngo");
      } else {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        if (!validatePassword(password)) {
          throw new Error("Password must be at least 8 chars, 1 uppercase, 1 number, and 1 special character.");
        }
        if (!agreed) {
          throw new Error("You must agree to the Terms & Privacy Policy and confirm registration.");
        }

        let proofUrl = "";
        if (proofFile) {
          const fileRef = ref(storage, `ngo_proofs/${Date.now()}_${proofFile.name}`);
          await uploadBytes(fileRef, proofFile);
          proofUrl = await getDownloadURL(fileRef);
        }

        const extraData = {
          orgName,
          orgType,
          registration,
          website,
          proofUrl,
          verified: false
        };

        await signupWithEmail(email, password, name, "NGO", extraData);
        toast.success("NGO account created successfully!");
        navigate("/dashboard/ngo");
      }
    } catch (e: any) {
      setError(e.message || "Authentication failed.");
      toast.error("Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError("");
    try {
      const user = await googleSignInOnly();
      // To keep it simple, we just save profile with default verified false
      // If we wanted full NGO fields with Google, we'd need a multi-step form.
      await saveGoogleProfile(user.uid, "NGO", { verified: false });
      toast.success("Signed in with Google!");
      navigate("/dashboard/ngo");
    } catch (e: any) {
      setError(e.message || "Google sign-in failed.");
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email address to reset password.");
      return;
    }
    try {
      await resetPassword(email);
      toast.success("Password reset link sent to your email.");
    } catch (e: any) {
      setError(e.message || "Failed to send reset email.");
    }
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

  return (
    <div className="w-full min-h-screen bg-background flex flex-col items-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl bg-card p-8 sm:p-12 rounded-[2rem] border-2 border-foreground shadow-pop bg-white relative mt-8">
        <button onClick={() => navigate(-1)} type="button"
          className="absolute left-4 top-4 sm:left-8 sm:top-8 p-3 rounded-full border-2 border-foreground shadow-pop-sm hover:bg-accent hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center focus:outline-none bg-background text-foreground group"
          aria-label="Go back">
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="pt-12 sm:pt-14 space-y-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center border-2 border-foreground shadow-pop-sm">
                <Building2 size={32} />
              </div>
            </div>
            <h2 className="text-3xl font-black text-foreground">NGO Admin Access</h2>
            <p className="text-foreground/70 font-bold mt-2">
              {isLoginMode ? "Sign in to manage your organization" : "Create an account for your NGO"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full flex items-center justify-center gap-3 bg-white text-foreground text-base font-black py-4 px-6 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {googleLoading ? <Loader2 size={22} className="animate-spin text-foreground/60" /> : <GoogleLogo />}
            <span>{googleLoading ? "Connecting to Google…" : "Continue with Google"}</span>
          </button>

          <div className="relative flex py-3 items-center">
            <div className="flex-grow border-t-2 border-foreground/30" />
            <span className="flex-shrink-0 mx-4 text-foreground/60 font-bold text-xs uppercase tracking-widest bg-card px-2 py-1 rounded-md border border-foreground/20">
              OR CONTINUE WITH EMAIL
            </span>
            <div className="flex-grow border-t-2 border-foreground/30" />
          </div>

          {error && (
            <div className="w-full px-4 py-3 rounded-xl border-2 border-red-400 bg-red-50 text-red-700 text-sm font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleEmailSubmit} className="space-y-5">
            {!isLoginMode && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-base font-bold mb-2">Full Name *</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-base font-bold mb-2">Work Email *</label>
                  <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@ngo.org" />
                </div>
              </div>
            )}

            {isLoginMode && (
              <div>
                <label className="block text-base font-bold mb-2">Email *</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="jane@ngo.org" />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-bold mb-2">Password *</label>
                <div className="relative">
                  <input value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} required className="w-full px-5 py-4 pr-12 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-4 text-foreground/60 hover:text-foreground">
                    {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                  </button>
                </div>
                {!isLoginMode && <p className="text-xs text-foreground/60 font-bold mt-2">Min 8 chars, 1 uppercase, 1 number, 1 special char</p>}
              </div>

              {!isLoginMode && (
                <div>
                  <label className="block text-base font-bold mb-2">Confirm Password *</label>
                  <div className="relative">
                    <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type={showConfirmPassword ? "text" : "password"} required className="w-full px-5 py-4 pr-12 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="••••••••" />
                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-4 text-foreground/60 hover:text-foreground">
                      {showConfirmPassword ? <EyeOff size={24} /> : <Eye size={24} />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {!isLoginMode && (
              <>
                <div className="pt-4 border-t-2 border-foreground/10 space-y-4">
                  <h3 className="font-black text-lg">Organization Details</h3>
                  <div>
                    <label className="block text-base font-bold mb-2">Organization Name *</label>
                    <input value={orgName} onChange={(e) => setOrgName(e.target.value)} type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. Red Cross" />
                  </div>
                  <div>
                    <label className="block text-base font-bold mb-2">Organization Type *</label>
                    <select value={orgType} onChange={(e) => setOrgType(e.target.value)} required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm appearance-none">
                      <option value="">Select Type...</option>
                      {["Education", "Health", "Disaster Relief", "Animal Welfare", "Community Development", "Other"].map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-base font-bold mb-2">Registration ID / License Number *</label>
                    <input value={registration} onChange={(e) => setRegistration(e.target.value)} type="text" required className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="e.g. REG-12345" />
                  </div>
                  <div>
                    <label className="block text-base font-bold mb-2">Website (Optional)</label>
                    <input value={website} onChange={(e) => setWebsite(e.target.value)} type="text" className="w-full px-5 py-4 rounded-xl border-2 border-foreground bg-input/50 focus:outline-none focus:ring-2 focus:ring-primary font-bold shadow-pop-sm" placeholder="https://" />
                  </div>

                  <div>
                    <label className="block text-base font-bold mb-2">Upload Registration Proof (Optional)</label>
                    <label className="flex items-center justify-center gap-2 w-full py-6 border-2 border-dashed border-foreground/40 rounded-xl bg-background cursor-pointer hover:bg-accent/50 hover:border-foreground transition-all group">
                      {proofFile ? <CheckCircle2 className="text-green-500" /> : <Upload size={20} className="text-foreground/60 group-hover:text-primary transition-colors" />}
                      <span className="font-bold text-foreground/80 group-hover:text-foreground transition-colors">{proofFile ? proofFile.name : "Choose File (PDF/Image)"}</span>
                      <input type="file" accept="image/*,.pdf" className="hidden" onChange={(e) => setProofFile(e.target.files?.[0] || null)} />
                    </label>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} className="w-6 h-6 rounded border-2 border-foreground accent-primary" />
                    <span className="font-bold text-foreground/80 group-hover:text-foreground transition-colors">I confirm this is a registered organization and agree to Terms & Privacy Policy *</span>
                  </label>
                </div>
              </>
            )}

            {isLoginMode && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" checked={rememberMe} onChange={() => setRememberMe(!rememberMe)} className="w-5 h-5 rounded border-2 border-foreground accent-primary" />
                  <span className="font-bold text-sm text-foreground/80 group-hover:text-foreground">Remember Me</span>
                </label>
                <button type="button" onClick={handleForgotPassword} className="text-sm font-bold text-primary hover:underline">Forgot Password?</button>
              </div>
            )}

            <button type="submit" disabled={loading}
              className="w-full bg-primary text-primary-foreground text-xl font-black py-4 rounded-xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all disabled:opacity-60">
              {loading ? <Loader2 size={22} className="animate-spin mx-auto" /> : isLoginMode ? "Login to Dashboard" : "Create NGO Account"}
            </button>
          </form>

          <div className="mt-8 text-center text-lg sm:text-xl">
            <span className="text-foreground/80 font-bold">
              {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            </span>
            <button type="button" onClick={() => { setIsLoginMode(!isLoginMode); setError(""); }}
              className="text-primary font-black hover:underline ml-2">
              {isLoginMode ? "Sign up" : "Sign in"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NgoAuth;
