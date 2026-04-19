import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { label: "Home",         href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Impact",       href: "#impact" },
  { label: "Join Us",      href: "#join" },
  { label: "About",        href: "#about" },
];

const Navbar = () => {
  const [open, setOpen]     = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => {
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
    <header style={{ position: "fixed", top: 12, left: 0, right: 0, zIndex: 50 }}>

      {/* ── Desktop ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, padding: "0 64px" }} className="hidden md:flex">

        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", flexShrink: 0 }}>
          <span style={{
            display: "grid", placeItems: "center",
            height: 44, width: 44, borderRadius: "50%",
            background: "hsl(205 85% 68%)", color: "hsl(215 60% 15%)",
            border: "2px solid hsl(0 0% 8%)", boxShadow: "3px 3px 0 hsl(0 0% 8%)",
            fontSize: 18, fontWeight: 900,
          }}>H</span>
          <span style={{ fontSize: 20, fontWeight: 800, color: "hsl(0 0% 8%)", letterSpacing: "-0.02em" }}>
            HopeConnect
          </span>
        </a>

        {/* ── PILL ── */}
        <nav style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          borderRadius: 9999,
          border: "3px solid hsl(0 0% 8%)",
          background: "hsl(48 95% 92%)",
          boxShadow: "4px 4px 0 0 hsl(0 0% 8%)",
          padding: "6px 6px",
        }}>
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                style={{
                  padding: "10px 28px",
                  borderRadius: 9999,
                  fontWeight: 700,
                  fontSize: 16,
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                  transition: "all 0.15s",
                  ...(isActive ? {
                    background: "hsl(205 85% 68%)",
                    color: "hsl(215 60% 15%)",
                    border: "2px solid hsl(0 0% 8%)",
                    boxShadow: "3px 3px 0 hsl(0 0% 8%)",
                  } : {
                    background: "transparent",
                    color: "hsl(0 0% 8%)",
                    border: "2px solid transparent",
                  }),
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Auth */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <Button variant="outline" size="lg" asChild>
            <a href="#join">Sign in</a>
          </Button>
          <Button size="lg" asChild>
            <a href="#join">Login</a>
          </Button>
        </div>
      </div>

      {/* ── Mobile ── */}
      <div className="md:hidden" style={{ margin: "0 16px" }}>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderRadius: 9999, border: "3px solid hsl(0 0% 8%)",
          background: "hsl(48 95% 92%)", boxShadow: "4px 4px 0 hsl(0 0% 8%)",
          padding: "10px 16px",
        }}>
          <a href="#home" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <span style={{
              display: "grid", placeItems: "center", height: 36, width: 36,
              borderRadius: "50%", background: "hsl(205 85% 68%)",
              border: "2px solid hsl(0 0% 8%)", fontSize: 14, fontWeight: 900,
            }}>H</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: "hsl(0 0% 8%)" }}>HopeConnect</span>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              height: 40, width: 40, borderRadius: "50%",
              border: "2px solid hsl(0 0% 8%)", background: "transparent", cursor: "pointer",
            }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div style={{
            marginTop: 8, borderRadius: 16,
            border: "2px solid hsl(0 0% 8%)", background: "hsl(48 95% 92%)",
            boxShadow: "4px 4px 0 hsl(0 0% 8%)", padding: 16,
          }}>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                style={{
                  display: "block", padding: "12px 16px", borderRadius: 8,
                  fontWeight: 600, fontSize: 16, color: "hsl(0 0% 8%)", textDecoration: "none",
                }}
              >
                {item.label}
              </a>
            ))}
            <div style={{ display: "flex", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "2px solid hsl(0 0% 8%)" }}>
              <Button variant="outline" size="sm" className="flex-1" asChild>
                <a href="#join">Sign in</a>
              </Button>
              <Button size="sm" className="flex-1" asChild>
                <a href="#join">Login</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
