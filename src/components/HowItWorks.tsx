import React from "react";
import {
  ScanSearch, ShieldCheck, Shuffle, Rocket, BarChart3,
} from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    num: "01",
    icon: ScanSearch,
    title: "Detect & Understand",
    description: "AI continuously scans community reports, NGO signals, and field data to detect emerging needs in real time.",
    accent: "bg-primary",
    side: "left",
  },
  {
    num: "02",
    icon: ShieldCheck,
    title: "Verify & Prioritize",
    description: "Every report is cross-validated by volunteers and AI to filter noise, remove duplicates, and rank urgency.",
    accent: "bg-secondary",
    side: "right",
  },
  {
    num: "03",
    icon: Shuffle,
    title: "Match & Allocate",
    description: "The AI engine pairs verified needs with the right volunteers and NGO resources based on skill and proximity.",
    accent: "bg-primary",
    side: "left",
  },
  {
    num: "04",
    icon: Rocket,
    title: "Dispatch & Act",
    description: "Coordinated dispatch notifications go to field teams, volunteers, and partner NGOs for immediate action.",
    accent: "bg-secondary",
    side: "right",
  },
  {
    num: "05",
    icon: BarChart3,
    title: "Impact & Learn",
    description: "Outcomes are measured and fed back into the model — making every response smarter than the last.",
    accent: "bg-primary",
    side: "left",
  },
];

// SVG S-curve connector drawn between each pair of steps
// direction: "right-to-left" or "left-to-right"
const Connector = ({ dir }: { dir: "ltr" | "rtl" }) => {
  const w = 340;
  const h = 80;
  // ltr: exits right side of left card, curves to left side of right card
  // rtl: exits left side of right card, curves to right side of left card
  return (
    <div className="hidden lg:flex justify-center items-center my-1 select-none">
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" className="overflow-visible">
        {dir === "ltr" ? (
          // left card → right card (step 1→2, step 3→4)
          <path
            d={`M 0 ${h / 2} C ${w * 0.35} ${h / 2}, ${w * 0.65} ${h / 2}, ${w} ${h / 2}`}
            stroke="hsl(0 0% 8%)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
        ) : (
          // right card → left card (step 2→3, step 4→5) — reverse S hook
          <path
            d={`M ${w} ${h / 2} C ${w * 0.65} ${h / 2}, ${w * 0.35} ${h / 2}, 0 ${h / 2}`}
            stroke="hsl(0 0% 8%)"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
        )}
        {/* Arrow head */}
        {dir === "ltr" ? (
          <polygon points={`${w - 10},${h / 2 - 6} ${w + 2},${h / 2} ${w - 10},${h / 2 + 6}`}
            fill="hsl(0 0% 8%)" />
        ) : (
          <polygon points={`10,${h / 2 - 6} -2,${h / 2} 10,${h / 2 + 6}`}
            fill="hsl(0 0% 8%)" />
        )}
      </svg>
    </div>
  );
};

// Mobile vertical arrow
const VerticalArrow = () => (
  <div className="flex lg:hidden justify-center my-3">
    <svg width="24" height="36" viewBox="0 0 24 36" fill="none">
      <line x1="12" y1="0" x2="12" y2="28" stroke="hsl(0 0% 8%)" strokeWidth="2.5" strokeDasharray="5 3" />
      <polygon points="4,24 12,36 20,24" fill="hsl(0 0% 8%)" />
    </svg>
  </div>
);

// The S-shape is rendered as alternating rows:
// Step 1 (left-aligned) → connector → Step 2 (right-aligned) → reverse connector → ...
// On desktop we use a two-column layout pushed left/right; on mobile it's a straight vertical stack.

const HowItWorks = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-tight">
        {/* ── Header ─────────────────────────────────── */}
        <div className="mb-16 max-w-3xl">
          <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-4 py-1.5 shadow-pop-sm mb-6">
            How it works
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight font-black">
            Five steps,{" "}
            <span className="text-foreground bg-primary px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
              one system
            </span>
            .
          </h2>
          <p className="mt-6 text-muted-foreground text-lg md:text-xl leading-relaxed font-medium">
            HopeConnect transforms scattered community needs into coordinated action using AI —
            from the first signal to measurable impact.
          </p>
        </div>

        {/* ── S-Flow diagram ─────────────────────────── */}
        <div className="max-w-5xl mx-auto">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLeft = step.side === "left";
            const isLast = i === steps.length - 1;

            // Connector direction between this step and the next
            const connDir: "ltr" | "rtl" =
              isLeft ? "ltr" : "rtl"; // left card connects → right; right card connects ← left

            return (
              <React.Fragment key={step.num}>
                {/* Step row — on desktop, push the card left or right */}
                <div
                  className={cn(
                    "flex",
                    isLeft
                      ? "justify-start lg:pr-[50%]"
                      : "justify-end lg:pl-[50%]"
                  )}
                >
                  <article className="group relative w-full max-w-sm bg-card border-2 border-foreground rounded-2xl p-7 shadow-pop hover:-translate-y-1 hover:shadow-pop-lg transition-all duration-200 flex flex-col gap-4">
                    {/* Step number badge */}
                    <span className="absolute -top-4 -right-4 w-9 h-9 grid place-items-center rounded-full bg-background border-2 border-foreground shadow-pop-sm text-xs font-black">
                      {step.num}
                    </span>

                    {/* Icon */}
                    <div className={cn(
                      "w-14 h-14 grid place-items-center rounded-xl border-2 border-foreground shadow-pop-sm",
                      step.accent
                    )}>
                      <Icon size={26} className="text-foreground" strokeWidth={2.2} />
                    </div>

                    {/* Text */}
                    <div>
                      <h3 className="text-xl font-extrabold text-foreground tracking-tight">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed font-medium">{step.description}</p>
                    </div>

                    {/* Connector dot on the outgoing edge */}
                    <div className={cn(
                      "hidden lg:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-foreground bg-background shadow-pop-sm",
                      isLeft ? "-right-2" : "-left-2"
                    )} />
                  </article>
                </div>

                {/* Connector between steps */}
                {!isLast && (
                  <>
                    <Connector dir={connDir} />
                    <VerticalArrow />
                  </>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
