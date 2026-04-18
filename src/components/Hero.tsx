import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-illustration.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden"
    >
      <div className="container-tight">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground mb-6">
              <span className="size-1.5 rounded-full bg-primary" />
              AI coordination engine for social impact
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] leading-[1.05] tracking-tight text-foreground">
              AI‑powered coordination
              <br className="hidden sm:block" />
              <span className="text-primary"> for social impact.</span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              HopeConnect turns fragmented community data into real‑time,
              actionable intelligence — so help reaches where it’s needed most,
              faster and at scale.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button size="lg" asChild>
                <a href="#how-it-works">
                  See how it works <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#join">Join the network</a>
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Real‑time intelligence
              </div>
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Verified by NGOs
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                Built on Google Cloud
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-card border border-border p-3 shadow-[0_8px_40px_-12px_hsl(var(--foreground)/0.08)]">
              <img
                src={heroImage}
                alt="Volunteers coordinating community needs on a tablet dashboard with map and analytics"
                width={1280}
                height={1024}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
