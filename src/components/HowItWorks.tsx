import {
  Database,
  Inbox,
  Brain,
  ShieldCheck,
  TrendingUp,
  Sparkles,
  Users,
  Puzzle,
  Network,
  Send,
  Activity,
  Layers,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Database,
    title: "Problem & Objective",
    description:
      "Convert fragmented community signals into real‑time, actionable intelligence so help reaches the right place fast.",
  },
  {
    icon: Inbox,
    title: "Data Collection",
    description:
      "Continuously ingest text, images and location reports from NGOs, field workers and communities through open APIs.",
  },
  {
    icon: Brain,
    title: "AI Need Detection",
    description:
      "Gemini classifies incoming reports — type of need, urgency, affected population and location — in real time.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & Verification",
    description:
      "NGO reviewers, community validation and AI checks filter duplicates, noise and unreliable reports.",
  },
  {
    icon: TrendingUp,
    title: "AI Need Prediction",
    description:
      "Vertex AI learns from historical patterns to forecast crises and enable proactive, preventive response.",
  },
  {
    icon: Sparkles,
    title: "Impact Optimization",
    description:
      "A decision engine ranks and routes work based on urgency and impact — minimizing waste, maximizing reach.",
  },
  {
    icon: Users,
    title: "Volunteer Matching",
    description:
      "Match volunteers to tasks by skill, location and availability using Google Maps and a live skills index.",
  },
  {
    icon: Puzzle,
    title: "Micro‑Task Model",
    description:
      "Break large problems into small, skill‑based tasks so anyone can contribute meaningfully — even briefly.",
  },
  {
    icon: Network,
    title: "NGO Collaboration",
    description:
      "A shared dashboard lets organizations coordinate resources and avoid overlapping initiatives.",
  },
  {
    icon: Send,
    title: "Action Execution",
    description:
      "Assign tasks, notify NGOs and track operations on the ground with real‑time coordination tools.",
  },
  {
    icon: Activity,
    title: "Impact Monitoring",
    description:
      "Measure outcomes — people helped, time saved — and feed insights back into the model via BigQuery.",
  },
  {
    icon: Layers,
    title: "Cloud Architecture",
    description:
      "React, Node.js, Cloud Run, Firestore and Vertex AI deliver scale, reliability and real‑time processing.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-28 border-t border-border">
      <div className="container-tight">
        <div className="max-w-3xl mb-14 md:mb-16">
          <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium mb-4">
            How it works
          </p>
          <h2 className="text-3xl md:text-4xl text-foreground leading-tight">
            Twelve stages, one coordination engine.
          </h2>
          <p className="mt-5 text-muted-foreground text-base md:text-[17px] leading-relaxed">
            From the first community report to measurable impact — HopeConnect
            connects every link in the chain with AI, trust and collaboration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {features.map(({ icon: Icon, title, description }, i) => (
            <article
              key={title}
              className="group bg-background p-7 md:p-8 transition-colors hover:bg-card"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="grid place-items-center size-10 rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs font-mono text-muted-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-medium text-foreground tracking-tight">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
