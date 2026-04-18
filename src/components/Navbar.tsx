import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Impact", href: "#impact" },
  { label: "Join Us", href: "#join" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      // simple active section detection
      const sections = navItems
        .map((i) => document.querySelector(i.href))
        .filter(Boolean) as HTMLElement[];
      const y = window.scrollY + 120;
      for (const s of sections) {
        if (s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
          setActive(`#${s.id}`);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-4 inset-x-0 z-50 transition-all duration-300",
      )}
    >
      <div className="container-tight flex items-center justify-between gap-4">
        {/* Logo — outside capsule */}
        <a href="#home" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground border-2 border-foreground shadow-pop-sm text-[14px] font-black">
            H
          </span>
          <span className="text-[16px] font-extrabold tracking-tight text-foreground hidden sm:inline">
            HopeConnect
          </span>
        </a>

        {/* Capsule nav */}
        <nav
          className={cn(
            "hidden md:flex items-center gap-1 rounded-full border-2 border-foreground bg-background/90 backdrop-blur px-2 py-1.5 transition-all duration-300",
            scrolled ? "shadow-pop" : "shadow-pop-sm",
          )}
        >
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "relative px-4 py-1.5 text-sm font-semibold rounded-full transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-pop-sm border-2 border-foreground -my-px"
                    : "text-foreground hover:bg-accent",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Auth — outside capsule */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" asChild>
            <a href="#join">Sign in</a>
          </Button>
          <Button size="sm" asChild>
            <a href="#join">Login</a>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-background border-2 border-foreground shadow-pop-sm text-foreground"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden mx-6 mt-3 rounded-2xl border-2 border-foreground bg-background shadow-pop">
          <div className="p-3 flex flex-col">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm font-semibold text-foreground rounded-lg hover:bg-accent"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t-2 border-foreground flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" asChild>
                <a href="#join">Sign in</a>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <a href="#join">Login</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
