import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home",        href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Impact",      href: "#impact" },
  { label: "Join Us",     href: "#join" },
  { label: "About",       href: "#about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("#home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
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
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      <div className="container-tight flex items-center justify-between h-16 gap-4">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group transition-all hover:opacity-90">
          <img
              src="/favicon.ico"
              alt="HopeConnect Logo"
              className="h-10 sm:h-12 w-auto object-contain transition-all"
          />
          <span className="text-xl font-black tracking-tight text-foreground hidden sm:flex items-center">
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
                  "px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-pop-sm border-2 border-foreground"
                    : "text-foreground hover:bg-accent",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Auth buttons */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <Button size="sm" asChild>
            <a href="/login">Sign In</a>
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
        <div className="md:hidden mx-6 rounded-2xl border-2 border-foreground bg-background shadow-pop">
          <div className="p-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-semibold text-foreground rounded-lg hover:bg-accent"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t-2 border-foreground">
              <Button size="sm" className="w-full" asChild>
                <a href="/login">Sign In</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
