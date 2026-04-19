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
    <section id="impact" className="py-24 md:py-32 bg-background">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* LEFT — image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden border-2 border-foreground bg-background shadow-pop-lg">
                <img
                  src={impactPhoto}
                  alt="Community volunteers coordinating care with people in need"
                  width={1280}
                  height={800}
                  loading="lazy"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute bottom-5 right-5 bg-primary text-primary-foreground border-2 border-foreground rounded-2xl shadow-pop px-6 py-4">
                <div className="text-3xl font-black leading-none">120k+</div>
                <div className="text-xs font-bold mt-1.5 uppercase tracking-wider">Lives touched</div>
              </div>
              <div className="absolute top-5 left-5 bg-secondary border-2 border-foreground rounded-2xl shadow-pop px-5 py-3">
                <div className="text-sm font-black">★ 4.9 NGO rating</div>
              </div>
            </div>
          </div>

          {/* RIGHT — text */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-4 py-1.5 shadow-pop-sm mb-6">
              Impact
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight font-black">
              Help that arrives{" "}
              <span className="bg-primary px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">
                faster
              </span>, smarter, and where it matters most.
            </h2>
            <p className="mt-6 text-muted-foreground text-lg md:text-xl leading-relaxed font-medium">
              By combining{" "}
              <strong className="text-foreground font-extrabold">real-time detection, prediction and optimization</strong>,
              HopeConnect ensures every volunteer hour and every donated resource creates the maximum possible impact.
            </p>

            <ul className="mt-8 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-4">
                  <span className="mt-0.5 grid place-items-center size-7 rounded-full bg-primary border-2 border-foreground shadow-pop-sm shrink-0">
                    <Check className="size-4 text-foreground" strokeWidth={3} />
                  </span>
                  <span className="text-base font-semibold text-foreground">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { v: "120k+",  l: "People reached", bg: "bg-primary"   },
                { v: "450",    l: "Partner NGOs",    bg: "bg-secondary" },
                { v: "18 min", l: "Avg. response",   bg: "bg-primary"   },
              ].map((s) => (
                <div key={s.l} className={`${s.bg} border-2 border-foreground rounded-2xl shadow-pop-sm p-5`}>
                  <div className="text-2xl md:text-3xl font-black text-foreground">{s.v}</div>
                  <div className="text-xs text-foreground/80 mt-1.5 uppercase tracking-wider font-bold">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
