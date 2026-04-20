import React from "react";
import { Github, Linkedin, Globe, Twitter, Mail } from "lucide-react";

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

const About = () => {
  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="container-tight mx-auto pt-12 pb-6">

        {/* Combined Headers without massive gaps */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight text-foreground mb-6">
            Built <span className="bg-primary text-primary-foreground px-4 rounded-2xl border-2 border-foreground shadow-pop inline-block">By</span>
          </h1>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-muted-foreground">
            Meet the Developers
          </h2>
        </div>

        {/* Team Cards Container (Increased max-width for larger cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 max-w-5xl mx-auto">
          {team.map((member, index) => (
            <article
              key={index}
              className="group bg-card border-2 border-foreground rounded-[2rem] p-10 md:p-14 shadow-pop hover:shadow-pop-lg hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center"
            >
              {/* Increased Avatar Size */}
              <div className="relative mb-8">
                <div className={`w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-foreground shadow-pop-sm overflow-hidden ${member.accent} grid place-items-center`}>
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-[120%] h-[120%] object-cover group-hover:scale-110 transition-transform duration-300 translate-y-2"
                  />
                </div>
              </div>

              {/* Increased Text Sizes */}
              <h3 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">{member.name}</h3>
              <p className="text-base md:text-lg font-bold text-muted-foreground mt-2 mb-8 uppercase tracking-widest">{member.role}</p>

              {/* Increased Social Icons */}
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

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="inline-block text-lg md:text-xl font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-2xl px-8 py-3 shadow-pop">
            Feel free to connect with us anytime! 👋
          </p>
        </div>

      </div>
    </div>
  );
};

export default About;
