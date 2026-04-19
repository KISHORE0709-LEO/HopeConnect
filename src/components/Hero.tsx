import { ArrowRight, Sparkles, MapPin, Heart, Users, Activity, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img src={heroBg} alt="Connected global community" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/65 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      </div>

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-10 -left-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute top-40 right-10 h-[500px] w-[500px] rounded-full bg-secondary/40 blur-3xl animate-float-slower" />

      <div className="container-tight relative w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT — copy, centred on mobile, left-aligned on lg */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">

            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] leading-tight tracking-tight text-foreground font-black">
              <span className="block mb-4">AI-powered</span>
              <span className="block mb-5">coordination for</span>
              <span className="inline-block mt-2">
                <span className="relative z-10 inline-block px-5 py-2 bg-primary text-primary-foreground border-2 border-foreground rounded-2xl shadow-pop">
                  social impact
                </span>
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-foreground/80 w-full sm:w-[80%] lg:w-[65%] max-w-2xl leading-relaxed font-medium">
              HopeConnect turns <strong className="text-foreground font-extrabold">fragmented community data</strong> into{" "}
              <strong className="text-foreground font-extrabold">real-time, actionable intelligence</strong> — so help reaches
              where it's needed most, <strong className="text-foreground font-extrabold">faster and at scale</strong>.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base px-8 py-6" asChild>
                <a href="#how-it-works">
                  See how it works <ArrowRight className="size-5 ml-1" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 py-6" asChild>
                <a href="#join">Join the network</a>
              </Button>
            </div>

            {/* Stat strip */}
            <div className="mt-12 grid grid-cols-3 gap-4 w-full max-w-md">
              {[
                { v: "120k+", l: "Helped" },
                { v: "450", l: "NGOs" },
                { v: "18min", l: "Avg. response" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl bg-background border-2 border-foreground shadow-pop-sm px-5 py-4">
                  <div className="text-2xl font-black text-foreground">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground font-bold mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — visual card collage */}
          <div className="hidden lg:block">
            <div className="relative h-[540px]">
              {/* Main card */}
              <div className="absolute top-0 right-0 w-[80%] rounded-3xl bg-card border-2 border-foreground shadow-pop-lg p-6 animate-float-slow">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="grid place-items-center size-11 rounded-full bg-primary border-2 border-foreground">
                      <Activity className="size-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">Live signal</div>
                      <div className="text-xs text-muted-foreground font-semibold">Updated now</div>
                    </div>
                  </div>
                  <span className="text-xs font-black px-3 py-1.5 rounded-full bg-secondary border-2 border-foreground">
                    URGENT
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    { i: MapPin, t: "Food shortage · District 4", c: "bg-primary" },
                    { i: Heart, t: "Medical aid · Camp B", c: "bg-secondary" },
                    { i: Users, t: "12 volunteers matched", c: "bg-accent" },
                  ].map((r, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl border-2 border-foreground bg-background">
                      <div className={`grid place-items-center size-9 rounded-lg ${r.c} border-2 border-foreground`}>
                        <r.i className="size-4 text-foreground" />
                      </div>
                      <div className="text-sm font-bold flex-1">{r.t}</div>
                      <ArrowRight className="size-4" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute top-10 left-0 rounded-2xl bg-secondary border-2 border-foreground shadow-pop p-4 animate-float-slower">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-5" />
                  <div className="text-sm font-black">Gemini AI</div>
                </div>
                <div className="text-xs font-bold mt-1">Need detected</div>
              </div>

              {/* Floating stat */}
              <div
                className="absolute bottom-8 left-4 rounded-2xl bg-primary text-primary-foreground border-2 border-foreground shadow-pop p-5 animate-float-slow"
                style={{ animationDelay: "1.2s" }}
              >
                <div className="flex items-center gap-3">
                  <Zap className="size-6" />
                  <div>
                    <div className="text-3xl font-black leading-none">3.2×</div>
                    <div className="text-xs font-bold mt-1">faster response</div>
                  </div>
                </div>
              </div>

              {/* Floating heart */}
              <div
                className="absolute bottom-28 right-0 grid place-items-center size-20 rounded-full bg-background border-2 border-foreground shadow-pop animate-float-slower"
                style={{ animationDelay: "0.6s" }}
              >
                <Heart className="size-8 text-primary fill-primary" />
              </div>
            </div>
          </div>
        </div>

        {/* Marquee trust strip */}
        <div className="mt-20 relative overflow-hidden rounded-2xl border-2 border-foreground bg-secondary py-4 shadow-pop">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(2)].map((_, k) => (
              <div key={k} className="flex items-center gap-12 pr-12 text-base font-bold text-foreground">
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
