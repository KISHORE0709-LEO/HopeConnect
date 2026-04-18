const cols = [
  {
    title: "Product",
    links: ["How it works", "Impact", "For NGOs", "For volunteers"],
  },
  {
    title: "About",
    links: ["Mission", "Team", "Partners", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy", "Terms", "Data ethics", "Security"],
  },
];

const Footer = () => {
  return (
    <footer id="about" className="border-t border-border py-14">
      <div className="container-tight">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          <div className="col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground text-[13px] font-semibold">
                H
              </span>
              <span className="text-[15px] font-medium tracking-tight text-foreground">
                HopeConnect
              </span>
            </a>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              AI‑powered coordination engine turning community data into
              real‑time social impact.
            </p>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-medium text-foreground tracking-tight">
                {c.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} HopeConnect. Built for social impact.
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by Google Cloud · Gemini · Vertex AI
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
