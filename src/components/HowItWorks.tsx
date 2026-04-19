import {
  Database, Inbox, Brain, ShieldCheck, TrendingUp, Sparkles,
  Users, Puzzle, Network, Send, Activity, Layers, type LucideIcon,
} from "lucide-react";

type Feature = { icon: LucideIcon; title: string; description: string; accent: string; };

const features: Feature[] = [
  { icon: Database,   title: "Problem & Objective",  description: "Convert fragmented community signals into real-time, actionable intelligence so help reaches the right place fast.",                accent: "bg-primary"   },
  { icon: Inbox,      title: "Data Collection",       description: "Continuously ingest text, images and location reports from NGOs, field workers and communities through open APIs.",               accent: "bg-secondary" },
  { icon: Brain,      title: "AI Need Detection",     description: "Gemini classifies incoming reports — type of need, urgency, affected population and location — in real time.",                   accent: "bg-primary"   },
  { icon: ShieldCheck,title: "Trust & Verification",  description: "NGO reviewers, community validation and AI checks filter duplicates, noise and unreliable reports.",                             accent: "bg-secondary" },
  { icon: TrendingUp, title: "AI Need Prediction",    description: "Vertex AI learns from historical patterns to forecast crises and enable proactive, preventive response.",                        accent: "bg-primary"   },
  { icon: Sparkles,   title: "Impact Optimization",   description: "A decision engine ranks and routes work based on urgency and impact — minimizing waste, maximizing reach.",                      accent: "bg-secondary" },
  { icon: Users,      title: "Volunteer Matching",    description: "Match volunteers to tasks by skill, location and availability using Google Maps and a live skills index.",                       accent: "bg-primary"   },
  { icon: Puzzle,     title: "Micro-Task Model",      description: "Break large problems into small, skill-based tasks so anyone can contribute meaningfully — even briefly.",                       accent: "bg-secondary" },
  { icon: Network,    title: "NGO Collaboration",     description: "A shared dashboard lets organizations coordinate resources and avoid overlapping initiatives.",                                   accent: "bg-primary"   },
  { icon: Send,       title: "Action Execution",      description: "Assign tasks, notify NGOs and track operations on the ground with real-time coordination tools.",                                accent: "bg-secondary" },
  { icon: Activity,   title: "Impact Monitoring",     description: "Measure outcomes — people helped, time saved — and feed insights back into the model via BigQuery.",                             accent: "bg-primary"   },
  { icon: Layers,     title: "Cloud Architecture",    description: "React, Node.js, Cloud Run, Firestore and Vertex AI deliver scale, reliability and real-time processing.",                        accent: "bg-secondary" },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-background">
      <div className="container-tight">
        <div className="max-w-3xl mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-4 py-1.5 shadow-pop-sm mb-6">
            How it works
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight font-black">
            Twelve stages,{" "}
            <span className="text-foreground bg-primary px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
              one engine
            </span>.
          </h2>
          <p className="mt-6 text-muted-foreground text-lg md:text-xl leading-relaxed font-medium">
            From the first community report to measurable impact — HopeConnect connects every link in the chain with{" "}
            <strong className="text-foreground font-extrabold">AI, trust and collaboration</strong>.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, accent }, i) => (
            <article
              key={title}
              className="group relative bg-card border-2 border-foreground rounded-2xl p-7 shadow-pop-sm hover:shadow-pop-lg hover:-translate-y-1 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-start justify-between mb-5">
                <div className={`grid place-items-center size-13 rounded-xl ${accent} border-2 border-foreground shadow-pop-sm`} style={{ width: 52, height: 52 }}>
                  <Icon className="size-6 text-foreground" strokeWidth={2.25} />
                </div>
                <span className="text-xs font-black text-foreground bg-background border-2 border-foreground rounded-full size-9 grid place-items-center shadow-pop-sm" style={{ width: 36, height: 36 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-foreground tracking-tight">{title}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed font-medium flex-1">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
