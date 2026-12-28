import { useEffect, useState } from "react";
import { Button, buttonAttrs } from "@/components/ui/button";

export type ThemeMode = "dark" | "light";

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: "#projects", label: "Work" },
  { href: "#about-profile", label: "About" },
  { href: "#benchmarks", label: "Benchmarks" },
  { href: "#architecture", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero || !("IntersectionObserver" in window)) return;
    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0.92 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label="Lewis Cheng Home">
            <span className="brand-mark">LC</span>
            <span className="brand-name">Lewis Cheng</span>
          </a>

          <nav className="nav-center" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              onClick={onToggleTheme}
            >
              {theme === "dark" ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </Button>

            <a href="cv.html" className="nav-cv-link" {...buttonAttrs("outline", "sm")}>
              CV / PDF ↗
            </a>

            <Button
              className="menu-toggle"
              variant="outline"
              size="icon"
              aria-label={drawerOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {drawerOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </Button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <nav className="mobile-drawer" id="mobile-drawer" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setDrawerOpen(false)}>
              {item.label}
            </a>
          ))}
          <a href="cv.html" onClick={() => setDrawerOpen(false)}>
            Resume / CV (PDF) ↗
          </a>
        </nav>
      )}
    </>
  );
}
