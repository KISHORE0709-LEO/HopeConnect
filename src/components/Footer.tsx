const cols = [
  { title: "Product", links: ["How it works", "Impact", "For NGOs", "For volunteers"] },
  { title: "About",   links: ["Mission", "Team", "Partners", "Contact"] },
  { title: "Legal",   links: ["Privacy", "Terms", "Data ethics", "Security"] },
];

const Footer = () => {
  return (
    <footer id="about" className="py-20 md:py-28 bg-background">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 md:gap-16">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm text-sm font-black">
                H
              </span>
              <span className="text-base font-extrabold tracking-tight text-foreground">
                HopeConnect
              </span>
            </a>
            <p className="mt-5 text-base text-muted-foreground max-w-xs leading-relaxed font-medium">
              AI-powered coordination engine turning community data into{" "}
              <strong className="text-foreground font-extrabold">real-time social impact</strong>.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-extrabold text-foreground tracking-tight uppercase">{c.title}</h4>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t-2 border-foreground flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-semibold">
            © {new Date().getFullYear()} HopeConnect. Built for social impact.
          </p>
          <p className="text-sm text-muted-foreground font-semibold">
            Powered by Google Cloud · Gemini · Vertex AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
