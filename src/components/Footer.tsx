const cols = [
  { title: "Product", links: ["How it works", "Impact", "For NGOs", "For volunteers"] },
  { title: "About", links: ["Mission", "Team", "Partners", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Data ethics", "Security"] },
];

const Footer = () => {
  return (
    <footer id="about" className="border-t-2 border-foreground py-14 bg-background">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm text-[14px] font-black">
                H
              </span>
              <span className="text-[16px] font-extrabold tracking-tight text-foreground">
                HopeConnect
              </span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed font-medium">
              AI-powered coordination engine turning community data into{" "}
              <strong className="text-foreground font-extrabold">real-time social impact</strong>.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-extrabold text-foreground tracking-tight">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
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

        <div className="mt-12 pt-6 border-t-2 border-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground font-semibold">
            © {new Date().getFullYear()} HopeConnect. Built for social impact.
          </p>
          <p className="text-xs text-muted-foreground font-semibold">
            Powered by Google Cloud · Gemini · Vertex AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
