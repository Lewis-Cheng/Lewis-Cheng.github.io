import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/ui/navbar";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { DiagramLightbox, type LightboxImage } from "@/components/DiagramLightbox";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { MascotGuide } from "@/components/MascotGuide";
import { ProjectDialog } from "@/components/ProjectDialog";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SceneSection } from "@/components/SceneSection";
import { StackSection } from "@/components/StackSection";
import { type FlagshipProject } from "@/data/portfolioData";
import { scrollSpy, scrollToSection } from "@/lib/sodium-scroll-spy";

const NAV_ITEMS = [
  { id: "projects", label: "Work", href: "#projects" },
  { id: "scene-3d", label: "3D Scene", href: "#scene-3d" },
  { id: "architecture", label: "Stack", href: "#architecture" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const LC_MARK = (
  <span className="sd-monogram" aria-hidden="true">
    LC
  </span>
);

export default function App() {
  const [activeSection, setActiveSection] = useState("top");
  const [activeProject, setActiveProject] = useState<FlagshipProject | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    return scrollSpy(
      ["top", "projects", "scene-3d", "about-profile", "architecture", "experience", "contact"],
      setActiveSection
    );
  }, []);

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);
      setShowTop(window.scrollY > 520);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* Signature Sodium D-Line Scroll Spline */}
      <div className="sd-spline-rail" aria-hidden="true">
        <div className="sd-spline-fill" style={{ height: `${scrollPct.toFixed(1)}%` }}>
          <span className="sd-spline-dot" />
        </div>
      </div>

      <div data-sd-shell="">
        <Navbar
          name="Lewis Cheng"
          href="#top"
          logo={LC_MARK}
          items={NAV_ITEMS}
          current={activeSection}
          onNavigate={(id) => {
            setActiveSection(id);
            scrollToSection(id);
          }}
          actions={[{ id: "cv", label: "CV ↗", href: "cv.html", variant: "outline" }]}
          status={{ label: "Available", status: "success" }}
          time={{ timeZone: "Asia/Hong_Kong", city: "Hong Kong" }}
          theme={{ storageKey: "lewis-sodium-theme" }}
          motion="pill"
        />

        <main id="main-content" tabIndex={-1}>
          <HeroSection onOpenProject={setActiveProject} />
          <ProjectsSection
            onOpenProject={setActiveProject}
            onZoomDiagram={(src, alt, caption) => setLightboxImage({ src, alt, caption })}
          />
          <SceneSection />
          <AboutSection />
          <StackSection />
          <ExperienceSection />
          <ContactSection />
        </main>
      </div>

      <MascotGuide modalOpen={Boolean(activeProject || lightboxImage)} />

      <Button
        className={`floating-top-btn${showTop ? " is-visible" : ""}`}
        variant="outline"
        size="icon"
        aria-label="Scroll back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </Button>

      <ProjectDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onZoomDiagram={(src, alt, caption) => setLightboxImage({ src, alt, caption })}
      />

      <DiagramLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}
