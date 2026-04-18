import { ArrowRight, Sparkles, MapPin, Heart, Users, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Bright illustration of a connected global community supporting each other"
          className="w-full h-full object-cover"
        />
        {/* Bright wash to keep text legible without dulling colors */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/55 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Decorative animated blobs */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-40 right-10 h-80 w-80 rounded-full bg-secondary/40 blur-3xl animate-float-slower" />

      <div className="container-tight relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* LEFT — copy */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-background px-3 py-1.5 text-xs font-bold text-foreground shadow-pop-sm mb-6">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-primary animate-pulse-ring" />
                <span className="relative inline-flex rounded-full size-2 bg-primary" />
              </span>
              LIVE · AI coordination engine for social impact
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] leading-[1.02] tracking-tight text-foreground font-black">
              <span className="block">AI-powered</span>
              <span className="block">
                coordination for{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 px-3 bg-primary text-primary-foreground border-2 border-foreground rounded-2xl shadow-pop">
                    social impact
                  </span>
                </span>
              </span>
            </h1>

            <p className="mt-7 text-base md:text-xl text-foreground/80 max-w-xl leading-relaxed font-medium">
              HopeConnect turns <strong className="text-foreground font-extrabold">fragmented community data</strong> into{" "}
              <strong className="text-foreground font-extrabold">real-time, actionable intelligence</strong> — so help reaches
              where it's needed most, <strong className="text-foreground font-extrabold">faster and at scale</strong>.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a href="#how-it-works">
                  See how it works <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#join">Join the network</a>
              </Button>
            </div>

            {/* Stat strip */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              {[
                { v: "120k+", l: "Helped" },
                { v: "450", l: "NGOs" },
                { v: "18min", l: "Avg. response" },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl bg-background border-2 border-foreground shadow-pop-sm px-4 py-3"
                >
                  <div className="text-xl font-black text-foreground">{s.v}</div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground font-bold">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — dynamic visual collage */}
          <div className="lg:col-span-5">
            <div className="relative h-[420px] md:h-[500px]">
              {/* Main card */}
              <div className="absolute top-0 right-0 w-[78%] rounded-3xl bg-card border-2 border-foreground shadow-pop-lg p-5 animate-float-slow">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="grid place-items-center size-9 rounded-full bg-primary border-2 border-foreground">
                      <Activity className="size-4 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-xs font-bold">Live signal</div>
                      <div className="text-[10px] text-muted-foreground font-semibold">Updated now</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black px-2 py-1 rounded-full bg-secondary border-2 border-foreground">
                    URGENT
                  </span>
                </div>
                <div className="space-y-2">
                  {[
                    { i: MapPin, t: "Food shortage · District 4", c: "bg-primary" },
                    { i: Heart, t: "Medical aid · Camp B", c: "bg-secondary" },
                    { i: Users, t: "12 volunteers matched", c: "bg-accent" },
                  ].map((r, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2.5 rounded-xl border-2 border-foreground bg-background"
                    >
                      <div className={`grid place-items-center size-8 rounded-lg ${r.c} border-2 border-foreground`}>
                        <r.i className="size-4 text-foreground" />
                      </div>
                      <div className="text-xs font-bold flex-1">{r.t}</div>
                      <ArrowRight className="size-3.5" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge — top left */}
              <div className="absolute top-8 left-0 rounded-2xl bg-secondary border-2 border-foreground shadow-pop p-3 animate-float-slower">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4" />
                  <div className="text-xs font-black">Gemini AI</div>
                </div>
                <div className="text-[10px] font-bold mt-0.5">Need detected</div>
              </div>

              {/* Floating stat — bottom */}
              <div
                className="absolute bottom-2 left-2 rounded-2xl bg-primary text-primary-foreground border-2 border-foreground shadow-pop p-4 animate-float-slow"
                style={{ animationDelay: "1.2s" }}
              >
                <div className="flex items-center gap-2">
                  <Zap className="size-5" />
                  <div>
                    <div className="text-2xl font-black leading-none">3.2×</div>
                    <div className="text-[10px] font-bold mt-1">faster response</div>
                  </div>
                </div>
              </div>

              {/* Floating mini circle */}
              <div
                className="absolute bottom-24 right-0 grid place-items-center size-16 rounded-full bg-background border-2 border-foreground shadow-pop animate-float-slower"
                style={{ animationDelay: "0.6s" }}
              >
                <Heart className="size-6 text-primary fill-primary" />
              </div>
            </div>
          </div>
        </div>

        {/* Marquee trust strip */}
        <div className="mt-16 relative overflow-hidden border-y-2 border-foreground bg-background py-3">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex items-center gap-10 pr-10 text-sm font-bold text-foreground">
                <span>★ Verified by NGOs</span>
                <span className="text-primary">●</span>
                <span>Real-time intelligence</span>
                <span className="text-primary">●</span>
                <span>Built on Google Cloud</span>
                <span className="text-primary">●</span>
                <span>Powered by Gemini & Vertex AI</span>
                <span className="text-primary">●</span>
                <span>Trusted by 450+ partners</span>
                <span className="text-primary">●</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
