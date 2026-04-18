import { Check } from "lucide-react";
import impactPhoto from "@/assets/impact-photo.jpg";

const bullets = [
  "Faster response from days to minutes",
  "Verified, trustworthy field reports",
  "Coordinated NGOs working as one network",
  "Measurable, transparent impact at scale",
];

const ImpactSection = () => {
  return (
    <section
      id="impact"
      className="py-20 md:py-28 border-t border-border bg-card/40"
    >
      <div className="container-tight">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-border bg-background">
              <img
                src={impactPhoto}
                alt="Community volunteers coordinating care with people in need"
                width={1280}
                height={800}
                loading="lazy"
                className="w-full h-auto"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium mb-4">
              Impact
            </p>
            <h2 className="text-3xl md:text-4xl text-foreground leading-tight">
              Help that arrives faster, smarter, and where it matters most.
            </h2>
            <p className="mt-5 text-muted-foreground text-base md:text-[17px] leading-relaxed">
              By combining real‑time detection, prediction and optimization,
              HopeConnect ensures every volunteer hour and every donated
              resource creates the maximum possible impact.
            </p>

            <ul className="mt-8 space-y-3">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="mt-0.5 grid place-items-center size-5 rounded-full bg-accent text-primary">
                    <Check className="size-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] text-foreground">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <div className="text-2xl md:text-3xl font-light text-foreground">
                  120k+
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  People reached
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light text-foreground">
                  450
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Partner NGOs
                </div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-light text-foreground">
                  18 min
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Avg. response time
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
