const points = [
  { stat: "70%", label: "of community reports go unstructured or unread.", color: "bg-primary" },
  { stat: "3×", label: "delay between need detection and on-ground response.", color: "bg-secondary" },
  { stat: "1 in 4", label: "NGOs duplicate effort due to lack of coordination.", color: "bg-primary" },
];

const ProblemSection = () => {
  return (
    <section className="py-20 md:py-28 border-t-2 border-foreground bg-muted">
      <div className="container-tight">
        <div className="max-w-3xl">
          <span className="inline-block text-xs uppercase tracking-[0.18em] font-black bg-secondary text-secondary-foreground border-2 border-foreground rounded-full px-3 py-1 shadow-pop-sm mb-5">
            The problem
          </span>
          <h2 className="text-4xl md:text-5xl text-foreground leading-tight font-black">
            Social impact data is <span className="bg-primary px-3 rounded-2xl border-2 border-foreground shadow-pop inline-block">everywhere</span> — and nowhere actionable.
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed font-medium">
            NGOs, field workers and communities continuously generate reports about{" "}
            <strong className="text-foreground font-extrabold">food shortages, disasters and healthcare needs</strong>.
            But the information is scattered across channels, urgency is unclear, and resources rarely reach the right place at the right time.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-5">
          {points.map((p) => (
            <div
              key={p.stat}
              className="bg-card border-2 border-foreground rounded-2xl p-7 shadow-pop hover:-translate-y-1 hover:shadow-pop-lg transition-all duration-200"
            >
              <div className={`inline-block ${p.color} border-2 border-foreground rounded-xl px-4 py-2 shadow-pop-sm text-3xl font-black text-foreground`}>
                {p.stat}
              </div>
              <p className="mt-4 text-sm text-foreground leading-relaxed font-semibold">{p.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
