const points = [
  { stat: "70%", label: "of community reports go unstructured or unread." },
  { stat: "3×", label: "delay between need detection and on‑ground response." },
  { stat: "1 in 4", label: "NGOs duplicate effort due to lack of coordination." },
];

const ProblemSection = () => {
  return (
    <section className="py-20 md:py-28 border-t border-border bg-card/40">
      <div className="container-tight">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.18em] text-primary font-medium mb-4">
            The problem
          </p>
          <h2 className="text-3xl md:text-4xl text-foreground leading-tight">
            Social impact data is everywhere — and nowhere actionable.
          </h2>
          <p className="mt-5 text-muted-foreground text-base md:text-[17px] leading-relaxed">
            NGOs, field workers and communities continuously generate reports
            about food shortages, disasters and healthcare needs. But the
            information is scattered across channels, urgency is unclear, and
            resources rarely reach the right place at the right time.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {points.map((p) => (
            <div key={p.stat} className="bg-background p-8">
              <div className="text-4xl font-light text-primary tracking-tight">
                {p.stat}
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
