import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Github, Linkedin, Globe, Twitter, Mail, Target, HandshakeIcon, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const team = [
  {
    name: "M KISHORE",
    role: "Full Stack Developer",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=transparent",
    socials: { github: "https://github.com/KISHORE0709-LEO", linkedin: "https://www.linkedin.com/in/m-kishore-417b8b193/", portfolio: "https://portfolio-gray-delta-20.vercel.app/", twitter: "https://x.com/Kishore_0709", email: "kishoremurali0726@gmail.com" },
    accent: "bg-primary"
  },
  {
    name: "CH V SNEHA",
    role: "AI/ML Enthusiast",
    avatar: "https://api.dicebear.com/7.x/notionists/svg?seed=Mia&backgroundColor=transparent",
    socials: { github: "https://github.com/chv-sneha", linkedin: "https://www.linkedin.com/in/ch-v-sneha-6ba7792a0/", portfolio: "https://sneha-s-digital-canvas.vercel.app/", twitter: "https://x.com/chvsneha2310", email: "chvsneha2310@gmail.com" },
    accent: "bg-secondary"
  }
];

const partners = [
    { name: "Global Relief Fund", type: "NGO Partner", bg: "bg-primary" },
    { name: "MedAssist Intl", type: "Medical Partner", bg: "bg-secondary" },
    { name: "Logistics Direct", type: "Supply Chain", bg: "bg-accent" },
    { name: "Tech for Good", type: "Technology Partner", bg: "bg-foreground text-background" },
];

const About = () => {
    const { hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const id = hash.replace("#", "");
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }, 100);
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }, [hash]);

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="container-tight mx-auto pt-24 mt-16 md:mt-20 space-y-32">

        {/* ── MISSION SECTION ─────────────────────────────────── */}
        <section id="mission" className="scroll-mt-32 max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-accent-foreground border-2 border-foreground shadow-pop-sm text-sm font-bold mb-8">
                <Target size={18} /> Our Mission
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight leading-tight text-foreground text-balance">
                Bridging the gap between <span className="bg-primary text-primary-foreground px-4 py-1 rounded-2xl border-2 border-foreground shadow-pop inline-block -rotate-1">need</span> and <span className="bg-secondary text-secondary-foreground px-4 py-1 rounded-2xl border-2 border-foreground shadow-pop inline-block rotate-2">action</span>.
            </h1>
            <p className="mt-8 text-xl text-muted-foreground font-medium leading-relaxed">
                HopeConnect is a centralized community coordination platform designed to turn fragmented data into real-time impact. We empower NGOs, mobilize volunteers, and ensure that when a community cries out for help, the right people are instantly alerted to provide it.
            </p>
        </section>

        {/* ── TEAM SECTION ───────────────────────────────────── */}
        <section id="team" className="scroll-mt-32">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4">
                    Meet the Developers
                </h2>
                <p className="text-xl text-muted-foreground font-medium">The engineers behind the platform.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 max-w-5xl mx-auto">
            {team.map((member, index) => (
                <article
                key={index}
                className="group bg-card border-2 border-foreground rounded-[2rem] p-10 md:p-14 shadow-pop hover:shadow-pop-lg hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
                >
                {/* Avatar Size */}
                <div className="relative mb-8">
                    <div className={cn("w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-foreground shadow-pop-sm overflow-hidden grid place-items-center", member.accent)}>
                    <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-[120%] h-[120%] object-cover group-hover:scale-110 transition-transform duration-300 translate-y-2"
                    />
                    </div>
                </div>

                <h3 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">{member.name}</h3>
                <p className="text-base md:text-lg font-bold text-muted-foreground mt-2 mb-8 uppercase tracking-widest">{member.role}</p>

                <div className="flex flex-wrap justify-center gap-4 lg:gap-5 mt-auto">
                    <a href={member.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-foreground bg-background shadow-pop-sm flex items-center justify-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                    <Github size={24} strokeWidth={2.5} />
                    </a>
                    <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-foreground bg-background shadow-pop-sm flex items-center justify-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                    <Linkedin size={24} strokeWidth={2.5} />
                    </a>
                    <a href={member.socials.portfolio} target="_blank" rel="noopener noreferrer" aria-label="Portfolio" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-foreground bg-background shadow-pop-sm flex items-center justify-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                    <Globe size={24} strokeWidth={2.5} />
                    </a>
                    <a href={member.socials.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-foreground bg-background shadow-pop-sm flex items-center justify-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                    <Twitter size={24} strokeWidth={2.5} />
                    </a>
                    <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.socials.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Email"
                    className="w-12 h-12 md:w-14 md:h-14 rounded-2xl border-2 border-foreground bg-background shadow-pop-sm flex items-center justify-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground"
                    >
                    <Mail size={24} strokeWidth={2.5} />
                    </a>
                </div>
                </article>
            ))}
            </div>
        </section>

        {/* ── PARTNERS SECTION ────────────────────────────────── */}
        <section id="partners" className="scroll-mt-32 max-w-5xl mx-auto">
            <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground border-2 border-foreground shadow-pop-sm text-sm font-bold mb-6">
                    <HandshakeIcon size={18} /> Coalition
                </div>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground">
                    Trusted Partners
                </h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {partners.map(p => (
                    <div key={p.name} className={cn("rounded-2xl border-2 border-foreground shadow-pop p-6 flex flex-col items-center justify-center text-center h-40 transition-transform hover:-translate-y-1", p.bg)}>
                        <h3 className="text-xl font-black leading-tight mb-2">{p.name}</h3>
                        <p className="text-sm font-bold opacity-80 uppercase tracking-wider">{p.type}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* ── CONTACT SECTION ─────────────────────────────────── */}
        <section id="contact" className="scroll-mt-32 max-w-2xl mx-auto text-center bg-card border-2 border-foreground shadow-pop rounded-[3rem] p-12 md:p-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2rem] bg-accent text-accent-foreground border-2 border-foreground shadow-pop-sm mb-6 rotate-3 hover:-rotate-3 transition-transform">
                <MessageSquare size={36} strokeWidth={2.5} />
            </div>
            <h2 className="text-4xl font-black mb-4">Let's Talk</h2>
            <p className="text-lg text-muted-foreground font-medium mb-8">
                Have a question about partnering, volunteering, or using the platform? 
            </p>
            <a href="mailto:contact@hopeconnect.org" className="inline-block bg-primary text-primary-foreground font-black text-xl px-10 py-5 rounded-2xl border-2 border-foreground shadow-pop hover:shadow-pop-lg hover:-translate-y-1 active:translate-y-0 transition-all">
                contact@hopeconnect.org
            </a>
        </section>

      </div>
    </div>
  );
};

export default About;
