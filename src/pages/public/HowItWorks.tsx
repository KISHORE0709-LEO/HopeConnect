import React from "react";
import { Radar, ShieldCheck, Shuffle, Rocket, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    {
        num: "01",
        icon: Radar,
        title: "Detect & Understand",
        desc: "AI continuously scans incoming reports from communities, field workers, and NGOs to identify real-time needs before they escalate.",
        accent: "bg-primary",
        side: "left",
    },
    {
        num: "02",
        icon: ShieldCheck,
        title: "Verify & Prioritize",
        desc: "Gemini cross-validates signals with NGO reviewers to filter noise, confirm authenticity, and rank needs by urgency and impact.",
        accent: "bg-secondary",
        side: "right",
    },
    {
        num: "03",
        icon: Shuffle,
        title: "Match & Allocate",
        desc: "Volunteers are matched to tasks by skill, availability, and proximity — optimal allocation with zero wasted capacity.",
        accent: "bg-primary",
        side: "left",
    },
    {
        num: "04",
        icon: Rocket,
        title: "Dispatch & Act",
        desc: "Coordinated dispatch sends verified resources to the field in real time, with live task tracking across all NGO dashboards.",
        accent: "bg-secondary",
        side: "right",
    },
    {
        num: "05",
        icon: TrendingUp,
        title: "Impact & Learn",
        desc: "Outcomes are measured, fed back into the model via BigQuery, and used to continuously improve every future response.",
        accent: "bg-primary",
        side: "left",
    },
];

// ── SVG S-curve connector between steps ──────────────────────────────
// Each curve connects the dot of step N to the dot of step N+1.
// Direction alternates: right→left, left→right, etc.
const Connector = ({ fromSide }: { fromSide: "left" | "right" }) => {
    const isLeft = fromSide === "left";
    // viewBox: 320 wide, 96 tall
    // Dot positions: left=64, right=256, y0=0, y1=96
    const x0 = isLeft ? 64 : 256;
    const x1 = isLeft ? 256 : 64;

    // Bezier: both control points pushed outward horizontally
    const cx0 = isLeft ? 220 : 100;
    const cx1 = isLeft ? 100 : 220;

    return (
        <div className="w-full max-w-xs mx-auto my-0" style={{ height: 88 }}>
            <svg
                viewBox="0 0 320 96"
                width="100%"
                height="100%"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
            >
                {/* Thick background stroke for the "tube" feel */}
                <path
                    d={`M ${x0} 0 C ${cx0} 0, ${cx1} 96, ${x1} 96`}
                    stroke="hsl(0 0% 8% / 0.10)"
                    strokeWidth="28"
                    strokeLinecap="round"
                />
                {/* Foreground animated stroke */}
                <path
                    d={`M ${x0} 0 C ${cx0} 0, ${cx1} 96, ${x1} 96`}
                    stroke="hsl(205 85% 68%)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                />
                {/* Arrow head at end */}
                {isLeft ? (
                    <polygon
                        points={`${x1 - 10},86 ${x1},96 ${x1 + 10},86`}
                        fill="hsl(205 85% 68%)"
                    />
                ) : (
                    <polygon
                        points={`${x1 - 10},86 ${x1},96 ${x1 + 10},86`}
                        fill="hsl(205 85% 68%)"
                    />
                )}
            </svg>
        </div>
    );
};

const HowItWorks = () => {
    return (
        <div className="min-h-screen bg-background pb-24">
            <div className="container-tight mx-auto pt-10 pb-6">

                {/* ── Section header ─────────────────────────────────── */}
                <div className="text-center mb-4">
                    <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-4 py-1.5 shadow-pop-sm mb-5">
                        How It Works
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-foreground">
                        Five steps,{" "}
                        <span className="bg-primary text-primary-foreground px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
                            one mission
                        </span>
                        .
                    </h1>
                    <p className="mt-5 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
                        HopeConnect transforms scattered community needs into coordinated action using AI —
                        from the first signal to measurable real-world impact.
                    </p>
                </div>

                {/* ── S-shaped flow ───────────────────────────────────── */}
                <div className="relative mt-14 max-w-4xl mx-auto">
                    {steps.map((step, i) => {
                        const Icon = step.icon;
                        const isLeft = step.side === "left";
                        const isLast = i === steps.length - 1;

                        return (
                            <div key={step.num}>
                                {/* Step row */}
                                <div className={cn(
                                    "flex items-center gap-6 md:gap-10",
                                    isLeft ? "flex-row" : "flex-row-reverse"
                                )}>
                                    {/* Card */}
                                    <div className="flex-1">
                                        <article className={cn(
                                            "group bg-card border-2 border-foreground rounded-2xl p-7 shadow-pop hover:shadow-pop-lg hover:-translate-y-1 transition-all duration-200",
                                            !isLeft && "text-right"
                                        )}>
                                            <div className={cn(
                                                "flex items-center gap-3 mb-4",
                                                !isLeft && "flex-row-reverse"
                                            )}>
                                                <div className={cn(
                                                    "grid place-items-center rounded-xl border-2 border-foreground shadow-pop-sm shrink-0",
                                                    step.accent
                                                )} style={{ width: 48, height: 48 }}>
                                                    <Icon className="text-foreground" size={22} strokeWidth={2.25} />
                                                </div>
                                                <span className="text-xs font-black text-foreground/40 tracking-widest">{step.num}</span>
                                            </div>
                                            <h3 className="text-xl font-extrabold text-foreground tracking-tight">{step.title}</h3>
                                            <p className="mt-2 text-sm text-muted-foreground leading-relaxed font-medium">{step.desc}</p>
                                        </article>
                                    </div>

                                    {/* Centre dot + number badge */}
                                    <div className="shrink-0 flex flex-col items-center gap-2 z-10">
                                        <div className="h-12 w-12 rounded-full bg-foreground text-background border-2 border-foreground shadow-pop grid place-items-center">
                                            <span className="text-sm font-black">{step.num}</span>
                                        </div>
                                    </div>

                                    {/* Spacer to balance the other side */}
                                    <div className="flex-1 hidden md:block" />
                                </div>

                                {/* Connector to next step */}
                                {!isLast && (
                                    <Connector fromSide={step.side} />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* ── CTA ────────────────────────────────────────────── */}
                <div className="mt-16 text-center">
                    <p className="text-base text-muted-foreground font-medium mb-4">
                        Ready to put the engine to work?
                    </p>
                    <a
                        href="/login"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-lg font-black px-8 py-4 rounded-2xl border-2 border-foreground shadow-pop hover:-translate-y-1 active:translate-y-0 transition-all"
                    >
                        Get Started <Rocket size={18} />
                    </a>
                </div>

            </div>
        </div>
    );
};

export default HowItWorks;
