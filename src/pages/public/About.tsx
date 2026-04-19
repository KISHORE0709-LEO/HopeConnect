import React from "react";
import { Github, Linkedin, Briefcase, Mail } from "lucide-react";

const team = [
  {
    name: "M KISHORE",
    role: "Full Stack Developer",
    avatar: "https://ui-avatars.com/api/?name=M+K&background=73c2ea&color=fff&size=150",
    socials: { github: "#", linkedin: "#", portfolio: "#", email: "#" },
    accent: "bg-primary"
  },
  {
    name: "CH V SNEHA",
    role: "AI/ML Enthusiast",
    avatar: "https://ui-avatars.com/api/?name=C+S&background=facc15&color=fff&size=150",
    socials: { github: "#", linkedin: "#", portfolio: "#", email: "#" },
    accent: "bg-secondary"
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="container-tight mx-auto pt-10 pb-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-foreground">
            Built <span className="bg-primary text-primary-foreground px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">By</span>
          </h1>
        </div>

        {/* Built By Section Header */}
        <div className="text-center mb-12 mt-20">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">
            Meet the Developers
          </h2>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member, index) => (
            <article
              key={index}
              className="group bg-card border-2 border-foreground rounded-2xl p-8 shadow-pop hover:shadow-pop-lg hover:-translate-y-1 transition-all duration-200 flex flex-col items-center text-center"
            >
              <div className="relative mb-6">
                <div className={`w-28 h-28 rounded-full border-2 border-foreground shadow-pop-sm overflow-hidden ${member.accent} grid place-items-center`}>
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
              </div>

              <h3 className="text-2xl font-black tracking-tight text-foreground">{member.name}</h3>
              <p className="text-sm font-bold text-muted-foreground mt-1 mb-6 uppercase tracking-wider">{member.role}</p>

              <div className="flex gap-4 mt-auto">
                <a href={member.socials.github} aria-label="GitHub" className="w-10 h-10 rounded-xl border-2 border-foreground bg-background shadow-pop-sm grid place-items-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                  <Github size={20} strokeWidth={2.5} />
                </a>
                <a href={member.socials.linkedin} aria-label="LinkedIn" className="w-10 h-10 rounded-xl border-2 border-foreground bg-background shadow-pop-sm grid place-items-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                  <Linkedin size={20} strokeWidth={2.5} />
                </a>
                <a href={member.socials.portfolio} aria-label="Portfolio" className="w-10 h-10 rounded-xl border-2 border-foreground bg-background shadow-pop-sm grid place-items-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                  <Briefcase size={20} strokeWidth={2.5} />
                </a>
                <a href={member.socials.email} aria-label="Email" className="w-10 h-10 rounded-xl border-2 border-foreground bg-background shadow-pop-sm grid place-items-center hover:-translate-y-1 hover:shadow-pop transition-all text-foreground">
                  <Mail size={20} strokeWidth={2.5} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-base text-muted-foreground font-medium mb-4">
            Feel free to connect with us anytime! 👋
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
