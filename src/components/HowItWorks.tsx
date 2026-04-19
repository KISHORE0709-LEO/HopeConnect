import React from "react";
import { ScanSearch, ShieldCheck, Shuffle, Rocket, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

// ── Step data ─────────────────────────────────────────────────────────────────
const steps = [
  {
    num: "01", side: "left" as const,
    icon: ScanSearch,
    title: "Detect & Understand",
    desc: "AI continuously scans community reports and field data to surface emerging needs in real time.",
    accent: "bg-primary",
  },
  {
    num: "02", side: "right" as const,
    icon: ShieldCheck,
    title: "Verify & Prioritize",
    desc: "Every signal is cross-validated by volunteers and AI to remove duplicates and rank urgency.",
    accent: "bg-secondary",
  },
  {
    num: "03", side: "left" as const,
    icon: Shuffle,
    title: "Match & Allocate",
    desc: "The engine pairs verified needs with the right volunteers and NGO resources by skill and location.",
    accent: "bg-primary",
  },
  {
    num: "04", side: "right" as const,
    icon: Rocket,
    title: "Dispatch & Act",
    desc: "Coordinated dispatch notifications go to field teams and partner NGOs for immediate action.",
    accent: "bg-secondary",
  },
  {
    num: "05", side: "left" as const,
    icon: BarChart3,
    title: "Impact & Learn",
    desc: "Outcomes are measured and fed back into the model — making every response smarter.",
    accent: "bg-primary",
  },
];

// ── SVG constants ──────────────────────────────────────────────────────────────
// Grid row height matches the SVG segment spacing
const ROW_H = 160;   // px per step
const TOTAL_H = ROW_H * steps.length; // 800
const SVG_W = 280;
const LX = 90;    // left rail x
const RX = 190;   // right rail x
const R = 62;    // U-turn radius
const TUBE_W = 34;    // stroke width

// Y-center of each step
const ys = steps.map((_, i) => ROW_H * i + ROW_H / 2);
// [80, 240, 400, 560, 720]

// Build the single path string for the serpentine
function buildSnakePath(): string {
  let d = `M ${LX} ${ys[0]}`;
  for (let i = 0; i < steps.length; i++) {
    const y = ys[i];
    const isLeft = steps[i].side === "left";

    if (i < steps.length - 1) {
      const yNext = ys[i + 1];
      const midY = (y + yNext) / 2;

      if (isLeft) {
        // going right; U-turn on right
        d += ` L ${RX} ${y}`;
        d += ` Q ${RX + R} ${midY} ${RX} ${yNext}`;
      } else {
        // going left; U-turn on left
        d += ` L ${LX} ${y}`;
        d += ` Q ${LX - R} ${midY} ${LX} ${yNext}`;
      }
    } else {
      // last step — draw the final straight
      d += isLeft ? ` L ${RX} ${y}` : ` L ${LX} ${y}`;
    }
  }
  return d;
}

// Arrow polygons placed mid-curve to show flow direction
function arrowAt(x: number, y: number, dir: "right" | "left" | "down" | "up") {
  const s = 9;
  const shapes: Record<string, string> = {
    right: `${x - s},${y - s * 0.6} ${x + s},${y} ${x - s},${y + s * 0.6}`,
    left: `${x + s},${y - s * 0.6} ${x - s},${y} ${x + s},${y + s * 0.6}`,
    down: `${x - s * 0.6},${y - s} ${x},${y + s} ${x + s * 0.6},${y - s}`,
    up: `${x - s * 0.6},${y + s} ${x},${y - s} ${x + s * 0.6},${y + s}`,
  };
  return shapes[dir];
}

// Connector dot & line inside SVG for each step
function ConnectorElements() {
  const items: React.ReactNode[] = [];
  steps.forEach((step, i) => {
    const y = ys[i];
    const isLeft = step.side === "left";
    const cx = isLeft ? LX : RX;          // attachment point on snake
    const lineX2 = isLeft ? 8 : SVG_W - 8; // line goes to the edge of the SVG

    items.push(
      <g key={i}>
        {/* Thin connector line to card column */}
        <line
          x1={cx} y1={y}
          x2={lineX2} y2={y}
          stroke="hsl(0 0% 8%)" strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        {/* Circle dot on the snake */}
        <circle cx={cx} cy={y} r={11}
          fill="hsl(48 100% 97%)"
          stroke="hsl(0 0% 8%)" strokeWidth="2.5"
        />
        <text x={cx} y={y} textAnchor="middle" dominantBaseline="central"
          fontSize="9" fontWeight="800" fill="hsl(0 0% 8%)">
          {step.num}
        </text>
      </g>
    );
  });
  return <>{items}</>;
}

// Directional arrows on the snake
function Arrows() {
  return (
    <>
      {/* Step 1→2: right U-turn arrow going down */}
      <polygon points={arrowAt(RX + R - 6, (ys[0] + ys[1]) / 2, "down")}
        fill="hsl(48 100% 97%)" opacity={0.85} />
      {/* Step 2→3: left U-turn arrow going down */}
      <polygon points={arrowAt(LX - R + 6, (ys[1] + ys[2]) / 2, "down")}
        fill="hsl(48 100% 97%)" opacity={0.85} />
      {/* Step 3→4: right U-turn arrow going down */}
      <polygon points={arrowAt(RX + R - 6, (ys[2] + ys[3]) / 2, "down")}
        fill="hsl(48 100% 97%)" opacity={0.85} />
      {/* Step 4→5: left U-turn arrow going down */}
      <polygon points={arrowAt(LX - R + 6, (ys[3] + ys[4]) / 2, "down")}
        fill="hsl(48 100% 97%)" opacity={0.85} />
    </>
  );
}

// ── Step card ─────────────────────────────────────────────────────────────────
const StepCard = ({ step }: { step: typeof steps[0] }) => {
  const Icon = step.icon;
  return (
    <article className="group w-full max-w-[280px] bg-card border-2 border-foreground rounded-2xl p-6 shadow-pop hover:-translate-y-1 hover:shadow-pop-lg transition-all duration-200">
      <div className={cn("w-12 h-12 grid place-items-center rounded-xl border-2 border-foreground shadow-pop-sm mb-4", step.accent)}>
        <Icon size={22} className="text-foreground" strokeWidth={2.2} />
      </div>
      <h3 className="text-base font-extrabold text-foreground tracking-tight mb-2">{step.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed font-medium">{step.desc}</p>
    </article>
  );
};

// ── Main ──────────────────────────────────────────────────────────────────────
const HowItWorks = () => {
  const snakePath = buildSnakePath();

  // For each row: render left-card or empty, SVG column, right-card or empty
  // We use a CSS grid: [card-left | svg | card-right] × 5 rows
  // Each row is ROW_H px tall — matching the SVG segments
  const leftSteps = steps.filter(s => s.side === "left");
  const rightSteps = steps.filter(s => s.side === "right");

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container-tight">

        {/* ── Header ── */}
        <div className="mb-16 max-w-3xl">
          <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-4 py-1.5 shadow-pop-sm mb-6">
            How it works
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight font-black">
            Five steps,{" "}
            <span className="text-foreground bg-primary px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
              one engine
            </span>
            .
          </h2>
          <p className="mt-6 text-muted-foreground text-lg md:text-xl leading-relaxed font-medium max-w-2xl">
            HopeConnect transforms scattered community needs into coordinated action using AI —
            from the first signal to measurable impact.
          </p>
        </div>

        {/* ── Snake diagram — desktop ── */}
        <div className="hidden lg:block">
          <div
            className="relative mx-auto"
            style={{ maxWidth: 860, height: TOTAL_H }}
          >
            {/* Left step cards (steps 1, 3, 5) */}
            {steps.filter(s => s.side === "left").map((step, i) => {
              const globalIdx = steps.indexOf(step);
              const top = ys[globalIdx] - 80; // center card on step y
              return (
                <div
                  key={step.num}
                  className="absolute right-[calc(50%+148px)]"
                  style={{ top, width: 260 }}
                >
                  <StepCard step={step} />
                </div>
              );
            })}

            {/* Right step cards (steps 2, 4) */}
            {steps.filter(s => s.side === "right").map((step) => {
              const globalIdx = steps.indexOf(step);
              const top = ys[globalIdx] - 80;
              return (
                <div
                  key={step.num}
                  className="absolute left-[calc(50%+148px)]"
                  style={{ top, width: 260 }}
                >
                  <StepCard step={step} />
                </div>
              );
            })}

            {/* Centre SVG snake */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0"
              style={{ width: SVG_W, height: TOTAL_H }}
            >
              <svg
                viewBox={`-10 0 ${SVG_W + 20} ${TOTAL_H}`}
                width="100%" height="100%"
                overflow="visible"
              >
                <defs>
                  <linearGradient id="snakeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(205 85% 68%)" />
                    <stop offset="100%" stopColor="hsl(205 85% 50%)" />
                  </linearGradient>
                </defs>

                {/* Main tube */}
                <path
                  d={snakePath}
                  stroke="url(#snakeGrad)"
                  strokeWidth={TUBE_W}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Inner highlight stripe */}
                <path
                  d={snakePath}
                  stroke="hsl(48 100% 97% / 0.25)"
                  strokeWidth={TUBE_W * 0.35}
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Outline for neo-brutalist border */}
                <path
                  d={snakePath}
                  stroke="hsl(0 0% 8%)"
                  strokeWidth={TUBE_W + 4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  opacity={0.12}
                />

                {/* Directional arrows */}
                <Arrows />

                {/* Connector dots & lines */}
                <ConnectorElements />
              </svg>
            </div>
          </div>
        </div>

        {/* ── Snake diagram — mobile (simple vertical) ── */}
        <div className="lg:hidden flex flex-col items-center gap-0">
          {steps.map((step, i) => (
            <React.Fragment key={step.num}>
              <div className="w-full max-w-sm">
                <StepCard step={step} />
              </div>
              {i < steps.length - 1 && (
                <div className="flex flex-col items-center my-1">
                  <div className="w-0.5 h-8 bg-foreground/30 border-dashed" />
                  <svg width="20" height="12" viewBox="0 0 20 12">
                    <polygon points="2,0 18,0 10,12" fill="hsl(205 85% 68%)" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
