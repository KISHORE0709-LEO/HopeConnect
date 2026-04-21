const cols = [
  { title: "Product", links: ["How it works", "Impact", "For NGOs", "For volunteers"] },
  { title: "About", links: ["Mission", "Team", "Partners", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Data ethics", "Security"] },
];

const Footer = () => {
  return (
    <footer id="about" className="py-24 bg-background">
      <div className="container-tight">
        <div className="relative rounded-[3rem] border-2 border-foreground bg-primary px-12 py-20 md:px-20 md:py-24 shadow-pop-lg overflow-hidden">
          <div className="absolute -top-12 -right-12 size-48 rounded-full bg-secondary border-2 border-foreground shadow-pop opacity-10" />
          <div className="absolute -bottom-16 -left-16 size-56 rounded-full bg-background border-2 border-foreground shadow-pop opacity-5" />

          <div className="relative grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-16">
            <div className="col-span-2">
              <a href="#home" className="flex items-center gap-3 shrink-0 group transition-all hover:opacity-90">
                <img
                    src="/favicon.ico"
                    alt="HopeConnect Logo"
                    className="h-14 w-auto object-contain transition-all"
                />
                <span className="text-2xl font-black tracking-tight text-primary-foreground">
                  HopeConnect
                </span>
              </a>
              <p className="mt-8 text-lg text-primary-foreground max-w-sm leading-relaxed font-semibold">
                AI-powered coordination engine turning community data into{" "}
                <strong className="text-primary-foreground font-black">real-time social impact</strong>.
              </p>
            </div>

            {cols.map((c) => (
              <div key={c.title}>
                <h4 className="text-lg font-black text-primary-foreground tracking-tight uppercase">{c.title}</h4>
                <ul className="mt-6 space-y-4">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-base font-bold text-primary-foreground hover:opacity-70 transition-opacity"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="relative mt-20 pt-10 border-t-2 border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-base text-primary-foreground font-bold">
              © {new Date().getFullYear()} HopeConnect. Built for social impact.
            </p>
            <p className="text-base text-primary-foreground font-bold">
              Powered by Google Cloud · Gemini · Vertex AI
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
